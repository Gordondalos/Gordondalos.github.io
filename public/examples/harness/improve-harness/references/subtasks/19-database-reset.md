# Субтаск 19. Проверь DB reset

[Общие правила и вводные параметры](../../SKILL.md) обязательны для этого субтаска.

Для non-production среды выясни, существует ли безопасный способ вернуть БД к известному состоянию.

Например:

```text
reset
recreate
restore snapshot
truncate test data
rollback fixture
```

Не создавай destructive reset для production.

Production database никогда не должна использовать обычный development reset workflow.
