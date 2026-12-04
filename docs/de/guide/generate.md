# Bootloader erstellen

Die Seite „Bootloader erstellen“ ist der Ausgang des gesamten Ablaufs. Sie fasst die Ergebnisse aus Einrichtungsassistent, SSDT, USB, EDID und Designs zusammen und gibt eine direkt nutzbare EFI aus.

## Prüfung vor der Erstellung

Bevor Sie auf Erstellen klicken, sollten Sie jeden Punkt bestätigen:

- [ ] Plattform, Plattform-Codename und SMBIOS-Modell passen zum Ziel-macOS;
- [ ] iGPU-/dGPU-Schema und Boot-Argumente passen zur Hardware;
- [ ] Die Sound-Layout-ID entspricht den Mainboard-Anschlüssen;
- [ ] Die OCLP-Abhängigkeiten von WiFi/Bluetooth sind bekannt;
- [ ] Die Basis-SSDTs sind vollständig ausgewählt, zusätzliche SSDTs stehen nicht im Konflikt;
- [ ] Das USB-Port-Mapping entspricht den tatsächlichen Anschlüssen;
- [ ] Bei Bedarf an einer HDMI-/DP-Reparatur wurde EDID injiziert;
- [ ] Design und `PickerVariant` entsprechen den Erwartungen.

Die Seite zeigt eine Zusammenfassung der aktuellen Konfiguration. Während der Erstellung werden Fortschritt und Protokoll angezeigt; bei einem Fehler wird der betroffene Schritt genannt.

## In einen Ordner ausgeben

Beim ersten Einsatz empfiehlt sich dieser Weg:

1. Ausgabeverzeichnis wählen;
2. auf Erstellen klicken und den Abschluss abwarten;
3. das Ausgabeverzeichnis öffnen und prüfen, ob `EFI/BOOT`, `EFI/OC`, `EFI/OC/Kexts`, `EFI/OC/ACPI` und `config.plist` vorhanden sind;
4. die EFI auf die ESP eines Reserve-USB-Sticks kopieren und den Start testen.

Das Ausgeben in einen Ordner benötigt keine Administratorrechte und verändert keine Datenträger des Rechners.

## In die ESP-Partition schreiben

Das Schreiben in die ESP erfordert Administratorrechte. Der Ablauf ist meist:

1. Ziel-ESP-Partition auswählen (zuvor ggf. mit [Partitionen einbinden](./mount.md) prüfen);
2. „Sichern und überschreiben“ oder „Direkt zusammenführen und überschreiben“ wählen;
3. das Schreiben bestätigen;
4. nach Abschluss `EFI/OC/config.plist` prüfen.

Unterschied der beiden Überschreibmodi:

| Modus | Verhalten |
| --- | --- |
| Sichern und überschreiben | Erzeugt auf derselben Partition `EFI-backup-<Zeitstempel>` und überschreibt dann `EFI/BOOT` und `EFI/OC` |
| Direkt zusammenführen und überschreiben | Erstellt keine Sicherung und überschreibt direkt `EFI/BOOT` und `EFI/OC` |

In beiden Fällen werden nur `EFI/BOOT` und `EFI/OC` überschrieben; Verzeichnisse anderer Hersteller wie `Microsoft` werden nicht gelöscht. Dadurch lässt sich die Funktion auch auf Dual-Boot-Rechnern sicher nutzen.

::: warning Schreiben birgt Risiken
Eine falsch gewählte Partition kann verhindern, dass ein vorhandenes System startet. Prüfen Sie vor dem Schreiben Datenträger und Partition, bewahren Sie eine externe Sicherung auf und stellen Sie sicher, dass ein Wiederherstellungsweg verfügbar ist.
:::

## Prüfung und Fehlerbehandlung

Nach Abschluss der Erstellung wird `EFI/OC/config.plist` geprüft. Häufige Fehlerursachen:

::: details Unzureichende Berechtigungen
Starten Sie QuickEFI erneut mit Administratorrechten. Das Auflisten und Einbinden der ESP, das Lesen der ACPI-Tabellen und das Schreiben auf Datenträger erfordern erhöhte Rechte.
:::

::: details Nicht genügend Speicherplatz auf der ESP
Die ESP ist meist nur 100–300 MB groß. Entfernen Sie alte `EFI-backup-*`-Verzeichnisse oder nicht benötigte Kext- und Design-Ressourcen und versuchen Sie es erneut.
:::

::: details Prüfung von config.plist fehlgeschlagen
Meist verweist ein Kext-, ACPI- oder Treibereintrag auf eine nicht vorhandene Datei. Prüfen Sie die Häkchen im entsprechenden Schritt und erstellen Sie neu; das Protokoll hilft, die fehlende Datei zu finden.
:::

::: details Kein Start nach dem Schreiben
Starten Sie zuerst mit dem Reserve-USB-Stick und prüfen Sie, ob die EFI selbst funktioniert; kontrollieren Sie dann die Startreihenfolge im BIOS und Secure Boot. Bewahren Sie `EFI-backup-*` für ein Rollback auf.
:::

## Verlauf

Jede erfolgreiche Erstellung einer EFI speichert einen Konfigurations-Snapshot, der im [Verlauf](./history.md) angesehen, erneut geladen oder erneut exportiert werden kann.

## Nächste Schritte

- ESP nach dem Schreiben pflegen: [Starteinträge](./boot.md)
- Ressourcen nach der Installation aktualisieren: [Ressourcen-Updates](./resources.md)
- Bei Startproblemen: [FAQ](./faq.md)
