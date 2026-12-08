# Субтаск 24. Добавь targeted verification

[Общие правила и вводные параметры](../../SKILL.md) обязательны для этого субтаска.

По возможности обеспечь команды уровня:

```bash
make test TEST=...
make test-unit PACKAGE=...
make test-integration SERVICE=...
make test-e2e SPEC=...
```

или существующий эквивалент.

Агент должен быстро получать feedback после небольшого изменения.
