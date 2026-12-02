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
