# Субтаск 12. Учитывай Kubernetes

[Общие правила и вводные параметры](../../SKILL.md) обязательны для этого субтаска.

Если разработка использует Kubernetes, установи:

```text
cluster
context
namespace
deployment
pod/container
config
secrets mechanism
logs
exec
port-forward
rollout
restart policy
```

Harness должен явно показывать текущий context/namespace перед изменяющими действиями.

Особенно важно различать:

```text
development cluster
test cluster
staging cluster
production cluster
```

Не допускай destructive commands без явной информации о target environment.
