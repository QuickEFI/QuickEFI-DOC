# Anleitung im Überblick

QuickEFI ist ein OpenCore-Konfigurationswerkzeug für normale Anwender: Es beginnt mit der Hardwareerkennung, führt im Assistenten durch die Auswahl von Plattform und Kexten, ermöglicht die Anpassung von SSDT, USB und EDID und gibt die EFI schließlich in einen Ordner aus oder schreibt sie direkt in die ESP-Partition.

Es ist ein Fork von [RapidEFI](https://github.com/JeoJay127/RapidEFI-Tool), übernimmt dessen Konfigurationsregeln und den empfohlenen Ablauf von OpenCore/Dortania und ordnet die ursprünglich gleichrangigen Funktionsseiten in drei Bereiche:

## Drei Bereiche

| Bereich | Enthaltene Seiten | Welches Problem wird gelöst |
| --- | --- | --- |
| **Hardwareinformationen** | Hardwareinformationen | Wie ist dieser Rechner ausgestattet? Läuft macOS darauf? Welche Kexte werden benötigt? |
| **Bootloader erstellen** | Einrichtungsassistent, SSDT anpassen, USB anpassen, EDID anpassen, Bootloader erstellen, Designs, Verlauf | Der vollständige Ablauf von der Plattformwahl bis zur fertigen EFI |
| **Werkzeuge** | Installationsmedien, OCLP-Patches, Ressourcen-Updates, Partitionen einbinden, Starteinträge, FAQ | Installationsmedien, Ressourcen-Updates und EFI-Wartung |

Die Seiten unter „Bootloader erstellen“ teilen sich dieselbe Konfiguration: Was in einem Schritt ausgewählt wird, fließt in die schließlich erzeugte EFI ein. Nach einem Plattformwechsel werden die Basis-SSDTs für die neue Plattform neu berechnet, wobei weiterhin gültige Häkchen erhalten bleiben.

## Kompletter Ablauf

1. **Hardwareinformationen**: Hardware des Rechners aktualisieren; für einen anderen Computer einen Hardwarebericht und ein ACPI-Tabellenverzeichnis importieren.
2. **Einrichtungsassistent**: CPU-Plattform, Plattform-Codename, macOS-Version und Modell bestätigen und bei Bedarf Grafik, Sound, Netzwerk und Boot-Argumente anpassen.
3. **SSDT anpassen**: Basis-Patches bestätigen; bei Bedarf ACPI-Tabellen des Rechners extrahieren oder mitgelieferte Tabellen und lokale AML hinzufügen.
4. **USB anpassen**: Anschlüsse scannen, tatsächlich genutzte Schnittstellen auswählen, den Typ festlegen und `UTBMap.kext` erzeugen.
5. **EDID anpassen** (optional): Display-EDID den iGPU-Anschlüssen zuweisen und schwarze Bildschirme über HDMI/DP beheben.
6. **Designs** (optional): Ein OpenCore-Design auswählen oder erstellen.
7. **Bootloader erstellen**: Zusammenfassung prüfen, in einen Ordner ausgeben oder in die ESP schreiben; beim ersten Mal empfiehlt es sich, zuerst in einen Ordner auszugeben und mit einem Reserve-USB-Stick zu testen.

Eine ausführliche Beschreibung finden Sie unter [Kompletter Ablauf](./workflow.md).

## Wählen Sie Ihren Weg

::: tip QuickEFI zum ersten Mal
Beginnen Sie mit dem [Schnellstart](./quick-start.md), bestätigen Sie zuerst BIOS und Installationsmedium und konfigurieren Sie dann Punkt für Punkt nach dem [kompletten Ablauf](./workflow.md). Bei der ersten Erstellung sollten Sie nur in einen Ordner ausgeben und nicht direkt in die ESP schreiben.
:::

::: tip EFI für einen anderen Computer erstellen
Importieren Sie auf der Seite „Hardwareinformationen“ den Hardwarebericht und das ACPI-Tabellenverzeichnis des Zielrechners und wechseln Sie dann in den Einrichtungsassistenten. So passen SSDTs und Kexte besser zur Zielhardware. Details unter [Hardware](./hardware.md).
:::

::: tip Nur eine vorhandene EFI pflegen
Sie können [Partitionen einbinden](./mount.md), [Starteinträge](./boot.md), [Ressourcen-Updates](./resources.md) und [Designs](./theme.md) direkt nutzen, ohne den kompletten Assistenten erneut zu durchlaufen.
:::

## Grenzen der Möglichkeiten

- QuickEFI kann nicht garantieren, dass jede Hardware macOS auf Anhieb startet. Das erzeugte Ergebnis ist nur ein prüfbarer Ausgangspunkt; bitte auf echter Hardware verifizieren.
- Das Auflisten und Einbinden der ESP, das Schreiben auf Datenträger und das Lesen der lokalen ACPI-Tabellen erfordern Administratorrechte.
- Die Desktop-Variante ist unter Windows am vollständigsten geprüft; Builds, Symbole und Partitionseingriffe unter macOS/Linux sind noch nicht vollständig auf echter Hardware getestet.
- Ausführliche Einschränkungen finden Sie unter [Hinweise](../reference/notes.md).
