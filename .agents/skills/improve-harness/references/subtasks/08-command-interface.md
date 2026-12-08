# Субтаск 08. Улучши command surface

[Общие правила и вводные параметры](../../SKILL.md) обязательны для этого субтаска.

Предпочитай один очевидный интерфейс управления harness.

Если проект уже использует Makefile — расширяй его.

Например:

```bash
make help

make bootstrap

make start
make stop
make restart

make backend
make frontend

make db-up
make db-migrate
make db-seed

make test
make test-unit
make test-integration
make test-e2e

make lint
make typecheck

make verify

make logs
make status

make clean
```

Не требуй именно эти команды.

Команды должны соответствовать фактической инфраструктуре.
