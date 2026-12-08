# Субтаск 20. Проверь безопасность database scripts

[Общие правила и вводные параметры](../../SKILL.md) обязательны для этого субтаска.

Каждая изменяющая БД команда должна учитывать environment.

Особенно:

```text
reset
truncate
drop
restore
seed
migration rollback
bulk update
```

Для production должны существовать отдельные guardrails.

Например, harness должен уметь предотвратить ситуацию:

```text
agent thinks:
test database

actual target:
production database
```
