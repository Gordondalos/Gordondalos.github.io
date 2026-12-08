# Субтаск 22. Улучши verification ladder

[Общие правила и вводные параметры](../../SKILL.md) обязательны для этого субтаска.

Для каждого типа изменения должен существовать пропорциональный verification path.

Например:

```text
TypeScript change
→ typecheck

local logic
→ targeted unit test

database behavior
→ integration test

API contract
→ API/contract test

cross-system flow
→ e2e

release-sensitive change
→ broader regression
```

Не заставляй запускать полный e2e для каждого локального изменения.

Но не заменяй integration/e2e unit-тестом там, где проверяется интеграция.
