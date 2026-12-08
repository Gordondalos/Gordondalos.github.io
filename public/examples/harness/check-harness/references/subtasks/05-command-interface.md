# Субтаск 05. Проверь единый интерфейс управления

Общие ограничения и формат результата: [Check Harness](../../SKILL.md).

Предпочтителен один очевидный entrypoint:

```bash
make help
```

или эквивалент.

Проверь, можно ли из него обнаружить:

```bash
make bootstrap
make start
make stop
make restart

make frontend
make backend

make test
make test-unit
make test-integration
make test-e2e

make lint
make typecheck
make static-analysis

make verify
make clean
```

Не требуй именно Makefile.

Допустим любой стабильный task runner, если интерфейс очевиден агенту.
