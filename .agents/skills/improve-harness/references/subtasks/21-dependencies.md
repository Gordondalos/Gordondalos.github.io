# Субтаск 21. Улучши dependency management

[Общие правила и вводные параметры](../../SKILL.md) обязательны для этого субтаска.

Сделай явными:

```text
service dependencies
startup order
ports
URLs
databases
queues
caches
external services
required infrastructure
optional infrastructure
```

Если существует несколько profiles, назови их явно.

Например:

```text
minimal
frontend
backend
integration
e2e
full
```
