# Einrichtungsassistent

Der Einrichtungsassistent ist der Haupteinstieg für die Erstellung der EFI. Er fasst Plattform, Modell, Kexte und Boot-Argumente in einem Konfigurationsmodell zusammen; die anschließenden Bereiche SSDT, USB, EDID und Designs fließen in denselben Ausgang ein.

## Einfacher Modus und erweiterter Modus

| Modus | Für wen | Merkmale |
| --- | --- | --- |
| Einfach | Erste Nutzung, gängige Hardware | Optionen nach den empfohlenen Werten der Plattform, nur häufig verwendete Felder |
| Erweitert | Wenn Feinsteuerung nötig ist | Alle Felder bearbeitbar, einschließlich Boot-Argumente, UEFI-Treiber, Booter Quirks usw. |

Beide Modi schreiben dieselbe Konfiguration. Beim Umschalten gehen bereits gemachte Eingaben nicht verloren.

## Grundlegende Auswahl

1. **CPU-Plattform**: Intel oder AMD; bei älteren Intel-Plattformen muss zusätzlich der richtige Plattform-Codename gewählt werden.
2. **Plattformtyp**: Desktop, Notebook, Mini-PC oder Server.
3. **Plattform-Codename**: zum Beispiel Ivy Bridge, Haswell, Skylake, Alder Lake usw.
4. **Zielversion von macOS**: bestimmt den verfügbaren Modellbereich und einige Kexte.
5. **SMBIOS-Modell**: Das Werkzeug filtert kompatible Modelle nach macOS-Version; beim Wechsel des Modells kann sich auch die Systemversion ändern.

::: tip Zusammenspiel von Plattform und SSDT
Nach einer Änderung von CPU-Plattform, Plattform-Codename oder macOS-Version werden die Basis-SSDTs automatisch neu berechnet: weiterhin gültige Häkchen bleiben erhalten und die neuen Standardeinträge der Plattform werden ergänzt. Bereits manuell hinzugefügte extrahierte Tabellen und lokale AML-Dateien werden nicht gelöscht.
:::

## Grafikkarte

- **iGPU**: Modell der iGPU und Framebuffer-Schema wählen; bei einigen Plattformen ist zusätzlich eine EDID-Injektion zur Reparatur der Anschlüsse nötig.
- **dGPU**: passend zu Marke und Modell der Grafikkarte die benötigten Boot-Argumente oder optionalen Kexte wählen.
- **Inkompatible Geräte**: Es kann eine SSDT zum Ausblenden von Geräten erzeugt werden, damit inkompatible PCI-Geräte den Start nicht beeinträchtigen.

Plattformen ohne iGPU deaktivieren die iGPU-Optionen und die EDID-Injektion.

## Soundkarte und Netzwerk

- **Soundkarte**: Layout-ID (layout-id) wählen, standardmäßig mit dem AppleALC-Treiber; je nach Anschlusslayout des Mainboards müssen verschiedene IDs ausprobiert werden.
- **Kabelgebundene Netzwerkkarte**: Treiber nach Chipsatz wählen.
- **WiFi / Bluetooth**: Intel, Broadcom, Atheros und Qualcomm werden unterschiedlich unterstützt; wenn Patches nötig sind, werden OCLP, SIP, AMFI, Boot-Argumente und Kernel-Blocks verknüpft.
- **USB-WiFi**: den passenden Drittanbieter-Treiber wählen.

::: warning WiFi und OCLP
Einige Intel-/Broadcom-Karten benötigen unter neueren Systemen einen Patch über den OpenCore Legacy Patcher. Der Assistent weist auf die Abhängigkeiten hin, der Patch selbst muss jedoch in macOS mit OCLP ausgeführt werden.
:::

## Boot-Argumente und UEFI-Treiber

- **Boot-Argumente**: nach Zweck gruppiert (Debugging, Grafik, Netzwerk, Energieverwaltung usw.), jeweils mit Beschreibung.
- **UEFI-Treiber**: OpenRuntime, OpenCanopy, Audio, Dateisysteme usw.; die Design-Funktion benötigt eine passende OpenCanopy-Konfiguration.
- **Booter Quirks**: bietet gängige Lösungen bei einem Hängenbleiben bei EB und lässt sich auch manuell Punkt für Punkt anpassen.
- **Kernel-Konfiguration**: enthält Korrekturen wie das Deaktivieren der Energieverwaltung.

## Prüfung vor der Erstellung

Unten im Assistenten können Sie direkt „EFI erstellen“ oder auf „Weiter: SSDT anpassen“ klicken. Unabhängig vom Einstieg wird immer derselbe Ausgabeprozess durchlaufen.

Vor der Erstellung sollten Sie prüfen:

- [ ] Stimmen Plattform-Codename und SMBIOS-Modell mit dem Ziel-macOS überein?
- [ ] Passt das iGPU-/dGPU-Schema zur tatsächlichen Hardware?
- [ ] Entspricht die Sound-Layout-ID den Anschlüssen des Mainboards?
- [ ] Benötigen WiFi/Bluetooth einen OCLP-Patch?
- [ ] Sind nur die benötigten Boot-Argumente aktiv?
- [ ] Wurden USB und EDID bereits behandelt?

## Nächste Schritte

- [SSDT anpassen](./ssdt.md): Plattform-Patches und zusätzliche ACPI-Tabellen bestätigen.
- [Bootloader erstellen](./generate.md): Zusammenfassung prüfen und EFI ausgeben.
