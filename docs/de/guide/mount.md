# Partitionen einbinden

Die Seite „Partitionen einbinden“ zeigt die ESP-/EFI-Partitionen der lokalen Datenträger an und bindet sie unter einem temporären Laufwerksbuchstaben ein, um die EFI zu prüfen oder zu ersetzen.

## Funktionen

- ESP-/EFI-Partitionen der lokalen Datenträger auflisten;
- unter einem temporären Laufwerksbuchstaben einbinden;
- das eingebundene Verzeichnis direkt öffnen;
- nach der Nutzung aushängen und den Laufwerksbuchstaben freigeben.

## Vorgehen

1. QuickEFI mit Administratorrechten starten;
2. **Partitionen einbinden** öffnen;
3. die ESP-Partition des Zieldatenträgers suchen und auf Einbinden klicken;
4. nach erfolgreichem Einbinden das Verzeichnis öffnen und den Ordner `EFI` prüfen;
5. nach Abschluss auf Aushängen klicken.

::: warning Administratorrechte erforderlich
Das Auflisten und Einbinden der ESP erfordert Administratorrechte. Ohne erhöhte Rechte bleibt die Liste möglicherweise leer oder die Schaltflächen sind nicht verfügbar.
:::

## Was nach dem Einbinden möglich ist

- vorhandene `EFI/BOOT` und `EFI/OC` ansehen;
- das gesamte `EFI`-Verzeichnis manuell sichern;
- mit [Bootloader erstellen](./generate.md) in die ESP schreiben;
- mit [Starteinträge](./boot.md) `EFI/OC` sichern oder löschen.

## Häufige Fragen

::: details ESP-Partition wird nicht angezeigt
Prüfen Sie, ob die Rechte erhöht wurden, und ob der Datenträger eine GPT-/GUID-Partitionstabelle besitzt. Einige USB-Festplatten oder Datenträger an RAID-Controllern lassen sich möglicherweise nicht auflisten.
:::

::: details Einbinden fehlgeschlagen
Möglicherweise kollidiert der Laufwerksbuchstabe oder die Partition wird von einem anderen Programm verwendet. Hängen Sie vorhandene Einbindungen zuerst aus, schließen Sie Explorer-Fenster und versuchen Sie es erneut.
:::

::: details Verzeichnis bleibt nach dem Aushängen sichtbar
Das Aushängen entfernt nur den Laufwerksbuchstaben; bereits geöffnete Fenster zeigen möglicherweise noch zwischengespeicherte Inhalte. Schließen Sie das Fenster.
:::
