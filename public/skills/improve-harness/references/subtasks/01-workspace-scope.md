# Субтаск 01. Определи фактическую область harness

[Общие правила и вводные параметры](../../SKILL.md) обязательны для этого субтаска.

После ответов пользователя исследуй выбранный scope.

Зафиксируй:

```text
Workspace
Target repositories
Target applications
Development location
Runtime location
Environment
Infrastructure
Database location
External dependencies
Verification scope
```

Если workspace содержит вложенные Git repositories, воспринимай их как независимые repositories, если структура проекта не определяет обратное.

Для каждого участвующего repository зафиксируй:

```text
Repository
Purpose
Language/runtime
Entrypoint
Dependencies
Start command
Test command
Verification command
Deployment/runtime relationship
```
