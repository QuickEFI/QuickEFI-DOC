# Starteinträge

Die Seite „Starteinträge“ dient der Pflege der EFI in einer eingebundenen ESP sowie der Anpassung der UEFI-Startreihenfolge.

## EFI ansehen

Nach dem Einbinden der ESP listet die Seite die Struktur des `EFI`-Verzeichnisses auf:

- `EFI/BOOT/BOOTx64.efi`: standardmäßiger Boot-Einstieg;
- `EFI/OC/`: OpenCore-Konfiguration, Treiber, ACPI und Ressourcen;
- `EFI/Microsoft/`: Windows-Bootverzeichnis (falls vorhanden).

Das Verzeichnis kann auf der Seite geöffnet oder das gesamte `EFI`-Verzeichnis direkt gesichert werden.

## EFI/OC sichern und löschen

- **Sichern**: das aktuelle `EFI/OC` an einen angegebenen Ort kopieren oder eine Sicherung mit Zeitstempel erzeugen;
- **Löschen**: `EFI/OC` entfernen, um eine beschädigte Konfiguration zu bereinigen.

::: danger Vor dem Löschen sichern
Nach dem Löschen von `EFI/OC` kann OpenCore nicht mehr starten. Stellen Sie sicher, dass eine wiederherstellbare Sicherung oder ein startfähiger USB-Stick vorhanden ist.
:::

## UEFI-Starteinträge

Unter Windows lassen sich die UEFI-Starteinträge über `bcdedit` auflisten; OpenCore kann als bevorzugter Eintrag gesetzt werden:

1. **Starteinträge** öffnen;
2. die aktuelle Liste der Starteinträge ansehen;
3. den Eintrag mit OpenCore auswählen und als bevorzugt setzen;
4. mit einem Neustart prüfen.

Alternativ können Sie unter Windows mit `bcdedit /enum firmware` die ursprünglichen Einträge ansehen. Die Namen der Starteinträge unterscheiden sich je nach Mainboard und enthalten meist `OpenCore`, `EFI` oder das Datenträgermodell.

## Hinweise zu Dual-Boot

- nur `EFI/BOOT` und `EFI/OC` überschreiben, `EFI/Microsoft` nicht löschen;
- geht der Windows-Starteintrag verloren, kann unter Windows die Startreparatur ausgeführt oder der UEFI-Starteintrag neu erstellt werden;
- kann OpenCore nach einer Änderung der Startreihenfolge nicht starten, wählen Sie Windows vorübergehend im BIOS-Startmenü.

## Verwandte Seiten

- [Partitionen einbinden](./mount.md): zuerst die ESP einbinden.
- [Bootloader erstellen](./generate.md): die EFI neu schreiben.
- [FAQ](./faq.md): Fehlersuche zu Starteinträgen und Bootvorgang.
