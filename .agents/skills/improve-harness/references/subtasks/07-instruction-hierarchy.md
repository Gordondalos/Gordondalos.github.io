# Субтаск 07. Организуй hierarchy инструкций

[Общие правила и вводные параметры](../../SKILL.md) обязательны для этого субтаска.

Для multi-repository workspace предпочтительно:

```text
harness-project/
    AGENTS.md

    docs/
        architecture.md
        repositories.md
        environments.md

    backend/
        AGENTS.md

    frontend/
        AGENTS.md

    tests/
        AGENTS.md
```

Root instructions содержат cross-project правила.

Repository instructions содержат правила конкретного repository.

Локальные инструкции могут описывать отдельное приложение или subsystem.

Не дублируй одинаковые правила без необходимости.
