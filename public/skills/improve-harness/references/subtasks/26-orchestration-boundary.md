# Субтаск 26. Раздели orchestration и product code

[Общие правила и вводные параметры](../../SKILL.md) обязательны для этого субтаска.

Harness repository может управлять несколькими независимыми repositories.

Например:

```text
harness-project/
    AGENTS.md
    Makefile

    docs/
    scripts/

    main-app/
    tests/
    template-engine/
    crawler/
    chat/
```

Вложенные repositories могут оставаться независимыми.

Harness repository хранит:

```text
orchestration
cross-project documentation
shared agent instructions
environment scripts
verification commands
data preparation orchestration
```

Не переноси туда product code без необходимости.
