# Память: обучение программированию и AI (из 5 видео пользователя, 2026‑12‑02)

Пользователь пишет по‑русски, учится программированию с цели «AI‑инженер». Отвечать по‑русски.

## Файлы
- `ГАЙД_программирование_и_AI.md` — маршрут обучения (5 шагов + MLOps + инструменты).
- `ПЛАН_проекта.md` — учебный проект «Запись онлайн + AI‑ассистент» (9 этапов).

## Ключевые выводы из видео
1. AI‑инженер за 5 шагов по порядку: Python → LLM/RAG → агенты/MCP → эвалы → прод. Эвалы просят в 2× чаще RAG (56% vs 26%, 390 вакансий США); кейс Moffatt v. Air Canada 2024.
2. MLOps бесплатно: DataTalksClub/mlops-zoomcamp, EthicalML/awesome-production-machine-learning, visenger/awesome-mlops.
3. Клон любого приложения: github.com/Jakeschincariol/replica-skill (11 скиллов, recon→…→deploy). Установка: `cp -r replica-skill/replica-* ~/.claude/skills/` или `/plugin marketplace add Jakeschincariol/replica-skill`.
4. Сайт с бэкендом одним промптом: сначала план (фронт + Cloudflare Workers + D1), потом код, потом самотест.
5. Звук для видео/UI: Openverse (5 млн звуков, без ключа), RealSFX (репо не найден; аналог — скилл real-sound из earshot), github.com/Leonxlnx/earshot (`pip install "earshot @ git+https://github.com/Leonxlnx/earshot"`, `npx skills add Leonxlnx/earshot`).

## Как помогать
- Объяснять, давать задания и проверять, а не просто писать код за пользователя.
- Всегда сначала план, потом код.

## Дополнительные материалы (из PDF-гайдов @gafurmakh, 2026-12-02)
- `docs/claude-models-and-limits.md` — какую модель Claude включать, лимиты, effort, команды.
- `docs/plugins.md` — плагины Claude Code: что установлено, что ставить после проверки, чего избегать.
- `docs/learn-programming-guide.md` — гайд по основам программирования с Claude (дорожная карта, запросы-шаблоны).
- `course/` — курс «Работа с Claude»: модуль 0, треки A (аналитик) и B (разработчик); PDF + видео с озвучкой.
- `docs/plan-telegram-bot.md` — разминочный проект «Telegram-бот Напоминалка» (5 недель, к шагу 1 «Python»).
  Основной проект — `ПЛАН_проекта.md`; бот — тренировка перед ним.
- Копия памяти есть в Notion (база Memories): профиль, предпочтения, проект, плагины.

## Выбор модели
- Haiku — вопросы, переводы, мелочи. Sonnet — основная работа и учёба (по умолчанию).
- Opus — сложное: архитектура, многостраничные сайты, агенты. Fable — только если Opus не справился.
- Правило: самая лёгкая модель, которая справится. `/model opusplan` — Opus планирует, Sonnet делает.

## Экономия лимита
- Новая тема → `/clear`. Всё в одном сообщении. Править кусок, а не всё.
- effort не выкручивать на простом; `ultracode` — только разово; `/fast` — платно.

## Плагины (официальный каталог Anthropic)
Облачная сессия одноразовая. Если плагинов нет — поставить:
`claude plugin install claude-code-setup superpowers playwright frontend-design context7`
(по одному: `claude plugin install <имя>`).

## Скилл collage (видео‑коллаж в стиле Vox)
- `.claude/skills/collage` — из github.com/prakhar2603/collage-skill (MIT). Команда: `/collage <тема>`.
- Нужно: Node 20+, ffmpeg, Chrome; `cd .claude/skills/collage/tools && npm install` в новой сессии (node_modules не в git).
- Рендер через `npx -y hyperframes@0.8.33`. Картинки и факты берёт с Wikimedia Commons и Wikipedia: в окружении Default они уже разрешены (en/ru.wikipedia.org, commons/upload.wikimedia.org).
- Опыт первого ролика (`videos/collage-sunset`, 2026‑12‑02):
  - Картинки Commons отдаёт с `thumb.wikimedia.org` (разрешён) и только стандартных размеров: `photos.mjs get ... --w 1280`. Часто 429 — качать по одной с паузами.
  - hyperframes ставить так: `mkdir -p /home/user/hf && cd /home/user/hf && npm i --ignore-scripts hyperframes@0.8.33 gsap@3.14.2` (npx падает на onnxruntime). Chrome есть: /usr/bin/google-chrome.
  - cdn.jsdelivr.net закрыт → GSAP класть в проект `assets/js/gsap.min.js` и подменять ссылку в FONTS.
  - Русский текст: Archivo Narrow и Permanent Marker без кириллицы → Oswald и Caveat.
  - На Linux нет `lift`: объекты как наклеенные фото и марки, солнце рисовать CSS‑градиентом.
- В облаке node‑скрипты скилла запускать с `NODE_USE_ENV_PROXY=1` (иначе fetch не идёт через прокси): `NODE_USE_ENV_PROXY=1 node .claude/skills/collage/tools/photos.mjs search "..."`.
