# Субтаск 15. Найди scripts подготовки данных

[Общие правила и вводные параметры](../../SKILL.md) обязательны для этого субтаска.

Обязательно проверь наличие scripts или commands для:

```text
seed
fixtures
factory data
test data
demo data
reference data
initial data
database reset
database cleanup
database snapshot/restore
```

Ищи их в:

```text
Makefile
package.json
scripts/
tools/
bin/
database/
migrations/
seeders/
fixtures/
test/
docker/
CI configuration
documentation
```

Не считай наличие SQL-файла достаточным.

Проверь, известно ли:

```text
когда его запускать
на какой БД
безопасно ли запускать повторно
какое состояние он создаёт
какие сценарии он покрывает
```
