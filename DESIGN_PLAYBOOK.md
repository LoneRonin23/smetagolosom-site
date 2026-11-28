# Студийная система веб-дизайна и 3D (v2 — Шарнин · Only · Obys · Deft · Three.js)

Обновлённая база стандартов для всех клиентских и собственных сайтов. Автоматически подключена как глобальный Antigravity-скилл `studio-ui-3d-craft` (`~/.gemini/config/skills/studio-ui-3d-craft/SKILL.md`).

## Источники системы
1. **Портфолио студий и дизайнеров:** Герман Шарнин (`AE Stone`, `EQUA™`, `RAW SUN®`), Only.digital, Obys Agency, победители Dprofile 2026 (AVA, Moonsight, Circle Studio).
2. **Библиотека UI-скиллов `usedeft.dev` (28 категорий, 144 автора, MCP `https://usedeft.dev/mcp`):**
   - `mengto/3d-metal-material` — физически корректный PBR-металл (линейный F0, `metalness: 1`, тёмная HDR-студия + PMREM `sigma: 0.006`, `material.envMap = envTexture` для r163+, анти-алиасинг микрошероховатости через `dFdx/dFdy`, `NoToneMapping` -> 4x MSAA HalfFloat -> linear bloom -> ACES).
   - `moh4696/inkworks` — технический 3D-чертёж (`MeshToonMaterial` 3-ступенчатая рампа, `EdgesGeometry` 30°, детерминированная кинематика от одного угла `state.theta`).
   - `mengto/scroll-world-storytelling` — скролл-истории на 5–7 битов без перехвата нативного скролла и с локальным бандлом Three.js.
   - `emilkowalski/emil-design-eng` — физика микровзаимодействий (`--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, 0ms для частых действий 100+/день, `< 300ms` для UI, `:active { scale(0.97) }`, вход с `scale(0.95)`, прямой `style.transform` при drag).
   - `pbakaus/typeset`, `pbakaus/animate`, `pbakaus/impeccable` — оптическая типографика (`text-wrap: balance/pretty`, `45–75ch`, компенсация тёмной темы, `text-box: trim-both` на внутреннем `span`, hover без мерцания на дочернем слое, стилизация `::selection`/`caret-color`/скроллбаров).
   - `heydamir/unslop` + `Leonxlnx/taste-skill` — 9-проходный редлайн и доменный гейт (для клиник и локального бизнеса — живые/архитектурные фото и строгая сетка; WebGL/шейдеры — для tech/3D/витрин).
3. **Итеративный Three.js lookdev (`@teddyaisi` / `@threejs`):** 2K 60fps сцены на чистом Three.js делаются не за 1 проход, а через последовательные раунды `blockout -> PBR/lighting -> custom GLSL fog/glass/post-FX` со слепым визуальным разбором скриншота после каждого раунда.

## Неизменные правила для рынка РФ
- 100% локальные шрифты (`Onest` 400–700 + `JetBrains Mono` 500) и локальный `three` — **0 запросов к зарубежным CDN** (152-ФЗ).
- Для медклиник — обязательная рабочая версия для слабовидящих (Приказ 956н / ПП 736), реквизиты, Политика/Согласие ПДн и 0 зарубежных мессенджеров без сноски о Meta\*.
- Обязательная проверка Playwright-скриншотами на `1440px` и `390px` (`scrollWidth === innerWidth`, `0` ошибок консоли, `0` битых картинок).
