# Ressourcen-Updates

QuickEFI enthält eigene OpenCore- und Kext-Ressourcen. Die Seite „Ressourcen-Updates“ dient dazu, neue Versionen zu beziehen, damit die nächste erzeugte EFI den aktualisierten Bootloader und die aktualisierten Kexte verwendet.

## Inhalte der Aktualisierung

- **OpenCore**: Bootloader-Kern, Treiber und Werkzeuge;
- **Kext**: gängige Kext-Pakete;
- **OCLP und Laufzeitressourcen**: werden je Funktionsmodul separat aktualisiert.

Die Seite zeigt die aktuelle Version, verfügbare Versionen und den Zeitpunkt der Aktualisierung. Nach dem Download wird die neue Version bei der nächsten Erstellung der EFI automatisch verwendet.

## Vorgehen

1. **Ressourcen-Updates** öffnen und die aktualisierbaren Einträge ansehen;
2. die zu aktualisierenden Ressourcen auswählen und den Download starten;
3. Prüfung und Entpacken abwarten;
4. zurück zu „Bootloader erstellen“ wechseln und die EFI neu erzeugen.

Das Herunterladen von Images und das Zurücksetzen auf die integrierten Versionen werden unterstützt. Schlägt eine Aktualisierung fehl, kann auf die integrierten Ressourcen zurückgegriffen werden, ohne bestehende EFIs zu beeinträchtigen.

## Wann aktualisiert werden sollte

- eine neue OpenCore-Version behebt Startprobleme oder ergänzt Plattformunterstützung;
- neue Kext-Versionen werden für ein neues macOS benötigt;
- Design- oder OCLP-bezogene Ressourcen müssen synchron aktualisiert werden;
- läuft die vorhandene EFI stabil, muss nicht jede Veröffentlichung sofort übernommen werden.

::: warning Vor der Aktualisierung sichern
Eine EFI, die nach dem Upgrade von OpenCore oder Kexten neu erzeugt wird, ist eine neue Konfiguration. Bewahren Sie vor dem Schreiben in die ESP eine Sicherung der aktuell startfähigen EFI auf und ersetzen Sie sie erst, wenn die neue Version startet.
:::

## Versionen und Kompatibilität

- Zwischen OpenCore-Version, macOS-Version und Kext-Version bestehen Kompatibilitätsbeziehungen;
- der Einrichtungsassistent wählt die Ressourcenversion passend zum Ziel-macOS;
- wurden Dateien in `EFI/OC` manuell ersetzt, führt ein Ressourcen-Update diese Änderungen nicht automatisch zusammen.

## Nächste Schritte

- [Bootloader erstellen](./generate.md): EFI mit den neuen Ressourcen neu erzeugen.
- [Verlauf](./history.md): auf eine frühere Konfiguration zurückgehen.
