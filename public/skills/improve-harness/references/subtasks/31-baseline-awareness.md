# Субтаск 31. Добавь baseline awareness

[Общие правила и вводные параметры](../../SKILL.md) обязательны для этого субтаска.

Если проект имеет существующие failures, зафиксируй:

```text
Known baseline:
- test X flaky
- warning Y expected
- suite Z disabled
```

При наличии shared test database также учитывай known data-state issues.

Не позволяй использовать baseline для оправдания новой regression.
