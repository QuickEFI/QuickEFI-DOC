# Сборка из исходного кода

QuickEFI написан на Flutter, основная цель — десктоп. В CI зафиксирован Flutter **3.41.9** (stable), для локальной разработки рекомендуется та же версия.

## Требования к окружению

| Компонент | Требование |
| --- | --- |
| Flutter | 3.41.x (в CI используется 3.41.9) |
| Dart SDK | Поставляется с Flutter, `pubspec.yaml` требует `>=3.2.3 <4.0.0` |
| Windows | Visual Studio 2022 с компонентом «Разработка классических приложений на C++» |
| macOS | Xcode и CocoaPods |
| Linux | Зависимости сборки GTK/Clang для соответствующего дистрибутива |

## Клонирование и запуск

```bash
git clone https://github.com/QuickEFI/QuickEFI.git
cd QuickEFI
flutter pub get

# запуск
flutter run -d windows   # или macos / linux
```

## Release-сборка

```bash
flutter build windows --release
flutter build macos --release
flutter build linux --release
```

Расположение артефактов:

- Windows: `build/windows/x64/runner/Release/`
- macOS: `build/macos/Build/Products/Release/`
- Linux: `build/linux/x64/release/bundle/`

## Windows без набора инструментов Visual Studio

Если рабочий компонент Visual Studio «Разработка классических приложений на C++» не установлен, можно использовать скрипт из репозитория (NMake + переносимый CMake):

```powershell
powershell -ExecutionPolicy Bypass -File tool\run_windows_debug.ps1 -BuildOnly
```

После `flutter clean` нужно один раз выполнить `flutter build windows --debug`, чтобы создать `windows/flutter/ephemeral/generated_config.cmake`, и только затем собирать с помощью скрипта.

## Проверка

```bash
flutter analyze
flutter test
```

Перед коммитом как минимум должны проходить analyze и соответствующие тесты; при изменениях, затрагивающих десктопную версию для Windows, дополнительно нужен Debug-сборка с фактическим запуском и проверкой.

## Структура каталогов

```text
lib/
├─ application/        оболочка приложения, реестр навигации, общее состояние создания загрузчика
│  ├─ nav_registry.dart
│  └─ guide/guide_session.dart
├─ pages/
│  ├─ guide/           мастер настройки, SSDT, USB, EDID, создание загрузчика, темы
│  ├─ tools/           управление образами, монтирование разделов, управление загрузкой
│  ├─ manual/          параметры конфигурации EFI и расширенный редактор
│  ├─ hardware/        информация об оборудовании и интерфейс совместимости
│  └─ shared/          единые компоненты UI
├─ utils/
│  ├─ config/          модель конфигурации, движок правил, конвейер экспорта
│  ├─ hardware/        сбор данных об оборудовании, создание и редактирование SSDT
│  ├─ image/           индекс образов, загрузка, перечисление и запись USB
│  ├─ storage/         перечисление и монтирование ESP, развёртывание EFI
│  ├─ theme/           установка и создание тем OpenCore
│  └─ update/          OpenCore/Kext/OCLP и ресурсы среды выполнения
assets/
├─ acpi/               встроенные готовые SSDT
├─ kexts/              архивы Kext
├─ OpenCore/           базовые файлы загрузчика
├─ branding/           логотип бренда (SVG/PNG)
└─ data/               шаблоны платформ, данные совместимости, FAQ
tool/
├─ run_windows_debug.ps1
└─ generate_branding.py
```

## Сайт документации

Этот сайт документации использует VitePress и хранится отдельно в [QuickEFI/QuickEFI-DOC](https://github.com/QuickEFI/QuickEFI-DOC):

```bash
git clone https://github.com/QuickEFI/QuickEFI-DOC.git
cd QuickEFI-DOC
npm install
npm run docs:dev      # локальный предпросмотр
npm run docs:build    # сборка статического сайта
```

После отправки в `main` сайт собирается и развёртывается на GitHub Pages через GitHub Actions.
