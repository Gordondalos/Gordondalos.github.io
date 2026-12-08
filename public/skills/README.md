# Каталог инженерных Skills

Выбирайте навык по ожидаемому результату. Однофайловые скилы скачиваются в Markdown. Комплекты с дополнительными файлами скачиваются в ZIP. Установите папку целиком, сохранив относительные пути.

Основной маршрут: уточнение требований → спецификация → ревью → тестирование → план → ревью плана → декомпозиция → реализация → независимая проверка → документация → ретроспектива.

## Подготовка Harness

| Навык | Назначение | Источник / состояние |
|---|---|---|
| `check-harness` | Проверить, готов ли выбранный проект и его окружение к работе с агентом. Среди 20 проверок — инструменты для работы с контекстом, наблюдаемость и Quality Gates. | [Скачать архив](check-harness.zip) |
| `improve-harness` | Устранить подтверждённые проблемы с окружением, данными, командами и проверками. Из 39 подзадач выбрать нужные и согласовать подключение инструментов. | [Скачать архив](improve-harness.zip) |
| `/init` | Создать заготовку `AGENTS.md` в Codex или `CLAUDE.md` в Claude Code | Встроенная команда |
| `setup-pre-commit` | Настроить проверки перед коммитом | [Скачать архив](setup-pre-commit.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `setup-ts-deep-modules` | Настроить проверку границ модулей TypeScript | [Скачать архив](setup-ts-deep-modules.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `git-guardrails-claude-code` | Настроить ограничения опасных команд Git в Claude Code | [Скачать архив](git-guardrails-claude-code.zip) · [Оригинал](https://github.com/mattpocock/skills) |

## Исследование и постановка задачи

| Навык | Назначение | Источник / состояние |
|---|---|---|
| `grill-me` | Провести подробное интервью о плане или решении | [Скачать архив](grill-me.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `grill-with-docs` | Провести интервью с фиксацией решений и терминов | [Скачать архив](grill-with-docs.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `grilling` | Проверить замысел уточняющими вопросами | [Скачать архив](grilling.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `domain-modeling` | Уточнить понятия предметной области и глоссарий | [Скачать архив](domain-modeling.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `research` | Исследовать вопрос по первичным источникам | [Скачать архив](research.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `overview` | Кратко изложить согласованный объём будущих работ | [Скачать SKILL.md](overview/SKILL.md) |
| `prototype` | Создать временный образец для проверки идеи | [Скачать архив](prototype.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `to-questionnaire` | Составить вопросы для другого участника | [Скачать архив](to-questionnaire.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `business-process-trace` | Показать реализованный бизнес-процесс и цепочку вызовов | [Скачать архив](business-process-trace.zip) |
| `show-me` | Объяснить тему схемой и структурой кода | [Скачать SKILL.md](../examples/antislop/show-me/SKILL.md) |
| `show-me-general` | Объяснить тему схемой или отдельной HTML-страницей | [Скачать SKILL.md](show-me-general/SKILL.md) |
| `triage` | Разобрать обращения и подготовить задачи | [Скачать архив](triage.zip) · [Оригинал](https://github.com/mattpocock/skills) |

## Спецификации

| Навык | Назначение | Источник / состояние |
|---|---|---|
| `spec-writer` | Подготовить черновик спецификации из READY Discovery, сохраняя один источник фактов | [Скачать архив](spec-writer.zip) |
| `spec-review` | Проверить спецификацию по фактам и ограничениям | [Скачать SKILL.md](spec-review/SKILL.md) · [Оригинал](https://github.com/hburaktasyurek/agent-skills-and-commands) |
| `spec-readiness` | Проверить достаточность спецификации для реализации | [Скачать архив](spec-readiness.zip) · [Оригинал](https://github.com/hburaktasyurek/agent-skills-and-commands) |
| `to-spec` | Создать спецификацию по завершённому обсуждению | [Скачать архив](to-spec.zip) · [Оригинал](https://github.com/mattpocock/skills) |

## Тестирование

| Навык | Назначение | Источник / состояние |
|---|---|---|
| `make-baseline` | По согласованной SPEC описать затрагиваемые API, оценить покрытие и типизацию, сравнить два прогона целевого и полного наборов и вынести в `baseline.md` вердикт о готовности или недостающих тестах. | [Скачать SKILL.md](make-baseline/SKILL.md) |

## Планирование и декомпозиция

| Навык | Назначение | Источник / состояние |
|---|---|---|
| `spec-to-plan` | По согласованной SPEC выбрать решение и сценарные шаги; использовать исследование и записать значимые ADR | [Скачать архив](spec-to-plan.zip) |
| `plan-review` | Проверить план и каждую задачу через `task-readiness`, включая учёт метрик; сообщить дефекты и готовность | [Скачать SKILL.md](plan-review/SKILL.md) |
| `plan-to-tasks` | Разбить согласованный план на атомарные сценарные задачи с конкретным RED и создать `progress.md` | [Скачать архив](plan-to-tasks.zip) |
| `plan` | Исследовать задачу и подготовить план реализации | [Скачать SKILL.md](plan/SKILL.md) |
| `to-tickets` | Разбить согласованный объём на задачи с зависимостями | [Скачать архив](to-tickets.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `task-setter` | Описать один проверяемый срез в From Plan без нового исследования или в Standalone по затронутому маршруту; сохранить `/tdd` | [Скачать архив](task-setter.zip) |
| `task-readiness` | Оценить скрытый объём, договоры предшественников и готовность каждой задачи; обязателен при ревью плана | [Скачать SKILL.md](task-readiness/SKILL.md) |
| `task-prompter` | Подготовить промпты реализации | [Скачать SKILL.md](task-prompter/SKILL.md) |
| `wayfinder` | Построить карту решений для большой работы | [Скачать архив](wayfinder.zip) · [Оригинал](https://github.com/mattpocock/skills) |

## Реализация и управление работой

| Навык | Назначение | Источник / состояние |
|---|---|---|
| `task-orchestrator` | По запросу вести выполнение готовых задач. Если исходных данных не хватает, вернуть задачу на подготовку. | [Скачать архив](task-orchestrator.zip) |
| `tdd` | Проектировать проверки поведения и реализовывать функциональные задачи через RED → GREEN → REFACTOR и регрессию | [Скачать архив](tdd.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `implement` | Реализовать согласованную спецификацию или задачи | [Скачать архив](implement.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `implement-spec` | Реализовать результат to-spec и to-tickets | [Скачать архив](implement-spec.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `chief-of-staff` | Координировать большую цель через подагентов и сохранять решения; явный вызов | [Скачать архив](chief-of-staff.zip) |
| `orchestration` | Координировать агентов Orca и зависимости задач | [Скачать SKILL.md](orchestration/SKILL.md) · [Оригинал](https://github.com/stablyai/orca) |
| `cross-review` | Заказать ревью агенту с указанной моделью | [Скачать SKILL.md](cross-review/SKILL.md) |
| `loop-me` | Уточнить требования к рабочему процессу | [Скачать архив](loop-me.zip) · [Оригинал](https://github.com/mattpocock/skills) |

## Архитектура и антислоп

| Навык | Назначение | Источник / состояние |
|---|---|---|
| `codebase-design` | Обсудить устройство модулей и их границы | [Скачать архив](codebase-design.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `improve-codebase-architecture` | Найти возможности улучшения архитектуры и обсудить их | [Скачать архив](improve-codebase-architecture.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `kill-slop` | До правок ограничить diff принятой задачей; обязателен исполнителю task-orchestrator | [Скачать архив](kill-slop.zip) |
| `simple-engineering` | Переиспользовать существующий механизм и реализовать достаточное решение внутри PLAN; обязателен исполнителю task-orchestrator | [Скачать архив](simple-engineering.zip) |
| `ponytail` | Ограничить правку необходимым объёмом и отметить, что осталось за рамками задачи и какие риски сохранились. | [Скачать SKILL.md](../examples/antislop/ponytail/SKILL.md) |

## Ревью и приёмка

| Навык | Назначение | Источник / состояние |
|---|---|---|
| `code-review` | Проверить изменения относительно выбранного коммита или ветки | [Скачать архив](code-review.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `comprehensive-review` | Провести подробное ревью несколькими агентами по явному запросу | [Скачать архив](comprehensive-review.zip) |
| `systematic-code-review` | Оркестратор организует независимое ревью, распределяет направления и собирает итоговый вердикт. Полный аудит из 16 этапов запускается по запросу или по финальной задаче плана. В аудите проверяют состав изменений, соответствие задаче, поведение, регрессии и совместимость, данные, контракты, ошибки, безопасность, производительность, архитектуру, локализацию, наблюдаемость, поддерживаемость, тесты, статический анализ и правила проекта. | [Скачать архив](systematic-code-review.zip) |
| `test-planner` | Составить план тестов для задачи | [Скачать SKILL.md](test-planner/SKILL.md) |
| `verify` | Пройти сценарий на запущенном приложении в окне или терминале, проверить проблемные варианты и записать вердикт. | [Скачать SKILL.md](verify/SKILL.md) |

## Диагностика и производительность

| Навык | Назначение | Источник / состояние |
|---|---|---|
| `diagnosing-bugs` | Исследовать сложную ошибку или замедление | [Скачать архив](diagnosing-bugs.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `codebase-memory` | Исследовать код через граф связей | [Скачать SKILL.md](codebase-memory/SKILL.md) |
| `request-performance-analyzer` | Анализировать частоту, длительность и долю ошибок запросов по агрегированным метрикам. | [Скачать архив](request-performance-analyzer.zip) |

## Документация и коммуникация

| Навык | Назначение | Источник / состояние |
|---|---|---|
| `doc-writer` | Создать или обновить документацию | [Скачать SKILL.md](doc-writer/SKILL.md) |
| `spec-to-module-documentation` | После приёмки описать реализованный бизнес-процесс в постоянной документации. Временные материалы удалять по подтверждённому списку. | [Скачать архив](spec-to-module-documentation.zip) |
| `technical-writing-cursor` | Явно запросить редактуру по правилам Cursor; полный навык требует дополнительный `unslop` | [Скачать архив](technical-writing-cursor.zip) |
| `technical-writing-riekelt` | Явно запросить стиль и правила источников riekelt; полный маршрут требует дополнительных навыков типов документов | [Скачать архив](technical-writing-riekelt.zip) |
| `writing-beats` | Собрать последовательность смысловых частей текста | [Скачать архив](writing-beats.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `writing-for-agents` | Писать инструкции и навыки для агентов; руководство, справочник и подписи интерфейса на русском | [Скачать архив](writing-for-agents.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `writing-fragments` | Собрать исходные фрагменты для текста | [Скачать архив](writing-fragments.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `writing-shape` | Сформировать структуру статьи и абзацев | [Скачать архив](writing-shape.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `handoff` | Подготовить документ для передачи работы | [Скачать архив](handoff.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `claude-handoff` | Передать работу новому фоновому агенту | [Скачать архив](claude-handoff.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `pr` | Подготовить описание запроса на слияние | [Скачать архив](pr.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `retro` | Разобрать результаты рабочего сеанса | [Скачать SKILL.md](../examples/harness/retro/SKILL.md) · [Оригинал](https://github.com/mattpocock/skills) |

## Git и эксплуатация

| Навык | Назначение | Источник / состояние |
|---|---|---|
| `commit` | Commit/push по явному запросу | [Скачать SKILL.md](commit/SKILL.md) |
| `server-deploy` | Проверить готовность и возможность отката перед согласованным серверным обновлением. | [Скачать архив](server-deploy.zip) |

## Рабочая среда и обучение

| Навык | Назначение | Источник / состояние |
|---|---|---|
| `ask-matt` | Подобрать навык и порядок работы | [Скачать архив](ask-matt.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `find-skills` | Найти подходящие навыки | [Скачать SKILL.md](find-skills/SKILL.md) · [Оригинал](https://github.com/vercel-labs/skills) |
| `skill-creator` | Создать или изменить навык | [Скачать архив](skill-creator.zip) |
| `computer-use` | Управлять видимыми окнами через Orca | [Скачать SKILL.md](computer-use/SKILL.md) · [Оригинал](https://github.com/stablyai/orca) |
| `orca-cli` | Работать с каталогами, терминалами и задачами Orca | [Скачать SKILL.md](orca-cli/SKILL.md) · [Оригинал](https://github.com/stablyai/orca) |
| `migrate-to-shoehorn` | Перенести подготовку тестовых данных на shoehorn | [Скачать архив](migrate-to-shoehorn.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `setup-matt-pocock-skills` | Настроить учёт задач и документы для набора Matt Pocock | [Скачать архив](setup-matt-pocock-skills.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `teach` | Объяснить новый приём или понятие | [Скачать архив](teach.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `wait-what` | Переформулировать непонятное объяснение | [Скачать архив](wait-what.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `wizard` | Подготовить пошаговую командную инструкцию для пользователя | [Скачать архив](wizard.zip) · [Оригинал](https://github.com/mattpocock/skills) |
| `scaffold-exercises` | Подготовить структуру учебных упражнений | [Скачать архив](scaffold-exercises.zip) · [Оригинал](https://github.com/mattpocock/skills) |
