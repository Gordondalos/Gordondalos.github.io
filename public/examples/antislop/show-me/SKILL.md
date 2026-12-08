---
name: show-me
description: Показывает тему через схемы и структуру кода. По запросу на овервью или обзор обязательно создаёт простой Markdown-файл и даёт ссылку на него; HTML только по явному запросу.
---

Помоги пользователю визуально понять текущую тему разговора. Опусти вступление и держи прозу краткой. Выбери самый маленький вид, который ясно показывает ключевую мысль.

## Обязательный файл обзора

Если пользователь просит «овервью», «overview» или визуальный обзор темы, создай отдельный
файл с обзором, даже если схема помещается в ответе. По умолчанию используй простой Markdown
на русском: максимум четыре абзаца, без дополнительных списков, таблиц или схем, обходящих
этот лимит. Заголовок необязателен; ссылки включай в соответствующие абзацы.
HTML создавай только по явному запросу пользователя. Для спецификации сохраняй `overview.md` рядом с `spec.md`,
для другой темы — рядом с относящимися к ней материалами. Укажи статус: текущее поведение,
проектируемое изменение или реализованный результат. Не представляй проект как готовый код.

Проверь содержимое, относительные ссылки и читаемость Markdown. Для явно запрошенного HTML
дополнительно проверь узкий и широкий экран разрешённым средством.
Не запускай запрещённые проектом браузерные инструменты. В итоговом
ответе обязательно дай кликабельную ссылку на созданный файл; схема в чате его не заменяет.
Обычный точечный вопрос о вызове, алгоритме или структуре может оставаться inline.

- Показывай логику или алгоритм в виде псевдокода:

```text
on(save)
  if content is unchanged
    return cached result
  write new content
  return fresh result
```

- Показывай поток управления во время выполнения в виде дерева вызовов:

```text
submitForm
  createSession
    persistPrompt
    launchAgent
  navigateToSession
```

- Показывай структуру UI в виде дерева компонентов, включая важные состояния и границы модулей:

```tsx
<SessionPage> (apps/example/src/routes/session.tsx)
  useSessionEvents()
  <SessionToolbar>
    <RunSkillButton> (packages/ui)
```

- Показывай ответственность файлов или широкий рефакторинг в виде плоского дерева файлов:

```text
src/
├── commands/       # разбирает действия пользователя
├── sessions/       # владеет состоянием сессии
└── transport/      # отправляет API-запросы
```

- Показывай взаимодействие компонентов, поток управления или поток данных с помощью Mermaid:

```mermaid
sequenceDiagram
    participant User
    participant UI
    participant Daemon
    User->>UI: choose command
    UI->>Daemon: send expanded prompt
    Daemon-->>UI: stream result
```

- Используй `diff`, когда суть в том, что меняется, а окружающая форма уже существует. Подстраивай форму diff под тему.

Для изменения компонента:

```diff
 <SessionPage>
   useSessionEvents()
   <SessionToolbar>
+    <RunSkillButton />
   <SessionTimeline>
+    <SkillResultCard />
```

Для изменения раскладки файлов:

```diff
 src/
 ├── commands/
+│   └── show-me.ts       # раскрывает slash-команду
 ├── sessions/
-└── transport.ts
+└── transport/
+    ├── client.ts
+    └── stream.ts
```

Для изменения дерева вызовов или стека вызовов:

```diff
 submitForm
   createSession
     persistPrompt
+    expandSkillMention
     launchAgent
-  navigateToSession
+  navigateToSession
+    subscribeToEvents
```

Для изменения состояния или потока управления:

```diff
 on(save)
-  write content
+  if content is unchanged
+    return cached result
+  write new content
+  invalidate cache
```

- Показывай весь блок, когда большая его часть новая, когда пропущенный контекст скрыл бы владение или порядок, или когда пользователю нужна копируемая целевая форма:

```ts
function expandSkill(command: string): string {
  const skillName = command.slice(1)
  return `use the ${skillName} skill`
}
```

- Только когда пользователь явно просит HTML, напиши один сфокусированный HTML-файл для визуального UI, раскладки, сравнения состояний или концепции, слишком плотной для Mermaid. Соответствуй цветам, типографике, отступам и компонентам продукта; используй реальные подписи и данные; обеспечь поддержку широких и узких экранов. Затем открой его для пользователя:

```
Bash(open path/to/show-me-{description}.html)
```

### Руководство

Размещай каждую визуализацию рядом с коротким текстом, который она поддерживает. Оставляй только вызовы, файлы, props, состояния и границы, необходимые для ответа на текущий вопрос пользователя или для вариантов решения текущего обсуждаемого вопроса.

Можно использовать один из них, можно несколько, вряд ли ты используешь все. Полагайся на своё суждение и не перегружай пользователя.

<!--
Based on HumanLayer show-me: https://github.com/humanlayer/skills

MIT License

Copyright (c) 2026 HumanLayer

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
-->
