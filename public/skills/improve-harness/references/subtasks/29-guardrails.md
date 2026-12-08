# Субтаск 29. Добавь безопасные guardrails

[Общие правила и вводные параметры](../../SKILL.md) обязательны для этого субтаска.

Опасные операции должны быть явно отделены:

```text
local
development
test
staging
production
```

Особенно контролируй:

```text
database writes
database reset
migrations
deploy
restart
external API calls
email
SMS
payments
customer data
```

Обычная development command не должна неявно обращаться к production.
