# Субтаск 02. Проверь навигацию агента

Общие ограничения и формат результата: [Check Harness](../../SKILL.md).

Новый агент должен быстро понять:

```text
Что это за система?
Где находится нужный код?
Как связаны компоненты?
Где документация?
Где команды запуска?
Где тесты?
Как проверить изменение?
```

Проверь наличие и качество:

- `AGENTS.md`;
- repository-level instructions;
- architecture documentation;
- service/component map;
- README;
- ADR / decisions;
- development documentation;
- testing documentation;
- CI documentation;
- Makefile / task runner / scripts.

Если документация существует, но агенту необходимо искать команды случайным образом по package.json, CI yaml и shell scripts, считай discoverability недостаточной.
