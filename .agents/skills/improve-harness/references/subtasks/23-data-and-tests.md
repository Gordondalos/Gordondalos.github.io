# Субтаск 23. Свяжи data setup и тестирование

[Общие правила и вводные параметры](../../SKILL.md) обязательны для этого субтаска.

Integration/e2e verification не должно зависеть от случайного состояния общей БД.

Проверь цепочку:

```text
PREPARE ENV
    ↓
PREPARE DATABASE
    ↓
PREPARE SCENARIO DATA
    ↓
RUN TEST
    ↓
VERIFY RESULT
    ↓
CLEANUP / RESET
```

Если test требует специальных данных, способ их подготовки должен быть discoverable.
