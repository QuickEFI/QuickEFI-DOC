# Kompletter Ablauf

QuickEFI teilt die Erstellung der EFI in sieben Schritte. Mit Ausnahme von EDID und Designs wirken sich alle Schritte direkt auf das Endergebnis aus. Diese Seite beschreibt für jeden Schritt Eingaben, Ausgaben und Abhängigkeiten.

## Ablauf im Überblick

| Schritt | Erforderlich | Wichtigste Ausgabe |
| --- | --- | --- |
| [Hardware](./hardware.md) | Empfohlen | Plattformerkennung, Kompatibilitätshinweise, Hardwarebericht und ACPI-Tabellen |
| [Einrichtungsassistent](./wizard.md) | Ja | Konfigurationsmodell mit Plattform, Modell, Kexten und Boot-Argumenten |
| [SSDT anpassen](./ssdt.md) | Ja | AML-Dateien unter `guide_staging/ACPI` |
| [USB anpassen](./usb.md) | Bei Bedarf | `UTBMap.kext` und USBToolBox-/UTBMap-Konfiguration |
| [EDID anpassen](./edid.md) | Optional | `AAPL0x,override-no-connect` in `DeviceProperties` |
| [Designs](./theme.md) | Optional | `PickerVariant` und `EFI/OC/Resources` |
| [Bootloader erstellen](./generate.md) | Ja | Vollständige EFI im Ordner oder in die ESP geschriebene EFI |

## 1. Hardware

Öffnen Sie die Seite „Hardwareinformationen“ und aktualisieren Sie zuerst die Hardware des Rechners. Prüfen Sie, ob CPU-Plattform, Mainboard-Chipsatz, Grafikkarte, Netzwerkkarte, WiFi, Bluetooth, Datenträger und Displays korrekt erkannt wurden.

- Kompatibilitätshinweise unterstützen die Einschätzung: Grün bedeutet in der Regel nutzbar, Gelb bedeutet zusätzliche Patches oder eingeschränkte Funktionen, Rot bedeutet inkompatibel oder Hardwarewechsel erforderlich.
- Wenn Sie eine EFI für einen anderen Computer erstellen, importieren Sie den Hardwarebericht und das ACPI-Tabellenverzeichnis des Zielrechners.
- Nach der Prüfung können Sie mit einem Klick eine empfohlene Konfiguration erzeugen und zum Einrichtungsassistenten springen.

## 2. Einrichtungsassistent

Der Einrichtungsassistent bestimmt den Großteil der Konfiguration:

- CPU-Plattform, Plattformtyp (Desktop/Notebook/Mini-PC/Server), Plattform-Codename;
- Zielversion von macOS und SMBIOS-Modell;
- iGPU, dGPU, Sound-Layout, Netzwerkkarte, WiFi/OCLP, Bluetooth;
- Boot-Argumente, UEFI-Treiber und Booter Quirks.

Der einfache Modus ordnet die Optionen nach den empfohlenen Werten der Plattform; im erweiterten Modus lassen sich alle Felder bearbeiten. Ändern sich Plattform oder macOS-Version, werden die Basis-SSDTs automatisch neu berechnet.

## 3. SSDT anpassen

Drei Tabs behandeln SSDTs aus unterschiedlichen Quellen:

1. **Basis-SSDT**: automatisch von der Plattform hinzugefügte Patches und nach Plattform gruppierte Optionen.
2. **SSDT extrahieren**: ACPI-Tabellen vom lokalen Rechner exportieren oder ein vorhandenes ACPI-Verzeichnis auswählen.
3. **Verfügbare SSDT**: mitgelieferte Tabellen und lokal importierte `.aml` / `.dsl`.

Hinzugefügte Dateien werden einheitlich im Anwendungsdatenverzeichnis unter `guide_staging/ACPI` abgelegt und beim Erzeugen der EFI als einziges ACPI-Quellverzeichnis verwendet.

## 4. USB anpassen

Scannen Sie auf der Seite Controller und Anschlüsse, wählen Sie die tatsächlich genutzten Schnittstellen aus und legen Sie den Typ fest (USB2 / USB3 / Type-C / Intern). Nach dem Erzeugen von `UTBMap.kext` werden USBToolBox und UTBMap gemeinsam aktiviert.

Das Scannen der lokalen Anschlüsse ist derzeit nur unter Windows verfügbar; unter macOS/Linux können Anschlüsse manuell hinzugefügt werden.

## 5. EDID anpassen (optional)

Für die drei Anschlüsse der Intel-iGPU (`AAPL00` / `AAPL01` / `AAPL02`) wird die Display-EDID injiziert, um schwarze Bildschirme über HDMI/DP, falsche Auflösungen und ähnliche Probleme zu beheben.

- EDID des lokalen Displays auslesen oder `.bin` importieren bzw. Hexadezimalwerte einfügen;
- jedem Anschluss ein Display zuweisen oder automatisch nach Verbindungstyp verteilen;
- die Werte werden in `DeviceProperties` geschrieben und beim Erzeugen der EFI automatisch wirksam.

Plattformen ohne iGPU deaktivieren die Injektion.

## 6. Designs (optional)

Wählen Sie ein heruntergeladenes Design oder installieren Sie eines aus dem Design-Markt; beim Anwenden wird `PickerVariant` geschrieben. Beim Export der EFI werden die `Resources` des Designs über `EFI/OC/Resources` gelegt. Mit GoldenGate als Vorlage können Sie auch ein eigenes Design erstellen.

## 7. Bootloader erstellen

Prüfen Sie abschließend die Zusammenfassung und wählen Sie das Ausgabeziel:

- **Ordner**: erzeugt einen vollständigen EFI-Ordner, ideal zum vorherigen Prüfen.
- **ESP-Partition**: wird nach dem Einbinden direkt beschrieben und überschreibt nur `EFI/BOOT` und `EFI/OC`.

Bei einer vorhandenen EFI wählen Sie „Sichern und überschreiben“ oder „Direkt zusammenführen und überschreiben“. Nach dem Schreiben wird `EFI/OC/config.plist` geprüft.

## Kopplungsregeln

Diese Regeln erklären, warum der Ablauf der Reihe nach durchlaufen werden sollte:

- Ändern sich Plattform, Plattform-Codename oder macOS-Version, werden die Basis-SSDTs automatisch neu berechnet; weiterhin nutzbare Häkchen bleiben erhalten und neue Standardeinträge der Plattform werden ergänzt.
- SSDTs, die erzeugt, extrahiert oder importiert wurden, landen einheitlich in `guide_staging/ACPI` und werden beim Erzeugen der EFI mitkopiert.
- Nach dem Auswählen von USB-Anschlüssen wird `UTBMap.kext` erzeugt und in die Konfiguration eingetragen; USBToolBox und UTBMap werden automatisch aktiviert.
- EDID wird als `AAPL0x,override-no-connect` in `DeviceProperties` geschrieben und entspricht den beim Konfigurieren der EFI gewählten Anschlüssen.
- Ein Design schreibt `PickerVariant` in `config.plist` und legt beim Export `Resources` darüber.
- „EFI erstellen“ im Assistenten und die Seite „Bootloader erstellen“ nutzen denselben Ausgang, damit nicht zwei Abläufe zu unterschiedlichen Ergebnissen führen.

## Nach der Erstellung

1. Starten Sie mit einem Reserve-USB-Stick und prüfen Sie, ob das OpenCore-Menü und der Installer erreichbar sind.
2. Kopieren Sie die EFI nach der Installation auf die ESP der Systemplatte; bei einem Dual-Boot-System mit Windows und macOS achten Sie darauf, das Verzeichnis `Microsoft` nicht zu überschreiben.
3. Bewahren Sie eine startfähige EFI-Sicherung auf; sichern Sie die aktuelle EFI, bevor Sie OpenCore oder Kexte aktualisieren.
4. Wenn Anpassungen nötig sind, können Sie die Konfiguration im [Verlauf](./generate.md#verlauf) erneut laden, statt von vorn zu beginnen.
