# Субтаск 13. Проверь baseline

Общие ограничения и формат результата: [Check Harness](../../SKILL.md).

Harness должен позволять отличить:

```text
ошибка уже была
```

от:

```text
ошибку внёс агент
```

Проверь наличие механизма baseline:

- чистый test run;
- known failures;
- flaky tests;
- ignored failures;
- expected warnings;
- current build status.
