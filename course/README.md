# Курс «Работа с Claude»

Каждый модуль включает PDF-конспект, видео на 2–3 минуты с озвучкой ElevenLabs и русскими субтитрами, сценарий и задание.

| Модуль | Тема | Папка |
|---|---|---|
| 0 | Как устроен Claude: сильные и слабые стороны, уязвимости | `module-0/` |
| B1 | Python с Claude Code (трек «Разработчик») | `B1/` |
| A1 | Анализ таблиц с Claude (трек «AI-аналитик») | `A1/` |
| B2 | git и GitHub | `B2/` |
| A2 | SQL с Claude | `A2/` |

## Структура курса
- **Модуль 0** — общий для всех.
- **Трек A «AI-аналитик»**: A1 таблицы, A2 SQL, A3 статистика, A4 дашборды, A5 отчёт для бизнеса.
- **Трек B «Разработчик»**: B1 Python, B2 git/GitHub, B3 бот-напоминалка, B4 веб и API (Cloudflare Workers), B5 LLM и RAG, B6 агенты и MCP, B7 эвалы и тесты, B8 прод и безопасность.
- **Модуль Z** — новые идеи: как зарабатывать с Claude.

## Сборка модуля (`tools/`)
1. В папке модуля в `src/` нужны `body.html` (текст PDF), `slides.json` и `script.txt` (абзацев столько же, сколько слайдов).
2. `python3 tools/build.py <папка> <pdf> <заголовок>` создаёт PDF и PNG-слайды (нужен Playwright).
3. Озвучка `script.txt` в ElevenLabs (голос «Mark – Clear & Calm Explainer», модель eleven_v4) сохраняется в mp3.
4. `python3 tools/video.py <папка> <mp3> <mp4>` собирает видео: слайды переключаются по паузам в речи, субтитры встраиваются в файл.

## Бесплатная озвучка
Если кредиты ElevenLabs закончились: `edge-tts --voice ru-RU-DmitryNeural --file src/script.txt --write-media voice-edge.mp3` (запускать на Mac, из облака сервис закрыт), затем `python3 tools/video.py <папка> voice-edge.mp3 <mp4>`. Без голоса: `tools/silent.py`.
