# Schnellstart

Diese Seite hilft Ihnen, QuickEFI innerhalb von zehn Minuten vorzubereiten, die BIOS-Einstellungen zu prüfen und eine erste EFI zu erzeugen.

## Systemanforderungen

| Plattform | Unterstützung | Beschreibung |
| --- | --- | --- |
| Windows 10/11 x64 | Hauptziel, am vollständigsten geprüft | Unterstützt Hardwarescan, ESP-Einbindung, Image-Schreiben und Verwaltung von UEFI-Starteinträgen |
| macOS | Verfügbar | Einige Windows-spezifische Vorgänge werden je nach Plattform ausgeblendet oder mit Hinweis versehen |
| Linux | Verfügbar | Kein Schreiben von Images in der Anwendung; Partitionseingriffe nicht vollständig geprüft |

Für einen Build aus dem Quellcode wird Flutter 3.41.x benötigt (die CI verwendet fest 3.41.9), siehe [Aus Quellcode bauen](../reference/build.md).

## Download

- [Neueste Version](https://github.com/QuickEFI/QuickEFI/releases/latest)
- Windows: `QuickEFI-Windows-x64.zip`
- macOS: `QuickEFI-macOS-universal.zip`
- Linux: `QuickEFI-Linux-x64.tar.gz`

Unter Windows starten Sie nach dem Entpacken direkt `quickefi.exe`. Falls eine fehlende Laufzeitbibliothek gemeldet wird, legen Sie das Verzeichnis `dll` aus dem Release-Paket (`msvcp140.dll`, `vcruntime140.dll`, `vcruntime140_1.dll`) in dasselbe Verzeichnis wie das Programm oder installieren Sie das Microsoft Visual C++ Redistributable.

## Vor dem ersten Start

### 1. BIOS prüfen

Bestätigen Sie zunächst die folgenden Einstellungen; die Bezeichnungen können je nach Mainboard leicht abweichen:

- **Secure Boot**: Deaktiviert
- **CSM / Compatibility Support Module**: Deaktiviert (bei einigen älteren Plattformen oder bestimmten Grafikkarten muss es aktiviert sein, siehe unten)
- **Startmodus**: Nur UEFI
- **SATA-Modus**: AHCI
- **Above 4G Decoding**: Aktiviert
- **Fast Boot**: Deaktiviert

Ältere Plattformen (4. Generation und älter) oder einige Grafikkarten der RX-400/500-Serie benötigen möglicherweise CSM; andernfalls kann es zu Bildfehlern oder einem Startfehler kommen. Die Seite „Hardwareinformationen“ gibt Hinweise zur aktuellen Plattform und Grafikkarte; ziehen Sie auch den [Einrichtungsassistenten](./wizard.md) hinzu.

### 2. Installationsmedium vorbereiten

Laden Sie unter „Installationsmedien“ ein macOS-Image herunter und schreiben Sie es auf einen USB-Stick, oder verwenden Sie ein vorhandenes Installationsmedium. Beim Schreiben eines Images wird der gesamte Datenträger gelöscht; prüfen Sie daher zuerst das Zielgerät. Details unter [Installationsmedien](./images.md).

### 3. Wiederherstellbare EFI vorbereiten

Wenn auf diesem Rechner bereits eine funktionierende EFI vorhanden ist, sichern Sie sie zuerst auf einen USB-Stick oder eine andere Partition. Beim Schreiben in die ESP kann QuickEFI „Sichern und überschreiben“ wählen, eine zusätzliche externe Sicherung ist jedoch sicherer.

## Ausführung und Berechtigungen

- Die Hardwareerkennung benötigt keine Administratorrechte.
- Folgende Vorgänge müssen mit Administratorrechten ausgeführt werden: ESP auflisten/einbinden, auf Datenträger schreiben, lokale ACPI-Tabellen lesen.
- Ohne erhöhte Rechte weisen die betroffenen Schaltflächen darauf hin; sie schlagen nicht stillschweigend fehl.

## Erste EFI erstellen

1. Öffnen Sie **Hardwareinformationen** und prüfen Sie die erkannten Komponenten wie CPU, Mainboard, Grafikkarte und Netzwerkkarte. Wenn Sie eine EFI für diesen Rechner erstellen, klicken Sie zuerst auf „Hardwareinformationen aktualisieren“.
2. Wechseln Sie in den **Einrichtungsassistenten** und wählen Sie nacheinander CPU-Plattform, Plattformtyp, Plattform-Codename, macOS-Version und SMBIOS-Modell.
3. Passen Sie bei Bedarf iGPU/dGPU, Soundkarte, Netzwerkkarte, WiFi/OCLP, Boot-Argumente und UEFI-Treiber an.
4. Wechseln Sie zu **SSDT anpassen** und bestätigen Sie die Basis-Patches; extrahieren oder ergänzen Sie bei Bedarf zusätzliche SSDTs.
5. Wenn Sie USB anpassen möchten, wechseln Sie zu **USB anpassen** und wählen Sie nach dem Scan die tatsächlich genutzten Anschlüsse aus.
6. Wechseln Sie zu **Bootloader erstellen**, prüfen Sie die Zusammenfassung und **geben Sie zuerst in einen Ordner aus**.
7. Testen Sie den Start mit einem Reserve-USB-Stick; erst wenn der Installer oder das System erreichbar ist, sollten Sie das Schreiben in die ESP erwägen.

::: warning Erst prüfen, dann schreiben
Überschreiben Sie bei der ersten Erstellung nicht direkt die ESP des Rechners. Geben Sie die EFI in einen Ordner aus, prüfen Sie sie mit einem Reserve-USB-Stick oder einer weiteren Festplatte und schreiben Sie erst dann.
:::

## Nächste Schritte

- Die Aufgabe jedes Schritts verstehen: [Kompletter Ablauf](./workflow.md)
- Hardware und Kompatibilität prüfen: [Hardware](./hardware.md)
- Bei Problemen: [FAQ](./faq.md)
- Aus dem Quellcode starten: [Aus Quellcode bauen](../reference/build.md)
