<?php
/**
 * Серверный обработчик заявок сайта «Финская стоматология» (ООО «Гиппократ»).
 * PHP 7.4+ / 8.x без сторонних фреймворков.
 *
 * Функции:
 * - Проверка Origin/Referer, размера тела, honeypot, min fill time, rate-limit по IP.
 * - Строгая валидация имени, РФ-телефона (+7), allowlist-направления и обязательного согласия (152-ФЗ).
 * - Логирование факта согласия (дата/время, IP, consent_version, policy_version) отдельно от заявки.
 * - Отправка письма на finstom@yandex.ru через SMTP (TLS/SSL) или mail() с защитой от header injection.
 * - Опциональный Telegram-хук строго без персональных данных.
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store, no-cache, must-revalidate');

function respondJson(int $status, array $payload): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respondJson(405, ['ok' => false, 'error' => 'Метод не поддерживается.']);
}

$defaultConfig = require __DIR__ . '/config.example.php';
$userConfigPath = __DIR__ . '/config.php';
$config = $defaultConfig;
if (is_file($userConfigPath)) {
    $loaded = require $userConfigPath;
    if (is_array($loaded)) {
        $config = array_replace_recursive($defaultConfig, $loaded);
    }
}

// 1. Проверка Origin / Referer
$origin = trim((string)($_SERVER['HTTP_ORIGIN'] ?? ''));
$referer = trim((string)($_SERVER['HTTP_REFERER'] ?? ''));
$currentHost = strtolower((string)($_SERVER['HTTP_HOST'] ?? ''));
$currentHost = preg_replace('/:\d+$/', '', $currentHost);

$allowedHosts = [];
if ($currentHost !== '') {
    $allowedHosts[] = $currentHost;
}
foreach ((array)($config['allowed_origins'] ?? []) as $url) {
    $h = parse_url((string)$url, PHP_URL_HOST);
    if (is_string($h) && $h !== '') {
        $allowedHosts[] = strtolower($h);
    }
}
$allowedHosts = array_values(array_unique($allowedHosts));

$sourceUrl = $origin !== '' ? $origin : $referer;
if ($sourceUrl === '') {
    respondJson(403, ['ok' => false, 'error' => 'Доступ к отправке заявок разрешён только со страниц сайта.']);
}
$sourceHost = parse_url($sourceUrl, PHP_URL_HOST);
if (!is_string($sourceHost) || !in_array(strtolower($sourceHost), $allowedHosts, true)) {
    respondJson(403, ['ok' => false, 'error' => 'Недопустимый источник запроса.']);
}

// 2. Чтение JSON-тела (лимит 8 КБ)
$rawBody = file_get_contents('php://input', false, null, 0, 8193);
if ($rawBody === false || $rawBody === '' || strlen($rawBody) > 8192) {
    respondJson(400, ['ok' => false, 'error' => 'Некорректный размер или формат запроса.']);
}
$input = json_decode($rawBody, true);
if (!is_array($input)) {
    respondJson(400, ['ok' => false, 'error' => 'Ожидаются данные в формате JSON.']);
}

// 3. Honeypot: тихий успех для ботов без отправки и логирования
$honeypot = trim((string)($input['website'] ?? ''));
if ($honeypot !== '') {
    respondJson(200, ['ok' => true, 'lead_id' => 'FS-ACCEPTED']);
}

// 4. Проверка минимального времени заполнения
$minFillMs = max(1000, (int)($config['min_fill_ms'] ?? 3000));
$fillMs = isset($input['fill_ms']) ? (int)$input['fill_ms'] : 0;
if ($fillMs < $minFillMs || $fillMs > 86400000) {
    respondJson(400, ['ok' => false, 'error' => 'Пожалуйста, проверьте заполненные поля и отправьте заявку ещё раз.']);
}

// 5. Определение IP клиента и rate-limit
function getClientIp(): string
{
    $candidates = [
        $_SERVER['HTTP_X_REAL_IP'] ?? '',
        $_SERVER['HTTP_X_FORWARDED_FOR'] ?? '',
        $_SERVER['REMOTE_ADDR'] ?? '',
    ];
    foreach ($candidates as $raw) {
        if ($raw === '') {
            continue;
        }
        $first = trim(explode(',', (string)$raw)[0]);
        if (filter_var($first, FILTER_VALIDATE_IP)) {
            return $first;
        }
    }
    return '0.0.0.0';
}

function checkRateLimit(string $ip, array $config): bool
{
    $dir = (string)($config['rate_limit_dir'] ?? (__DIR__ . '/storage/ratelimit'));
    if (!is_dir($dir) && !@mkdir($dir, 0750, true) && !is_dir($dir)) {
        return true; // Не блокируем заявку при невозможности создать каталог кеша на шаред-хостинге
    }

    $file = rtrim($dir, '/\\') . '/' . hash('sha256', $ip) . '.json';
    $fh = @fopen($file, 'c+');
    if ($fh === false) {
        return true;
    }

    $allowed = true;
    if (flock($fh, LOCK_EX)) {
        $raw = stream_get_contents($fh);
        $now = time();
        $stamps = is_string($raw) && $raw !== '' ? json_decode($raw, true) : [];
        if (!is_array($stamps)) {
            $stamps = [];
        }
        $stamps = array_values(array_filter($stamps, static function ($ts) use ($now): bool {
            return is_int($ts) && ($now - $ts) < 86400;
        }));

        $count15m = 0;
        foreach ($stamps as $ts) {
            if (($now - $ts) < 900) {
                $count15m++;
            }
        }
        $limit15m = max(1, (int)($config['rate_limit_15m'] ?? 5));
        $limit24h = max($limit15m, (int)($config['rate_limit_24h'] ?? 15));

        if ($count15m >= $limit15m || count($stamps) >= $limit24h) {
            $allowed = false;
        } else {
            $stamps[] = $now;
            ftruncate($fh, 0);
            rewind($fh);
            fwrite($fh, (string)json_encode($stamps));
            fflush($fh);
        }
        flock($fh, LOCK_UN);
    }
    fclose($fh);
    return $allowed;
}

$clientIp = getClientIp();
if (!checkRateLimit($clientIp, $config)) {
    respondJson(429, ['ok' => false, 'error' => 'Слишком много обращений с вашего адреса. Пожалуйста, позвоните в регистратуру +7 (4912) 27-62-27.']);
}

// 6. Санитизация и валидация полей
function cleanSingleLine(string $val, int $maxLen): string
{
    $val = str_replace(["\r", "\n", "\0"], ' ', $val);
    $val = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $val) ?? '';
    $val = preg_replace('/\s+/u', ' ', trim($val)) ?? '';
    if (function_exists('mb_substr')) {
        return mb_substr($val, 0, $maxLen, 'UTF-8');
    }
    return substr($val, 0, $maxLen);
}

$name = cleanSingleLine((string)($input['name'] ?? ''), 60);
$nameLen = function_exists('mb_strlen') ? mb_strlen($name, 'UTF-8') : strlen($name);
if ($nameLen < 2) {
    respondJson(422, ['ok' => false, 'error' => 'Укажите корректное имя (не менее 2 символов).']);
}
if (!preg_match('/^[А-Яа-яЁёA-Za-z\s.\-]+$/u', $name)) {
    respondJson(422, ['ok' => false, 'error' => 'Имя может содержать только буквы, пробелы и дефис.']);
}

$rawPhone = (string)($input['phone'] ?? '');
$digits = preg_replace('/\D+/', '', $rawPhone) ?? '';
if (strlen($digits) === 11 && strpos($digits, '8') === 0) {
    $digits = '7' . substr($digits, 1);
}
if (strlen($digits) !== 11 || strpos($digits, '7') !== 0) {
    respondJson(422, ['ok' => false, 'error' => 'Введите корректный российский номер телефона из 11 цифр.']);
}
$formattedPhone = sprintf(
    '+7 (%s) %s-%s-%s',
    substr($digits, 1, 3),
    substr($digits, 4, 3),
    substr($digits, 7, 2),
    substr($digits, 9, 2)
);

$directionsMap = [
    'consultation' => 'Первичная консультация',
    'hygiene' => 'Профгигиена',
    'prosthetics' => 'Протезирование и имплантация',
    'kids' => 'Детский приём',
    'phone' => 'Уточнить по телефону',
];
$callTimesMap = [
    'any' => 'Любое (в часы работы)',
    'morning' => 'Утро (09:00–12:00)',
    'day' => 'День (12:00–16:00)',
    'evening' => 'Вечер (16:00–20:00)',
];

$directionKey = cleanSingleLine((string)($input['direction'] ?? 'consultation'), 32);
if (!isset($directionsMap[$directionKey])) {
    $directionKey = 'consultation';
}
$directionLabel = $directionsMap[$directionKey];

$callTimeKey = cleanSingleLine((string)($input['call_time'] ?? 'any'), 20);
if (!isset($callTimesMap[$callTimeKey])) {
    $callTimeKey = 'any';
}
$callTimeLabel = $callTimesMap[$callTimeKey];

$consentRaw = $input['consent'] ?? false;
$consentGiven = ($consentRaw === true || $consentRaw === 1 || $consentRaw === '1' || $consentRaw === 'true');
if (!$consentGiven) {
    respondJson(422, ['ok' => false, 'error' => 'Необходимо подтвердить согласие на обработку персональных данных.']);
}

$consentVersion = preg_replace('/[^a-zA-Z0-9._-]/', '', (string)($input['consent_version'] ?? 'consent-2026-12-06'));
$policyVersion = preg_replace('/[^a-zA-Z0-9._-]/', '', (string)($input['policy_version'] ?? 'policy-2026-12-06'));
if ($consentVersion === '') {
    $consentVersion = 'consent-2026-12-06';
}
if ($policyVersion === '') {
    $policyVersion = 'policy-2026-12-06';
}

try {
    $leadId = 'FS-' . strtoupper(bin2hex(random_bytes(3)));
} catch (Throwable $e) {
    $leadId = 'FS-' . strtoupper(substr(md5((string)microtime(true) . $clientIp), 0, 6));
}

$dtUtc = new DateTimeImmutable('now', new DateTimeZone('UTC'));
$dtMsk = $dtUtc->setTimezone(new DateTimeZone('Europe/Moscow'));

// 7. Логирование факта согласия (152-ФЗ)
function appendConsentRecord(array $config, array $record): void
{
    $paths = array_filter([
        (string)($config['consent_log_path'] ?? ''),
        (string)($config['consent_log_fallback'] ?? (__DIR__ . '/storage/consents.jsonl')),
    ]);
    $line = json_encode($record, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n";

    foreach ($paths as $path) {
        $dir = dirname($path);
        if (!is_dir($dir) && !@mkdir($dir, 0750, true) && !is_dir($dir)) {
            continue;
        }
        $fh = @fopen($path, 'ab');
        if ($fh === false) {
            continue;
        }
        if (flock($fh, LOCK_EX)) {
            fwrite($fh, $line);
            fflush($fh);
            flock($fh, LOCK_UN);
        }
        fclose($fh);
        return;
    }
    throw new RuntimeException('Не удалось записать журнал согласия.');
}

try {
    appendConsentRecord($config, [
        'lead_id' => $leadId,
        'timestamp_utc' => $dtUtc->format(DateTimeInterface::ATOM),
        'timestamp_msk' => $dtMsk->format('Y-m-d H:i:s'),
        'ip' => $clientIp,
        'consent' => true,
        'consent_version' => $consentVersion,
        'policy_version' => $policyVersion,
        'direction' => $directionKey,
        'call_time' => $callTimeKey,
    ]);
} catch (Throwable $e) {
    respondJson(500, ['ok' => false, 'error' => 'Ошибка регистрации согласия на сервере. Позвоните в клинику +7 (4912) 27-62-27.']);
}

// 8. Отправка письма с защитой от Mail Header Injection
function assertValidHeaderEmail(string $email): string
{
    $clean = str_replace(["\r", "\n", "\0"], '', trim($email));
    if (!filter_var($clean, FILTER_VALIDATE_EMAIL)) {
        throw new RuntimeException('Некорректный адрес электронной почты в конфигурации.');
    }
    return $clean;
}

function encodeMimeWord(string $text): string
{
    $clean = str_replace(["\r", "\n", "\0"], '', $text);
    return '=?UTF-8?B?' . base64_encode($clean) . '?=';
}

function smtpReadCode($socket): array
{
    $resp = '';
    while (($line = fgets($socket, 515)) !== false) {
        $resp .= $line;
        if (strlen($line) < 4 || $line[3] === ' ') {
            break;
        }
    }
    $code = (int)substr($resp, 0, 3);
    return [$code, trim($resp)];
}

function smtpExpect($socket, array $expectedCodes): string
{
    [$code, $resp] = smtpReadCode($socket);
    if (!in_array($code, $expectedCodes, true)) {
        throw new RuntimeException("SMTP error ({$code}): {$resp}");
    }
    return $resp;
}

function smtpCmd($socket, string $cmd, array $expectedCodes): string
{
    fwrite($socket, $cmd . "\r\n");
    return smtpExpect($socket, $expectedCodes);
}

function sendViaSmtp(array $config, string $to, string $from, string $fromName, string $subject, string $body): void
{
    $smtp = (array)($config['smtp'] ?? []);
    $host = (string)($smtp['host'] ?? '');
    $port = (int)($smtp['port'] ?? 465);
    $enc = strtolower((string)($smtp['encryption'] ?? 'ssl'));
    $user = (string)($smtp['username'] ?? '');
    $pass = (string)($smtp['password'] ?? '');
    $timeout = max(5, (int)($smtp['timeout'] ?? 12));

    if ($host === '' || $user === '' || $pass === '') {
        throw new RuntimeException('SMTP_NOT_CONFIGURED');
    }

    $remote = ($enc === 'ssl' ? 'ssl://' : 'tcp://') . $host . ':' . $port;
    $errno = 0;
    $errstr = '';
    $socket = @stream_socket_client($remote, $errno, $errstr, $timeout, STREAM_CLIENT_CONNECT);
    if ($socket === false) {
        throw new RuntimeException("SMTP connect failed: {$errstr} ({$errno})");
    }
    stream_set_timeout($socket, $timeout);

    try {
        smtpExpect($socket, [220]);
        $ehloHost = preg_replace('/[^a-zA-Z0-9.-]/', '', (string)($_SERVER['HTTP_HOST'] ?? 'localhost')) ?: 'localhost';
        smtpCmd($socket, "EHLO {$ehloHost}", [250]);

        if ($enc === 'tls') {
            smtpCmd($socket, 'STARTTLS', [220]);
            if (!stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
                throw new RuntimeException('STARTTLS handshake failed.');
            }
            smtpCmd($socket, "EHLO {$ehloHost}", [250]);
        }

        smtpCmd($socket, 'AUTH LOGIN', [334]);
        smtpCmd($socket, base64_encode($user), [334]);
        smtpCmd($socket, base64_encode($pass), [235]);

        smtpCmd($socket, "MAIL FROM:<{$from}>", [250]);
        smtpCmd($socket, "RCPT TO:<{$to}>", [250, 251]);
        smtpCmd($socket, 'DATA', [354]);

        $domain = substr(strrchr($from, '@') ?: '@finstom.ru', 1);
        $messageId = sprintf('<%s.%d@%s>', bin2hex(random_bytes(6)), time(), $domain);

        $headers = [
            'Date: ' . date('r'),
            'Message-ID: ' . $messageId,
            'From: ' . encodeMimeWord($fromName) . " <{$from}>",
            "To: <{$to}>",
            'Subject: ' . encodeMimeWord($subject),
            'MIME-Version: 1.0',
            'Content-Type: text/plain; charset=UTF-8',
            'Content-Transfer-Encoding: base64',
        ];

        $encodedBody = rtrim(chunk_split(base64_encode($body), 76, "\r\n"));
        // Защита dot-stuffing на строках, начинающихся с точки
        $encodedBody = preg_replace('/^\./m', '..', $encodedBody) ?? $encodedBody;
        $rawMail = implode("\r\n", $headers) . "\r\n\r\n" . $encodedBody . "\r\n.";

        fwrite($socket, $rawMail . "\r\n");
        smtpExpect($socket, [250]);
        @fwrite($socket, "QUIT\r\n");
    } finally {
        fclose($socket);
    }
}

function sendLeadEmail(array $config, string $leadId, string $name, string $phone, string $directionLabel, string $callTimeLabel, string $mskTime, string $ip, string $consentVersion, string $policyVersion): void
{
    $to = assertValidHeaderEmail((string)($config['to_email'] ?? 'finstom@yandex.ru'));
    $from = assertValidHeaderEmail((string)($config['from_email'] ?? $to));
    $fromName = cleanSingleLine((string)($config['from_name'] ?? 'Финская стоматология'), 80);

    // Заголовок письма без пользовательского ввода, только ID и allowlist-направление
    $subject = "[{$leadId}] Новая заявка с сайта: {$directionLabel}";

    $lines = [
        "Заявка на обратный звонок с сайта «Финская стоматология»",
        "------------------------------------------------------------",
        "Номер заявки: {$leadId}",
        "Время (МСК): {$mskTime}",
        "Имя пациента: {$name}",
        "Телефон: {$phone}",
        "Направление: {$directionLabel}",
        "Удобное время звонка: {$callTimeLabel}",
        "------------------------------------------------------------",
        "Согласие ПДн (152-ФЗ): подтверждено ({$consentVersion} / {$policyVersion})",
        "IP отправителя: {$ip}",
    ];
    $body = implode("\r\n", $lines);

    $transport = strtolower((string)($config['transport'] ?? 'smtp'));
    if ($transport === 'mail') {
        $headers = [
            'From: ' . encodeMimeWord($fromName) . " <{$from}>",
            'MIME-Version: 1.0',
            'Content-Type: text/plain; charset=UTF-8',
            'Content-Transfer-Encoding: base64',
        ];
        $ok = @mail($to, encodeMimeWord($subject), chunk_split(base64_encode($body)), implode("\r\n", $headers));
        if (!$ok) {
            throw new RuntimeException('Функция mail() отклонила отправку.');
        }
        return;
    }

    sendViaSmtp($config, $to, $from, $fromName, $subject, $body);
}

try {
    sendLeadEmail(
        $config,
        $leadId,
        $name,
        $formattedPhone,
        $directionLabel,
        $callTimeLabel,
        $dtMsk->format('d.m.Y H:i'),
        $clientIp,
        $consentVersion,
        $policyVersion
    );
} catch (Throwable $e) {
    $msg = $e->getMessage() === 'SMTP_NOT_CONFIGURED'
        ? 'Почтовый шлюз сайта ещё не настроен (создайте api/config.php). Пожалуйста, позвоните в регистратуру клиники.'
        : 'Не удалось доставить заявку на почту клиники. Пожалуйста, позвоните в регистратуру.';
    respondJson(503, ['ok' => false, 'error' => $msg]);
}

// 9. Опциональный Telegram-хук СТРОГО БЕЗ ПДн (без имени, телефона и IP)
function notifyTelegramWithoutPii(array $config, string $leadId, string $directionLabel, string $callTimeLabel): void
{
    $tg = (array)($config['telegram'] ?? []);
    if (empty($tg['enabled']) || empty($tg['bot_token']) || empty($tg['chat_id'])) {
        return;
    }

    $text = implode("\n", [
        "Новая заявка с сайта: {$leadId}",
        "Направление: {$directionLabel}",
        "Удобное время: {$callTimeLabel}",
        'Подробности и контакты отправлены на почту клиники.',
    ]);

    $url = 'https://api.telegram.org/bot' . rawurlencode((string)$tg['bot_token']) . '/sendMessage';
    $postData = http_build_query([
        'chat_id' => (string)$tg['chat_id'],
        'text' => $text,
        'disable_web_page_preview' => 'true',
    ]);
    $timeout = max(2, (int)($tg['timeout'] ?? 5));

    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        if ($ch !== false) {
            curl_setopt_array($ch, [
                CURLOPT_POST => true,
                CURLOPT_POSTFIELDS => $postData,
                CURLOPT_RETURNTRANSFER => true,
                CURLOPT_TIMEOUT => $timeout,
            ]);
            @curl_exec($ch);
            curl_close($ch);
            return;
        }
    }

    $ctx = stream_context_create([
        'http' => [
            'method' => 'POST',
            'header' => "Content-Type: application/x-www-form-urlencoded\r\n",
            'content' => $postData,
            'timeout' => $timeout,
        ],
    ]);
    @file_get_contents($url, false, $ctx);
}

notifyTelegramWithoutPii($config, $leadId, $directionLabel, $callTimeLabel);

respondJson(200, [
    'ok' => true,
    'lead_id' => $leadId,
    'direction' => $directionKey,
    'call_time' => $callTimeKey,
]);
