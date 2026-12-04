# Hinweise

QuickEFI arbeitet direkt mit Partitionen, Datenträgern und EFI. Machen Sie sich vor der Nutzung mit den folgenden Einschränkungen und Risiken vertraut.

## Berechtigungen

Folgende Vorgänge erfordern Administratorrechte:

- ESP-Partitionen auflisten und einbinden;
- in die ESP oder auf Datenträger schreiben;
- lokale ACPI-Tabellen lesen.

Ohne erhöhte Rechte weisen die Schaltflächen darauf hin; sie schlagen nicht stillschweigend fehl. Wenn Sie eine EFI für einen anderen Computer erstellen, benötigen das Exportieren des Hardwareberichts und der ACPI-Tabellen ebenfalls die entsprechenden Rechte.

## Risiken beim Schreiben

- **Das Schreiben auf einen USB-Stick löscht den gesamten Datenträger**, einschließlich aller Partitionen;
- **Das Schreiben in die ESP überschreibt nur `EFI/BOOT` und `EFI/OC`**, Verzeichnisse anderer Hersteller wie Microsoft bleiben erhalten;
- Prüfen Sie vor dem Schreiben das Zielgerät und bewahren Sie eine startfähige EFI-Sicherung sowie ein Wiederherstellungsmedium auf;
- Bei der ersten Erstellung empfiehlt es sich, in einen Ordner auszugeben und erst nach einer Prüfung mit einem Reserve-USB-Stick zu schreiben.

## Unterschiede je Plattform

| Funktion | Windows | macOS | Linux |
| --- | --- | --- | --- |
| Hardwareerkennung | Vollständig | Teilweise | Teilweise |
| Scan lokaler USB-Anschlüsse | Unterstützt | Manuell hinzufügen | Manuell hinzufügen |
| ESP einbinden/schreiben | Unterstützt | Unterstützt | Unterstützt (nicht vollständig geprüft) |
| Image schreiben | Unterstützt | Unterstützt | Nicht verfügbar |
| Verwaltung von UEFI-Starteinträgen | `bcdedit` | Nicht verfügbar | Nicht verfügbar |

Die Desktop-Variante ist unter Windows am vollständigsten geprüft; Builds, Symbole und Partitionseingriffe unter macOS/Linux sind noch nicht vollständig auf echter Hardware getestet.

## Externe Werkzeuge

- **DMG**: Unter Windows wird `dmg2img.exe` benötigt, im Programmverzeichnis oder im PATH; unter macOS wird das Systemwerkzeug `hdiutil` verwendet.
- **RDR**: Erfordert ein lokal installiertes R-Drive Image, der Kommandozeileneinstieg ist `r-driveimagecl.exe`; der Parameter für die Quellpartition ist standardmäßig `1:1`.
- **OCLP**: Der Patch muss in macOS mit OCLP ausgeführt werden; QuickEFI bereitet nur die Konfiguration und die Ressourcen vor.
- **Netzwerk**: Designs, Images und der OCLP-Index werden über HTTPS bezogen; eigene Quellen müssen erreichbar sein und ein korrektes JSON-Format liefern.

## Keine Erfolgsgarantie

Ein Hackintosh wird stark von Hardwareversion, BIOS, Firmware, macOS-Version und Treiberkombination beeinflusst. QuickEFI erzeugt einen prüfbaren, rückholbaren Ausgangspunkt für die Konfiguration:

- Kompatibilitätshinweise sind keine Startgarantie;
- auch eine automatische Konfiguration muss Punkt für Punkt geprüft werden;
- bei Problemen zuerst über den Verlauf und EFI-Sicherungen zurückgehen;
- halten Sie einen startfähigen USB-Stick bereit, damit bei einem Startfehler ein Wiederherstellungsweg bleibt.

## Lizenz und Upstream

QuickEFI ist ein Fork von [JeoJay127/RapidEFI-Tool](https://github.com/JeoJay127/RapidEFI-Tool); das Urheberrecht am Originalprojekt liegt bei © 2024 JeoJay. Dieses Projekt wird unter [AGPL-3.0](https://github.com/QuickEFI/QuickEFI-DOC/blob/main/LICENSE) veröffentlicht; die ursprünglichen Copyright- und Lizenzhinweise müssen erhalten bleiben.
