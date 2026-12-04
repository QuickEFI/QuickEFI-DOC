# Über QuickEFI

QuickEFI ist ein kostenloses, offline arbeitendes Werkzeug zur Konfiguration des OpenCore-Bootloaders. Ziel ist es, dass auch normale Anwender den gesamten Ablauf von der Hardwareerkennung bis zur fertigen EFI bewältigen können.

Es ist ein Fork von [RapidEFI](https://github.com/JeoJay127/RapidEFI-Tool), übernimmt dessen Konfigurationsregeln und den empfohlenen Ablauf von OpenCore/Dortania und ordnet die Funktionen in drei Bereiche:

- **Hardwareinformationen**: CPU, Mainboard, Grafikkarte, Soundkarte, Netzwerkkarte, WiFi, Bluetooth, Datenträger, USB-Controller und Displays;
- **Bootloader erstellen**: Einrichtungsassistent, SSDT anpassen, USB anpassen, EDID anpassen, Bootloader erstellen, Designs, Verlauf;
- **Werkzeuge**: Installationsmedien, OCLP-Patches, Ressourcen-Updates, Partitionen einbinden, Starteinträge, FAQ.

## Projektlinks

- [QuickEFI-Hauptrepository](https://github.com/QuickEFI/QuickEFI)
- [Neueste Version](https://github.com/QuickEFI/QuickEFI/releases/latest)
- [Fehler melden](https://github.com/QuickEFI/QuickEFI/issues)
- [Dokumentationsrepository](https://github.com/QuickEFI/QuickEFI-DOC)

## Upstream und Lizenz

Die Konfigurationsregeln und früheren Versionen von QuickEFI stammen aus [JeoJay127/RapidEFI-Tool](https://github.com/JeoJay127/RapidEFI-Tool); das Urheberrecht am Originalprojekt liegt bei © 2024 JeoJay.

Dieses Projekt wird unter der [GNU Affero General Public License, Version 3 (AGPL-3.0)](https://github.com/QuickEFI/QuickEFI-DOC/blob/main/LICENSE) veröffentlicht:

- Sie dürfen die Software frei verwenden, verändern und weitergeben;
- die ursprünglichen Copyright- und Lizenzhinweise müssen erhalten bleiben;
- veränderte Versionen müssen den Quellcode unter derselben Lizenz bereitstellen.

Wenn Sie nur die Upstream-Version nutzen möchten, besuchen Sie [RapidEFI](https://github.com/JeoJay127/RapidEFI-Tool).

## Verwandte Projekte

- [OpenCorePkg](https://github.com/acidanthera/OpenCorePkg): Bootloader und Konfigurationsspezifikation
- [Dortania OpenCore Install Guide](https://dortania.github.io/OpenCore-Install-Guide/): Anleitung zu Installation und Fehlersuche
- [USBToolBox](https://github.com/USBToolBox/tool): USB-Port-Mapping und UTBMap
- [WhateverGreen](https://github.com/acidanthera/WhateverGreen): iGPU-Anschlüsse und EDID-Injektion
- [OpenCore-Legacy-Patcher](https://github.com/dortania/OpenCore-Legacy-Patcher): Patches für ältere Modelle

## Dokumentationsseite

Diese Seite wird mit [VitePress](https://vitepress.dev/) erstellt; der Quellcode liegt in [QuickEFI-DOC](https://github.com/QuickEFI/QuickEFI-DOC) und wird nach einem Push auf `main` automatisch über GitHub Actions bereitgestellt.

Wenn Sie Fehler in der Dokumentation finden oder Beispiele ergänzen möchten, reichen Sie gern ein Issue oder einen Pull Request im Dokumentationsrepository ein.

::: warning Haftungsausschluss
Die Installation eines Hackintosh ist mit Risiken verbunden und kann zu Datenverlust oder einem nicht mehr startfähigen System führen. Sichern Sie Ihre Daten selbst und tragen Sie das entsprechende Risiko. QuickEFI garantiert nicht, dass jede Hardwarekombination macOS erfolgreich startet.
:::
