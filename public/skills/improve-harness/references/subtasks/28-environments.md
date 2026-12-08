# Субтаск 28. Добавь environment map

[Общие правила и вводные параметры](../../SKILL.md) обязательны для этого субтаска.

Если существует больше одного окружения, документируй их явно.

Например:

```text
LOCAL
  frontend: local
  backend: local
  database: docker

DEV-REMOTE
  source: SSH host
  backend: Docker Compose
  database: remote dev DB

TEST
  runtime: Kubernetes
  namespace: project-test
  database: test DB

PRODUCTION
  runtime: Kubernetes
  namespace: project-prod
  destructive access: prohibited
```

Агент не должен выводить эту карту из случайных конфигов каждый раз заново.
