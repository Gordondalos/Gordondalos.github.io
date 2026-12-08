# Субтаск 07. Проверь dependency graph

Общие ограничения и формат результата: [Check Harness](../../SKILL.md).

Построй карту зависимостей:

```text
frontend
   ↓
backend
   ↓
database

backend
   ↓
external-service

e2e
   ↓
frontend + backend + database
```

Проверь:

- известен порядок запуска;
- определены required dependencies;
- определены optional dependencies;
- понятны ports;
- понятны URLs;
- понятно, какие environment profiles существуют;
- отсутствуют скрытые зависимости.
