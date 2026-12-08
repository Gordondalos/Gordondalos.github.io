# Субтаск 04. Проверь bootstrap

Общие ограничения и формат результата: [Check Harness](../../SKILL.md).

Определи путь запуска проекта с чистого состояния.

Ищи canonical commands, например:

```bash
make bootstrap
make install
make env
make start
```

или эквиваленты.

Проверь:

- установку зависимостей;
- environment variables;
- `.env.example`;
- секреты;
- базы данных;
- migrations;
- fixtures/seeds;
- внешние сервисы;
- Docker;
- локальные сервисы;
- необходимые версии runtime;
- package managers;
- системные зависимости.

Зафиксируй все ручные действия.

Каждый undocumented manual step — потенциальный defect harness.
