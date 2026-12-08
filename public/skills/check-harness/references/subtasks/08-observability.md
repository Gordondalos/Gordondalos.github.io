# Субтаск 08. Проверь observability

Общие ограничения и формат результата: [Check Harness](../../SKILL.md).

Когда что-то ломается, агент должен понять почему.

Проверь наличие:

- stdout/stderr;
- structured logs;
- log locations;
- health checks;
- readiness checks;
- error messages;
- test reports;
- browser console;
- backend logs;
- database errors;
- CI artifacts.

Плохой harness:

```text
command failed
```

Хороший harness:

```text
backend failed health check

service: payments-api
port: 3000
log: .harness/logs/payments-api.log
last error:
ECONNREFUSED mysql:3306
```
