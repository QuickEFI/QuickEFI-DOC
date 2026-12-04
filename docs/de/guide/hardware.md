# Hardware

Die Seite „Hardwareinformationen“ beantwortet drei Fragen: Wie ist dieser Rechner ausgestattet, in welchem Umfang lässt sich macOS nutzen und welche Kexte und Patches sind als Nächstes zu wählen.

## Lokale Hardware auslesen

Öffnen Sie die Seite und klicken Sie auf **Hardwareinformationen aktualisieren**; QuickEFI liest dann aus:

- CPU und Plattform-Codename;
- Marke, Modell und Chipsatz des Mainboards;
- Speicherkapazität und -frequenz;
- Grafikkarten (iGPU und dGPU);
- Soundkarte und Layout;
- kabelgebundene Netzwerkkarte, WiFi, Bluetooth;
- Datenträger und USB-Controller;
- Displays und EDID.

Die Erkennungsergebnisse dienen als Standardwerte für den Einrichtungsassistenten. Weicht die Erkennung von CPU-Plattform oder Mainboard ab, können Sie dies im Einrichtungsassistenten manuell korrigieren.

## Kompatibilitätshinweise

Für jede Hardwarekategorie wird ein Kompatibilitätsstatus angezeigt:

| Status | Bedeutung |
| --- | --- |
| Kompatibel | In der Regel direkt nutzbar oder es existiert ein ausgereifter Treiber |
| Teilweise kompatibel | Zusätzliche Kexte, Patches oder eingeschränkte Funktionen erforderlich (z. B. AirDrop, Sidecar) |
| Inkompatibel | Hardwarewechsel, Ausblenden des Geräts oder keine Nutzung auf dieser Plattform möglich |

::: warning Hinweise sind keine Garantie
Die Kompatibilitätsbewertung basiert auf eingebauten Regeln und bekannten Fällen und bedeutet nicht zwingend, dass der Start gelingt. Das endgültige Ergebnis hängt von der konkreten Hardwareversion, dem BIOS und der Konfiguration ab.
:::

## Hardwarebericht exportieren und importieren

Die Seite „Hardwareinformationen“ kann einen Hardwarebericht und die ACPI-Tabellen des Rechners exportieren sowie Daten anderer Computer importieren:

1. Auf dem Zielrechner den Hardwarebericht und das ACPI-Tabellenverzeichnis exportieren;
2. auf dem aktuellen Rechner den Hardwarebericht importieren und bei Bedarf zusätzlich das ACPI-Tabellenverzeichnis auswählen;
3. der Einrichtungsassistent verwendet die importierten Daten als Standardwerte;
4. beim Anpassen der SSDTs können aus den importierten ACPI-Tabellen Patches extrahiert oder erzeugt werden.

Wenn Sie eine EFI für einen anderen Computer erstellen, geben Sie möglichst auch dessen ACPI-Tabellenverzeichnis mit an; andernfalls können für einige SSDTs nur allgemeine, mitgelieferte Tabellen verwendet werden.

## Empfohlene Konfiguration mit einem Klick erzeugen

Wenn die Hardwareerkennung korrekt ist, können Sie mit einem Klick eine empfohlene Konfiguration erzeugen:

- automatische Auswahl von CPU-Plattform, Plattform-Codename und SMBIOS-Modell;
- Empfehlung von iGPU-/dGPU-, Netzwerk-, WiFi- und Bluetooth-Kexten passend zur Hardware;
- automatisches Aktivieren der Basis-SSDTs;
- Sprung in den Einrichtungsassistenten für die weitere Feinabstimmung.

Die automatische Konfiguration ist ein Ausgangspunkt. Vor dem Zusammenbau sollten Sie trotzdem jeden Punkt prüfen, insbesondere Grafikkarte, Netzwerkkarte und die Optionen zu WiFi/OCLP.

## Häufige Erkennungsprobleme

::: details CPU-Plattform falsch erkannt
Wählen Sie im Einrichtungsassistenten die richtige CPU-Plattform und den richtigen Plattform-Codename manuell. Ältere Plattformen oder Engineering Samples (ES/QS) werden möglicherweise nicht automatisch erkannt.
:::

::: details WLAN-Karte wird nicht angezeigt
Einige USB-WLAN-Adapter oder ungewöhnliche Schnittstellen erscheinen nicht in der Hardwareliste. Wählen Sie das WiFi-/Bluetooth-Schema im Einrichtungsassistenten manuell; Intel-Karten benötigen in der Regel OCLP oder `itlwm`.
:::

::: details Bei mehreren Grafikkarten wird nur ein Teil angezeigt
Virtuelle Maschinen, GPUs ohne Ausgabe oder Geräte ohne installierten Treiber lassen sich möglicherweise nicht vollständig auslesen. Prüfen Sie die Angaben zusätzlich in den Systeminformationen oder im Windows-Geräte-Manager und wählen Sie dann im Einrichtungsassistenten manuell.
:::

## Nächste Schritte

- [Einrichtungsassistent](./wizard.md): Plattform, Modell und Kexte passend zur Hardware wählen.
- [SSDT anpassen](./ssdt.md): Plattform-Patches und ACPI-Tabellen bearbeiten.
