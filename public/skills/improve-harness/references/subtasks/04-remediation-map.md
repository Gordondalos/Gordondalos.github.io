# Субтаск 04. Построй remediation map

[Общие правила и вводные параметры](../../SKILL.md) обязательны для этого субтаска.

Для каждого finding сформируй:

```text
Problem
Affected repository
Affected workflow
Environment
Root cause
Minimal correction
Verification
```

Пример:

```text
Problem:
Agent не знает, как поднять backend.

Repository:
backend

Environment:
SSH + Docker Compose / test

Root cause:
Команда запуска существует только в CI configuration.

Minimal correction:
Добавить canonical development command.

Verification:
Новый агент может обнаружить команду,
запустить backend и проверить health.
```
