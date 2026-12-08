# Субтаск 09. Проверь verification ladder

Общие ограничения и формат результата: [Check Harness](../../SKILL.md).

Определи доступные уровни проверки.

Минимально рассмотри:

```text
Level 1
format / syntax

Level 2
lint

Level 3
typecheck

Level 4
unit tests

Level 5
integration tests

Level 6
contract/API tests

Level 7
e2e

Level 8
build

Level 9
runtime smoke test
```

Не все уровни обязательны для каждого проекта.

Но агент должен понимать, какие уровни применимы для конкретного изменения.
