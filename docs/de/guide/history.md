# Verlauf

Jede erfolgreiche Erstellung einer EFI speichert einen Konfigurations-Snapshot. Der Verlauf dient dazu, die damaligen Optionen anzusehen, die Konfiguration zum Weiterbearbeiten erneut zu laden oder direkt erneut zu exportieren.

## Funktionen

- **Ansehen**: Plattform, Modell, Kexte sowie SSDT-, USB- und EDID-Konfiguration einer Erstellung einsehen.
- **Erneut laden**: Die historische Konfiguration in die aktuelle Sitzung laden und darauf aufbauend ändern.
- **Erneut exportieren**: Die EFI ohne Änderung der Konfiguration mit den damaligen Einstellungen neu erzeugen.

## Wann sinnvoll

- Nach der Anpassung eines Kexts oder einer SSDT startet das System nicht mehr und die vorherige funktionierende Konfiguration wird benötigt;
- für denselben Rechner werden mehrere EFIs für unterschiedliche macOS-Versionen benötigt;
- für mehrere Rechner mit ähnlicher Hardware soll eine frühere Konfiguration wiederverwendet werden;
- vor dem Schreiben in die ESP sollen zwei Konfigurationen verglichen werden.

## Hinweise

- Der Verlauf speichert Konfigurations-Snapshots, nicht alle damals erzeugten EFI-Dateien; ein erneuter Export verwendet die aktuellen Ressourcenversionen.
- Wurden OpenCore oder Kexte später aktualisiert, nutzt ein erneuter Export die neuen Ressourcen und nicht die damaligen alten Versionen.
- Nach dem Laden einer historischen Konfiguration löst eine Plattformänderung weiterhin die Neuberechnung der Basis-SSDTs aus.

## Nächste Schritte

- [Bootloader erstellen](./generate.md): EFI erneut ausgeben.
- [Ressourcen-Updates](./resources.md): OpenCore- und Kext-Versionen verwalten.
