# Плагины для Claude Code — что установлено и что ещё стоит знать

Источник: подборка «34 бесплатных плагина для Claude Code» (@gafurmakh, ноябрь 2026).

## Установлено (официальный каталог Anthropic — безопасно)

| Плагин | Зачем | Команда |
|---|---|---|
| claude-code-setup | Изучает проект и советует хуки, скиллы, MCP, субагентов | `claude plugin install claude-code-setup` |
| superpowers | Сначала план и тесты, потом код, потом самопроверка | `claude plugin install superpowers` |
| playwright | Браузер для Claude: кликает по сайту, находит поломки | `claude plugin install playwright` |
| frontend-design | Интерфейсы, которые не выглядят «сделанными ИИ» (замена Unslop) | `claude plugin install frontend-design` |
| context7 | Свежая документация библиотек, чтобы код не был по устаревшему API | `claude plugin install context7` |

Уже встроено без установки: `/code-review`, `/security-review`, `/simplify` (аналоги Security Audit и Ponytail).

## Из подборки — полезно для учёбы, ставить вручную после проверки
Это сторонние GitHub-репозитории, не из каталога Anthropic. Перед установкой открой репозиторий,
посмотри, что он делает (особенно хуки и скрипты), и только потом ставь.

- **Karpathy Skills** — один CLAUDE.md против частых ошибок в коде. Можно просто скопировать правила в свой CLAUDE.md.
- **Matt Pocock Skills** — навыки практикующего инженера (TypeScript).
- **Claude-Mem** — память между сессиями (в облаке лучше хранить CLAUDE.md в GitHub-репозитории).
- **Caveman** — короткие ответы, экономия токенов. Новичку НЕ нужен: объяснения важнее.
- **Graphify** — карта кода; пригодится, когда проект станет большим.
- **Supabase MCP** — если делаешь приложение с базой данных на Supabase.

## Не ставить без особой причины
- OmniRoute, Free LLM API — прокси к сторонним моделям: твой код и запросы уходят чужим серверам.
- REA, Replica, Craft Anything, Reanimate — клонирование/реверс чужих приложений: риски по лицензиям.
- Everything Claude Code, Agency Agents — огромные паки, едят контекст и лимит.
- Видео/3D/звук (HyperFrames, Remotion, Blender MCP, Earshot, Lemo, Higgsfield) — только под конкретную задачу.
