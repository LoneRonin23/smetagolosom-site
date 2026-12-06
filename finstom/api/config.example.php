<?php
/**
 * Шаблон конфигурации обработчика заявок (/api/lead.php).
 *
 * Инструкция по установке на хостинге:
 * 1. Скопируйте этот файл в `config.php` рядом с `lead.php`.
 * 2. Никогда не коммитьте `config.php` с реальными паролями в Git!
 * 3. Рекомендуется вынести `consent_log_path` и `rate_limit_dir` за пределы публичной папки webroot
 *    (например, на уровень выше `public_html` или `www`).
 */
declare(strict_types=1);

return [
    // Почта регистратуры клиники (только фиксированный адрес)
    'to_email' => 'finstom@yandex.ru',
    'from_email' => 'finstom@yandex.ru',
    'from_name' => 'Финская стоматология (сайт)',

    // Способ отправки: 'smtp' (рекомендуется для Яндекса) или 'mail' (встроенная функция PHP)
    'transport' => 'smtp',

    'smtp' => [
        'host' => 'smtp.yandex.ru',
        'port' => 465,
        'encryption' => 'ssl', // 'ssl' (порт 465) или 'tls' (STARTTLS, порт 587)
        'username' => 'finstom@yandex.ru',
        'password' => '', // TODO: указать пароль приложения Яндекс Почты в файле config.php
        'timeout' => 12,
    ],

    // Разрешённые домены (Origin / Referer). Текущий HTTP_HOST разрешается автоматически.
    'allowed_origins' => [
        'https://finstom.ru',
        'https://www.finstom.ru',
        'https://smetagolosom.ru',
        'https://loneronin.ru',
    ],

    // Путь к журналу согласий по ч. 1 ст. 9 152-ФЗ (при недоступности внешнего пути — защищённая .htaccess папка storage)
    'consent_log_path' => dirname(__DIR__, 2) . '/finstom_private/consents.jsonl',
    'consent_log_fallback' => __DIR__ . '/storage/consents.jsonl',

    // Каталог временных счётчиков rate-limit по IP
    'rate_limit_dir' => __DIR__ . '/storage/ratelimit',
    'rate_limit_15m' => 5,
    'rate_limit_24h' => 15,

    // Минимальное время заполнения формы (защита от ботов, мс)
    'min_fill_ms' => 3000,

    // Опциональное уведомление администратора в Telegram (СТРОГО БЕЗ ПДн: без имени, телефона и IP)
    'telegram' => [
        'enabled' => false,
        'bot_token' => '',
        'chat_id' => '',
        'timeout' => 6,
    ],
];
