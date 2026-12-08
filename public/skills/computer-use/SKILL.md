---
name: computer-use
description: >-
  Управляй GUI видимого локального окна приложения через `orca computer`: дерево
  доступности, клики, ввод текста, меню, диалоги и скриншоты в нативных приложениях и
  окнах внешних браузеров (Chrome, Edge, Safari) или webview. Предпочитай программный путь
  (shell, файловая система, git, HTTP, существующие CLI) всякий раз, когда он может
  выполнить задачу. Используй только когда видимому окну нужен GUI-контроль, недоступный
  им. Не используй для встроенного браузера Orca (`orca-cli`).
---

# Computer Use

Эта заглушка обнаружения загружает руководство, соответствующее версии, из исполняемого
файла Orca, используемого для этой сессии.

## Определи CLI для этой сессии

Выбери исполняемый файл один раз и переиспользуй его для каждой последующей команды:

- Если переменная окружения `ORCA_CLI_COMMAND` задана, используй её значение. Orca
  экспортирует её для управляемых сессий WSL.
- Иначе в dev-чекауте, чья сессия раскрывает `ORCA_DEV_REPO_ROOT`, используй `orca-dev`.
- Иначе на Linux вне терминала, управляемого Orca, используй `orca-ide`. Никогда не
  запускай там голый `orca` — вне терминалов Orca он обычно резолвится в экранную
  программу чтения GNOME Orca (`/usr/bin/orca`) и запускает речь на машине пользователя.
- Иначе используй `orca`.

Ниже `ORCA` — заполнитель для определённого тобой исполняемого файла. Подставь его перед
запуском чего-либо; не создавай shell-переменную и не запускай `ORCA` буквально. Это
работает одинаково в POSIX-shell, PowerShell и cmd.exe.

Если выбранный исполняемый файл не может запуститься, сообщи точную ошибку и остановись.
Не переходи на другой исполняемый файл — он может молча адресовать другую сборку Orca.

## Загрузи руководство, соответствующее версии, перед запуском команд Orca

```text
ORCA skills get computer-use
```

Предпочитай `--json`. Используй `--help` выбранного исполняемого файла для команд или
флагов, которые руководство не покрывает. Если команда сообщает, что Orca не запущен,
запусти его через `ORCA open --json` и повтори попытку. Если она завершается ошибкой
`runtime_access_denied`, твоя песочница заблокировала соединение: перезапусти её с
расширенными правами и не запускай `ORCA open` и не перезапускай Orca. Если `skills get`
неизвестно, объясни, что обновление Orca восстанавливает руководство; используй `--help`
для read-only обнаружения и не угадывай неподдерживаемые команды.


## Лицензия

MIT License

Copyright (c) 2026 Lovecast Inc.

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
