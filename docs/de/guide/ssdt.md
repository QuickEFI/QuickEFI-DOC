# SSDT anpassen

SSDTs ergänzen Plattformbesonderheiten, die OpenCore nicht automatisch abdeckt, zum Beispiel CPU-Energieverwaltung, USB-Energieeigenschaften, das Ausblenden von Geräten und das Vortäuschen von Grafikkarten. QuickEFI unterteilt die SSDTs in drei Quellen, die einheitlich in die finale EFI einfließen.

## Drei Tabs

### Basis-SSDT

Automatisch von der Plattform hinzugefügte Patches sowie nach Plattform gruppierte Optionen:

- allgemeine Plattform-Patches (z. B. `SSDT-PLUG`, `SSDT-EC-USBX`, `SSDT-AWAC`);
- Optionen gruppiert nach CPU-Plattform, Chipsatz oder Gerätetyp;
- jeder Eintrag enthält eine Zweckbeschreibung und einen Hinweis zur passenden Plattform.

Nach einem Plattformwechsel wird die Liste für die neue Plattform neu berechnet, wobei weiterhin gültige Häkchen erhalten bleiben.

### SSDT extrahieren

Für die ACPI-Tabellen des lokalen oder des Zielrechners:

1. ACPI-Tabellen vom lokalen Rechner exportieren oder ein vorhandenes ACPI-Verzeichnis auswählen;
2. das Werkzeug listet `SSDT*.aml` / `.dat` auf;
3. der Inhalt kann dekompiliert und geprüft werden, bevor er in die EFI übernommen wird;
4. das Lesen der ACPI-Tabellen wird unter Windows, macOS und Linux unterstützt.

::: warning Originaltabellen nicht direkt laden
Direkt geladene OEM-Tabellen des Herstellers kollidieren leicht mit OpenCore oder anderen Patches. In der Regel sollten nur Tabellen geladen werden, die zur Behebung eines konkreten Problems neu geschrieben oder gekürzt wurden.
:::

### Verfügbare SSDT

Mitgelieferte Tabellen und lokal importierte `.aml` / `.dsl`:

- mitgelieferte Tabellen sind nach Zweck kategorisiert und können direkt hinzugefügt werden;
- das Importieren lokaler Dateien wird unterstützt;
- dekompilierte Ergebnisse dienen der Prüfung oder weiteren Bearbeitung.

## Wo die Dateien liegen

Alle erzeugten, extrahierten und importierten Dateien werden einheitlich im Anwendungsdatenverzeichnis unter `guide_staging/ACPI` abgelegt. Beim Erzeugen der EFI ist dieses Verzeichnis die einzige ACPI-Quelle, daher gilt:

- Einträge, die auf der SSDT-Seite abgewählt wurden, gelangen nicht in die EFI;
- manuell in `guide_staging/ACPI` abgelegte Dateien werden bei der Erstellung mitkopiert;
- eine erneute Erstellung übernimmt keine Dateien der alten Plattform in die neue Konfiguration (maßgeblich sind die aktuellen Häkchen).

## Ablauf der Erstellung

Beim Erzeugen der EFI wird die integrierte ACPI-Engine aufgerufen, die ausgewählten SSDTs zu `.aml` kompiliert und nach `EFI/OC/ACPI` kopiert; gleichzeitig werden die entsprechenden Einträge unter `ACPI/Add` in `config.plist` ergänzt.

Schlägt die Kompilierung fehl, meldet der Ablauf eine Fehlermeldung. Häufige Ursachen sind:

- Syntaxfehler im DSL oder Verweise auf nicht vorhandene Objekte;
- Namens- oder Bereichskonflikte mit anderen SSDTs;
- eine unpassende Plattform (z. B. ein Intel-spezifischer Patch auf einer AMD-Plattform).

## Empfehlungen zur Auswahl

- **Erst wenig, dann mehr**: Nur Tabellen laden, die zum aktuellen Problem gehören; weitere Einträge erst ergänzen, wenn das System startet.
- **Pro Durchgang nur eine Art ändern**: Mehrere unbekannte Patches gleichzeitig erschweren die Fehlersuche.
- **Originaldateien aufbewahren**: Importierte AML-/DSL-Dateien und extrahierte ACPI-Tabellen sollten archiviert werden, um zurückgehen zu können.
- **Hardwareinformationen einbeziehen**: Die Erkennung von Plattform und Geräten beeinflusst die Empfehlungen; schließen Sie zuerst die [Hardware](./hardware.md) ab und passen Sie dann die SSDTs an.

## Nächste Schritte

- [USB anpassen](./usb.md): Port-Mapping bearbeiten.
- [Bootloader erstellen](./generate.md): SSDTs in die finale EFI übernehmen.
