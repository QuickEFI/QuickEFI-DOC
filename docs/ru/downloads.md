---
title: Скачать QuickEFI
description: Загрузите QuickEFI для Windows, macOS и Linux — системные требования и порядок установки.
---

# Скачать QuickEFI

QuickEFI — бесплатный офлайн-инструмент настройки загрузчика OpenCore. Настольные пакеты собираются из исходного кода в GitHub Actions и не содержат установочных образов macOS.

## Стабильная версия

Официальные сборки публикуются в GitHub Releases. Выберите архив для своей платформы:

| Платформа | Архитектура | Файл | Загрузка |
| --- | --- | --- | --- |
| Windows | x64 | `QuickEFI-Windows-x64.zip` | [Скачать](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-Windows-x64.zip) |
| macOS | Universal (Intel / Apple Silicon) | `QuickEFI-macOS-universal.zip` | [Скачать](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-macOS-universal.zip) |
| Linux | x64 | `QuickEFI-Linux-x64.tar.gz` | [Скачать](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-Linux-x64.tar.gz) |

> Прямые ссылки ведут на последнюю стабильную версию. Если возвращается 404, выберите сборку вручную на [Releases](https://github.com/QuickEFI/QuickEFI/releases).

## Бета-сборки

Каждый push в ветку main пересобирает релиз `beta`. Он содержит последние изменения и может быть нестабильным; перед сообщением о проблеме вернитесь на стабильную сборку.

[Скачать бета-сборку](https://github.com/QuickEFI/QuickEFI/releases/tag/beta)

## Системные требования

- **Windows**: Windows 10 1809 или новее, либо Windows 11, x64.
- **macOS**: macOS 10.15 Catalina или новее, Intel и Apple Silicon.
- **Linux**: рабочий стол x64 с GTK 3 (в большинстве дистрибутивов установлен по умолчанию).
- Для создания папок EFI, загрузки образов и записи USB-накопителей требуется дополнительное место на диске.

::: info Особенности платформ
Windows проверен наиболее полно. В macOS и Linux можно настраивать конфигурацию и создавать EFI, но операции с разделами и сканирование USB-портов не проверены полностью на реальном оборудовании. Для работы с ESP, записи USB и локального сканирования портов используйте Windows.
:::

## Установка

### Windows

1. Распакуйте `QuickEFI-Windows-x64.zip`.
2. Запустите `quickefi.exe`. Если при первом запуске появится предупреждение SmartScreen, выберите «Подробнее → Выполнить в любом случае».

### macOS

1. Распакуйте `QuickEFI-macOS-universal.zip` и перетащите `QuickEFI.app` в папку «Программы».
2. Если Gatekeeper блокирует первый запуск, щёлкните приложение правой кнопкой и выберите «Открыть» либо разрешите его в «Системные настройки → Конфиденциальность и безопасность».

### Linux

```bash
mkdir QuickEFI
tar -xzf QuickEFI-Linux-x64.tar.gz -C QuickEFI
cd QuickEFI
./quickefi
```

## После загрузки

- Имена файлов должны совпадать с таблицей; в архиве не должно быть лишних исполняемых файлов.
- На странице релиза указаны коммит и номер сборки — сравните их с версией в разделе «О приложении».
- Если архив получен со стороннего зеркала, ориентируйтесь на артефакт GitHub Releases.

## Нужен образ установки macOS?

QuickEFI создаёт только папки EFI и не содержит установщиков macOS. Прямые ссылки, руководства по записи и конвертация DMG/ISO/CDR — в разделе [Образы](https://efires.opkg.cn/downloads).

Чтобы собрать или проверить код самостоятельно, см. [Сборка из исходников](/ru/reference/build).
