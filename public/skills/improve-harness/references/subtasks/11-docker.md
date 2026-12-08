# Субтаск 11. Учитывай Docker

[Общие правила и вводные параметры](../../SKILL.md) обязательны для этого субтаска.

Если используется Docker или Docker Compose, проверь:

```text
compose files
profiles
service names
volumes
ports
networks
environment
build
startup dependencies
health checks
logs
cleanup
```

Harness должен позволять:

```text
start
stop
restart
status
logs
rebuild
```

для требуемой области системы.

Не заставляй агента вручную собирать длинные docker-команды, если это регулярный workflow.
