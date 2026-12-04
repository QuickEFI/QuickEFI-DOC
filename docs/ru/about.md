# О QuickEFI

QuickEFI — бесплатный offline-инструмент настройки загрузчика OpenCore, задача которого — дать обычным пользователям возможность пройти весь путь от определения оборудования до создания EFI.

Проект является форком [RapidEFI](https://github.com/JeoJay127/RapidEFI-Tool), использует его правила конфигурации и рекомендованный процесс OpenCore/Dortania, а функции разделены на три раздела:

- **Информация об оборудовании**: CPU, материнская плата, видеокарта, звуковая карта, сетевая карта, Wi-Fi, Bluetooth, диски, контроллеры USB и мониторы;
- **Создание загрузчика**: мастер настройки, настройка SSDT, настройка USB, настройка EDID, создание загрузчика, управление темами, история;
- **Утилиты**: управление образами, патчи OCLP, обновление ресурсов, монтирование разделов, управление загрузкой, частые вопросы.

## Ссылки на проект

- [Основной репозиторий QuickEFI](https://github.com/QuickEFI/QuickEFI)
- [Последний релиз](https://github.com/QuickEFI/QuickEFI/releases/latest)
- [Сообщить о проблеме](https://github.com/QuickEFI/QuickEFI/issues)
- [Репозиторий документации](https://github.com/QuickEFI/QuickEFI-DOC)

## Upstream и лицензия

Правила конфигурации и история версий QuickEFI взяты из [JeoJay127/RapidEFI-Tool](https://github.com/JeoJay127/RapidEFI-Tool); авторские права на исходный проект принадлежат © 2024 JeoJay.

Проект распространяется по [GNU Affero General Public License версии 3 (AGPL-3.0)](https://github.com/QuickEFI/QuickEFI-DOC/blob/main/LICENSE):

- вы можете свободно использовать, изменять и распространять проект;
- необходимо сохранять исходные уведомления об авторских правах и лицензии;
- изменённые версии должны предоставляться с исходным кодом под той же лицензией.

Если вам нужна только версия upstream, посетите [RapidEFI](https://github.com/JeoJay127/RapidEFI-Tool).

## Связанные проекты

- [OpenCorePkg](https://github.com/acidanthera/OpenCorePkg): спецификация загрузчика и конфигурации
- [Dortania OpenCore Install Guide](https://dortania.github.io/OpenCore-Install-Guide/): руководство по установке и устранению неполадок
- [USBToolBox](https://github.com/USBToolBox/tool): сопоставление портов USB и UTBMap
- [WhateverGreen](https://github.com/acidanthera/WhateverGreen): порты iGPU и внедрение EDID
- [OpenCore-Legacy-Patcher](https://github.com/dortania/OpenCore-Legacy-Patcher): патчи для старых моделей

## Сайт документации

Сайт построен на [VitePress](https://vitepress.dev/), исходный код находится в [QuickEFI-DOC](https://github.com/QuickEFI/QuickEFI-DOC); после отправки изменений в `main` сайт автоматически развёртывается через GitHub Actions.

Если вы нашли ошибку в документации или хотите добавить пример, создайте Issue или Pull Request в репозитории документации.

::: warning Отказ от ответственности
Установка Hackintosh (Хакинтош) сопряжена с риском: возможна потеря данных или невозможность загрузки системы. Сделайте резервную копию данных и примите соответствующий риск. QuickEFI не гарантирует успешный запуск macOS на любой комбинации оборудования.
:::
