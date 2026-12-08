---
name: improve-harness
description: Улучшает существующий coding-agent harness на основании доказанных проблем. Используй после check-harness, после повторяющихся проблем агента с навигацией, запуском, подготовкой данных, тестированием или диагностикой, либо когда repository workflow изменился. Перед изменениями определяет целевой проект, среду разработки и контур выполнения. Вносит минимальные изменения, необходимые для повышения автономности и проверяемости работы агента.
---

# Improve Harness

## Цель

Устранить реальные препятствия, из-за которых coding agent:

- не может понять систему;
- не может определить целевой repository или приложение;
- не может найти нужный компонент;
- не знает, где выполняется разработка;
- не знает, как запустить окружение;
- не понимает зависимости;
- не может подготовить требуемое состояние базы данных;
- не может выполнить targeted verification;
- не может диагностировать failure;
- не может доказать завершение задачи.

Harness должен обеспечивать цикл:

```text
UNDERSTAND
    ↓
LOCATE
    ↓
PREPARE ENVIRONMENT
    ↓
PREPARE DATA
    ↓
RUN
    ↓
CHANGE
    ↓
VERIFY
    ↓
DIAGNOSE
    ↓
PROVE
```

---

# Основной принцип

Не улучшай harness вслепую.

Перед анализом обязательно установи:

1. какой проект требуется улучшить;
2. где выполняется разработка;
3. какой контур используется;
4. какая инфраструктура участвует;
5. какие данные требуются для разработки и тестирования.

Каждое изменение должно закрывать конкретную наблюдаемую проблему.

Предпочитай:

```text
smallest sufficient fix
```

вместо:

```text
complete tooling redesign
```

---

# 0. Сначала установи контекст

Перед изменением harness задай пользователю короткий набор вопросов.

Не начинай изменять repository, пока эти параметры не определены.

## 0.1. Какой проект нужно улучшить?

Workspace может содержать несколько независимых repositories и приложений.

Сначала исследуй workspace и покажи найденные кандидаты, если их можно определить.

Например:

```text
Найдены:

- main-web
- backend
- e2e-tests
- template-editor
- crawler
- chat
```

После этого спроси:

> Какой проект или набор проектов должен покрывать этот harness?

Допустимые ответы могут включать:

```text
один repository
несколько связанных repositories
весь workspace
конкретный frontend
конкретный backend
frontend + backend
backend + e2e
полная система
```

Не предполагай автоматически, что весь workspace является областью изменений.

---

## 0.2. Где выполняется разработка?

Спроси:

> Где coding agent должен выполнять разработку?

Определи один или несколько вариантов:

```text
LOCAL

SSH REMOTE

SSH + DOCKER

SSH + DOCKER COMPOSE

SSH + KUBERNETES

LOCAL + DOCKER

LOCAL + KUBERNETES

другая схема
```

Если используется SSH, дополнительно установи:

```text
где находится source code
где запускаются команды
где находятся runtime services
как осуществляется доступ
нужно ли копирование/sync файлов
где находятся logs
```

---

## 0.3. Какой контур используется?

Обязательно спроси:

> В каком контуре агент должен работать?

Например:

```text
локальный development
личный development environment
общий development
test
QA
staging
production-like
production
```

Не считай `remote` автоматически production.

Не считай Kubernetes автоматически production.

Инфраструктура и контур — разные характеристики.

---

## 0.4. Production или non-production

Явно установи:

```text
PRODUCTION
или
NON-PRODUCTION
```

Если это production, значительно усили требования к:

- destructive actions;
- database access;
- migrations;
- credentials;
- deploy;
- restart;
- data modification;
- external integrations.

Coding agent не должен иметь неявный production access через обычные development commands.

---

## 0.5. Какая инфраструктура используется?

Установи применимые технологии:

```text
bare process
Docker
Docker Compose
Kubernetes
systemd
VM
SSH
local database
remote database
shared services
mock services
другое
```

Не требуй Docker или Kubernetes, если проект их не использует.

Harness должен отражать реальный способ разработки, а не идеальную инфраструктуру.

---

## Ограничение области и разрешений

Если пользователь уже явно определил параметр в текущем поручении или в актуальном
отчёте `check-harness`, используй его после проверки актуальности. Спрашивай только
недостающие значения; дождись ответов до изменений. Отсутствие ответа не означает выбор.

До выбора проекта ограничь поиск инструкциями, описаниями, манифестами и реестрами
приложений для составления списка кандидатов. Покажи название, точный путь, назначение
и источник сведений. Не обходи исходники всех проектов и не запускай их команды.

Все субтаски относятся только к выбранным проектам и необходимым зависимостям.
Расширение области на другой проект или среду согласуй с пользователем.
Зафиксируй отдельно место исходников, место выполнения команд и место работающих служб.

Тип среды не является разрешением на её изменение. Соблюдай действующие инструкции
репозитория и разрешения пользователя. Не меняй `.env`, не публикуй секреты и не выполняй
развёртывание, перезапуск, необратимые операции с рабочими данными или Git без явного
разрешения. Для проверки записи и подготовки данных предпочитай отдельный подтверждённый
непроизводственный стенд. Недоступную или небезопасную проверку отмечай как ограничение.

---

# 39 субтасков улучшения

При запуске навыка оформи каждый пункт ниже как отдельный субтаск.
Передай исполнителю выбранные проекты, место разработки, окружение, тип среды,
инфраструктуру, сведения о БД, ограничения, отчёт `check-harness` при наличии
и файл соответствующего субтаска. Загружай подробности перед выполнением пункта.

Сначала выполни 01–05: область, исходное состояние, доказательства, карту исправлений
и приоритеты. После этого предложи план подключения инструментов из 37–39 вместе с другими исправлениями; установку и изменение конфигурации выполняй после согласования. Вноси изменения 06–32 и 37–39 в порядке P0 → P1 → P2 → P3 с учётом зависимостей.
Правила 33 и 36 действуют с начала работы. Проверку 34 выполняй после каждой
логической группы изменений, включая 37–39; завершай общей проверкой 35 и итоговым отчётом.

Для каждого из 39 пунктов зафиксируй применимость. Пункты 09–12 выполняй только
для используемых способов разработки и инфраструктуры, 14–20 и 23 — при наличии БД.
Неприменимость обоснуй; применимый незавершённый пункт укажи как оставшийся пробел.
Не создавай инструменты или команды ради отметки о прохождении пункта.

Изменения одной среды и файлов выполняй последовательно. Каждый субтаск возвращает
доказанную проблему, затронутые пути, минимальное изменение, выполненные команды,
место их запуска, целевую среду, коды завершения, результаты и ограничения.
Связывай изменения и доказательства с картой из субтаска 04. Не считай наличие
команды, пропуск или прерванный запуск доказательством её работы.

`COMPLETE` означает, что выбранные проблемы устранены и применимые проверки
подтверждены. `PARTIAL` означает наличие выполненных улучшений и оставшихся пробелов.
`BLOCKED` означает, что выполнение остановлено конкретным препятствием;
укажи его и требуемый следующий шаг. Статус относится только к выбранной области.

| Субтаск | Область |
| --- | --- |
| 01 | [Определи фактическую область harness](references/subtasks/01-workspace-scope.md) |
| 02 | [Зафиксируй baseline](references/subtasks/02-baseline.md) |
| 03 | [Используй результаты check-harness](references/subtasks/03-check-harness-report.md) |
| 04 | [Построй remediation map](references/subtasks/04-remediation-map.md) |
| 05 | [Приоритет исправлений](references/subtasks/05-priorities.md) |
| 06 | [Улучши discoverability](references/subtasks/06-discoverability.md) |
| 07 | [Организуй hierarchy инструкций](references/subtasks/07-instruction-hierarchy.md) |
| 08 | [Улучши command surface](references/subtasks/08-command-interface.md) |
| 09 | [Учитывай локальную разработку](references/subtasks/09-local-development.md) |
| 10 | [Учитывай SSH-разработку](references/subtasks/10-ssh-development.md) |
| 11 | [Учитывай Docker](references/subtasks/11-docker.md) |
| 12 | [Учитывай Kubernetes](references/subtasks/12-kubernetes.md) |
| 13 | [Улучши environment bootstrap](references/subtasks/13-environment-bootstrap.md) |
| 14 | [Проверь подготовку базы данных](references/subtasks/14-database-preparation.md) |
| 15 | [Найди scripts подготовки данных](references/subtasks/15-data-scripts.md) |
| 16 | [Проверь воспроизводимость тестовых данных](references/subtasks/16-reproducible-data.md) |
| 17 | [Разделяй базовые и сценарные данные](references/subtasks/17-base-and-scenario-data.md) |
| 18 | [Проверь idempotency data scripts](references/subtasks/18-repeatable-data-scripts.md) |
| 19 | [Проверь DB reset](references/subtasks/19-database-reset.md) |
| 20 | [Проверь безопасность database scripts](references/subtasks/20-database-safety.md) |
| 21 | [Улучши dependency management](references/subtasks/21-dependencies.md) |
| 22 | [Улучши verification ladder](references/subtasks/22-verification-ladder.md) |
| 23 | [Свяжи data setup и тестирование](references/subtasks/23-data-and-tests.md) |
| 24 | [Добавь targeted verification](references/subtasks/24-targeted-verification.md) |
| 25 | [Улучши diagnosis](references/subtasks/25-diagnosis.md) |
| 26 | [Раздели orchestration и product code](references/subtasks/26-orchestration-boundary.md) |
| 27 | [Улучши multi-repository navigation](references/subtasks/27-repository-navigation.md) |
| 28 | [Добавь environment map](references/subtasks/28-environments.md) |
| 29 | [Добавь безопасные guardrails](references/subtasks/29-guardrails.md) |
| 30 | [Улучши Definition of Done](references/subtasks/30-definition-of-done.md) |
| 31 | [Добавь baseline awareness](references/subtasks/31-baseline-awareness.md) |
| 32 | [Улучши session independence](references/subtasks/32-session-independence.md) |
| 33 | [Не переусложняй](references/subtasks/33-simplicity.md) |
| 34 | [Проверь изменения](references/subtasks/34-verification.md) |
| 35 | [Clean-context validation](references/subtasks/35-clean-context.md) |
| 36 | [Не подменяй product development](references/subtasks/36-product-boundary.md) |
| 37 | [Подключи поиск и экономию контекста](references/subtasks/37-context-tooling.md) |
| 38 | [Подключи обратную связь через наблюдаемость](references/subtasks/38-observability-feedback.md) |
| 39 | [Внедри Dev Quality Gates](references/subtasks/39-dev-quality-gates.md) |

---

# Результат

Верни:

```text
HARNESS IMPROVEMENT: COMPLETE | PARTIAL | BLOCKED
```

Затем:

## Target

```text
Project:
Repositories:
Development mode:
Runtime:
Environment:
Production: yes/no
Database:
```

## Problems addressed

Какие доказанные проблемы исправлены.

## Changes

Для каждого изменения:

```text
Problem:
...

Repository:
...

Change:
...

Why:
...

Verification:
...
```

## Database preparation

Укажи:

```text
migration command
base-data command
scenario-data command
reset/restore command
```

Если какого-либо механизма нет, укажи это явно.

## Tooling and Quality Gates

Для субтасков 37–39 укажи установленные версии, сохранённые эквиваленты, область настройки, проверенные команды и результаты, исходный и сокращённый объём вывода, положительные и отрицательные проверки gates, исключения, способ отката и незавершённые проверки. Не заявляй экономию стоимости LLM без данных провайдера.

## Remaining gaps

Что ещё мешает полной автономности.

## Commands available

Покажи итоговый canonical command surface.

## Agent workflow

Покажи итоговый путь:

```text
discover project
→ identify environment
→ bootstrap
→ start dependencies
→ prepare database
→ prepare scenario data
→ run
→ change
→ targeted verification
→ broader verification
→ prove
```

## Final validation

Ответь:

> Может ли новый coding agent получить задачу в выбранном проекте, самостоятельно подготовить окружение и данные, выполнить изменение и доказать результат?

`YES` / `PARTIALLY` / `NO`

Сошлись на конкретные выполненные проверки.

---

# Главное правило

Хороший harness должен отвечать не только на вопрос:

> Как запустить код?

Он должен давать агенту воспроизводимый путь:

```text
КАКОЙ ПРОЕКТ
      ↓
ГДЕ РАБОТАТЬ
      ↓
В КАКОМ КОНТУРЕ
      ↓
КАК ПОДНЯТЬ СИСТЕМУ
      ↓
КАК ПОДГОТОВИТЬ ДАННЫЕ
      ↓
КАК ИЗМЕНИТЬ
      ↓
КАК ПРОВЕРИТЬ
      ↓
КАК ДОКАЗАТЬ РЕЗУЛЬТАТ
```
