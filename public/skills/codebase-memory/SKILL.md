---
name: codebase-memory
description: "Используй граф знаний базы кода для структурных запросов по коду. Срабатывает на: исследуй базу кода, пойми архитектуру, какие функции есть, покажи структуру, кто вызывает эту функцию, что вызывает X, проследить цепочку вызовов, найти вызывающих, покажи зависимости, анализ влияния, мёртвый код, неиспользуемые функции, высокий fan-out, кандидаты на рефакторинг, аудит качества кода, синтаксис запросов к графу, примеры Cypher, типы рёбер, как пользоваться search_graph."
---

# Codebase Memory — инструменты графа знаний

Графовые инструменты возвращают точные структурные результаты примерно за 500 токенов против ~80K у grep.

## Быстрая матрица решений

| Вопрос | Вызов инструмента |
|----------|----------|
| Кто вызывает X? | `trace_path(direction="inbound")` |
| Что вызывает X? | `trace_path(direction="outbound")` |
| Полный контекст вызова | `trace_path(direction="both")` |
| Поиск по имени паттерна | `search_graph(name_pattern="...")` |
| Мёртвый код | `search_graph(max_degree=0, exclude_entry_points=true)` |
| Межсервисные рёбра | `query_graph` с Cypher |
| Влияние локальных изменений | `detect_changes()` |
| Трассировка с классификацией риска | `trace_path(risk_labels=true)` |
| Текстовый поиск | `search_code` или Grep |

## Процесс исследования
1. `list_projects` — проверь, проиндексирован ли проект
2. `get_graph_schema` — пойми типы узлов/рёбер
3. `search_graph(label="Function", name_pattern=".*Pattern.*")` — найди код
4. `get_code_snippet(qualified_name="project.path.FuncName")` — прочитай исходник

## Процесс трассировки
1. `search_graph(name_pattern=".*FuncName.*")` — уточни точное имя
2. `trace_path(function_name="FuncName", direction="both", depth=3)` — проследи
3. `detect_changes()` — отобрази git diff на затронутые символы

## Анализ качества
- Мёртвый код: `search_graph(max_degree=0, exclude_entry_points=true)`
- Высокий fan-out: `search_graph(min_degree=10, relationship="CALLS", direction="outbound")`
- Высокий fan-in: `search_graph(min_degree=10, relationship="CALLS", direction="inbound")`

## 14 MCP-инструментов
`index_repository`, `index_status`, `list_projects`, `delete_project`,
`search_graph`, `search_code`, `trace_path`, `detect_changes`,
`query_graph`, `get_graph_schema`, `get_code_snippet`, `get_architecture`,
`manage_adr`, `ingest_traces`

## Типы рёбер
CALLS, HTTP_CALLS, ASYNC_CALLS, IMPORTS, DEFINES, DEFINES_METHOD,
HANDLES, IMPLEMENTS, OVERRIDE, USAGE, FILE_CHANGES_WITH,
CONTAINS_FILE, CONTAINS_FOLDER, CONTAINS_PACKAGE

## Примеры Cypher (для query_graph)
```
MATCH (a)-[r:HTTP_CALLS]->(b) RETURN a.name, b.name, r.url_path, r.confidence LIMIT 20
MATCH (f:Function) WHERE f.name =~ '.*Handler.*' RETURN f.name, f.file_path
MATCH (a)-[r:CALLS]->(b) WHERE a.name = 'main' RETURN b.name
```

## Подводные камни
1. `search_graph(relationship="HTTP_CALLS")` фильтрует узлы по степени — используй `query_graph` с Cypher, чтобы увидеть реальные рёбра.
2. У `query_graph` потолок в 200 строк — используй `search_graph` с фильтрами степени для подсчёта.
3. `trace_path` требует точных имён — сначала используй `search_graph(name_pattern=...)`.
4. `direction="outbound"` не находит межсервисных вызывающих — используй `direction="both"`.
5. По умолчанию возвращается 10 результатов на страницу — проверяй `has_more` и используй `offset`.
