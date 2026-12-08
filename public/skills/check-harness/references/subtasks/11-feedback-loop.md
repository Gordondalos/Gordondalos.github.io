# Субтаск 11. Проверь feedback loop

Общие ограничения и формат результата: [Check Harness](../../SKILL.md).

Проверь реальный цикл:

```text
change
  ↓
verification
  ↓
failure
  ↓
diagnosis
  ↓
fix
  ↓
verification
```

Агент должен получать достаточно информации для следующего действия.

Наличие тестов само по себе не означает хороший feedback loop.
