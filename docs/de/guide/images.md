# Installationsmedien

Die Verwaltung der Installationsmedien ist für das Herunterladen und Schreiben von macOS-Installationsmedien zuständig und umfasst die zwei Seiten „Image herunterladen“ und „Image schreiben“.

## Image herunterladen

Die Imageseite listet die Hauptversionen von macOS von Lion bis Tahoe auf. Ein Klick auf eine Hauptversion klappt die Unterversionen aus; standardmäßig ist die als „Neueste“ markierte Unterversion ausgewählt. Jede Unterversion bietet drei Quellentypen:

| Quelle | Inhalt | Beschreibung |
| --- | --- | --- |
| Online-Wiederherstellung (REC) | `com.apple.recovery.boot` | Ruft macrecovery auf und lädt von Apple; beim Installieren wird der Rest online ergänzt |
| Offline-Installationspaket (PKG / DMG) | Offizielles Apple-Installationspaket | Wird unverändert heruntergeladen, ohne Formatkonvertierung |
| Wiederherstellungsversion (RDR) | RAR-Archive | Alle Teile herunterladen und `.rdr` entpacken |

Der Index wird standardmäßig von `https://efires.opkg.cn/data/releases.json` geladen; bei einem Fehler wird der Reihe nach auf GitHub raw, den lokalen Cache und den integrierten Index zurückgegriffen. Unter Einstellungen → „Ressourcenquellen“ kann ein eigener Index eingetragen werden; bleibt das Feld leer, gilt der Standardwert. Das Indexformat finden Sie unter [Quellen & Indexformat](../reference/index-format.md#image-index).

::: tip Voraussetzungen
Die Online-Wiederherstellung benötigt Python auf dem Rechner (zum Ausführen des mit OpenCore gelieferten `macrecovery.py`); zum Entpacken der Wiederherstellungsversion werden 7-Zip, WinRAR oder `unar` benötigt.
:::

## Image schreiben

Die drei Medientypen gelangen auf unterschiedliche Weise auf den USB-Stick:

- **Online-Wiederherstellung**: Nach dem Download wird automatisch zu „Image schreiben“ gewechselt; unter „REC-Wiederherstellung“ wählen Sie die ESP oder eine beliebige FAT32-Partition des USB-Sticks zum Schreiben (ohne Formatierung). Die EFI wird auf der Seite „Bootloader erstellen“ auf denselben USB-Stick geschrieben.
- **Offline-PKG**: Nach dem Download wählen Sie unter „Offline-Installationsmedium (PKG unverändert schreiben)“ den USB-Stick und die bereits erstellte OpenCore-EFI und klicken auf „Installationsmedium mit zwei Partitionen erstellen“. Das Programm legt die GPT mit zwei Partitionen neu an (2 GB FAT32 + Rest ExFAT), schreibt EFI und Recovery und kopiert das PKG unverändert auf die ExFAT-Partition. Unter Windows erfolgt keine Umwandlung von PKG zu DMG. Ab Sonoma wird automatisch Monterey Recovery als Bootmedium verwendet.
- **Wiederherstellungsversion**: Nach dem Herunterladen und Entpacken der `.rdr`-Datei zu „Image schreiben“ wechseln, den USB-Stick wählen und die Quellpartition bestätigen (üblich ist `1:1`); R-Drive stellt dann den gesamten Datenträger wieder her.
- **Lokale Dateien**: `.dmg / .iso / .img / .cdr / .rdr` können direkt per Drag and Drop geschrieben werden.

Vor dem Schreiben muss ein Bestätigungstext eingegeben werden. Sicherheitsbeschränkungen:

- Systemdatenträger werden ausgeschlossen und können nicht als Ziel dienen;
- Schreiben oder Neuaufteilen von Partitionen löscht den gesamten Datenträger einschließlich aller Partitionen;
- ziehen Sie den USB-Stick während des Vorgangs nicht ab.

::: danger Beim Schreiben wird der gesamte USB-Stick gelöscht
Prüfen Sie, dass sich auf dem Zielgerät keine wichtigen Daten befinden. Eine falsch gewählte Festplatte kann auch eine externe Festplatte oder ein Sicherungsmedium löschen.
:::

## Unterschiede je Plattform

| Vorgang | Windows | macOS | Linux |
| --- | --- | --- | --- |
| Online-Wiederherstellung in Partition schreiben | Unterstützt | Unterstützt | In der Anwendung nicht verfügbar |
| Offline-PKG-Medium mit zwei Partitionen | Unterstützt (`diskpart`) | Nicht verfügbar, siehe Skripte der Ressourcenseite | Nicht verfügbar, siehe Skripte der Ressourcenseite |
| DMG schreiben | Benötigt `dmg2img.exe` (Programmverzeichnis oder PATH) | Verwendet das Systemwerkzeug `hdiutil` | In der Anwendung nicht verfügbar |
| ISO / CDR schreiben | Unterstützt | Unterstützt | In der Anwendung nicht verfügbar |
| RDR wiederherstellen | Benötigt installiertes R-Drive Image (`r-driveimagecl.exe`) | In der Anwendung nicht verfügbar | In der Anwendung nicht verfügbar |

Der Parameter für die Quellpartition von RDR ist standardmäßig `1:1` und kann an das tatsächliche Image angepasst werden.

## Was tun bei fehlgeschlagenem Download

- Netzwerk prüfen und ob `efires.opkg.cn` bzw. die eigene Indexadresse erreichbar ist;
- auf der Imageseite „Index aktualisieren“ anklicken; offline wird der integrierte Index verwendet;
- bei fehlgeschlagener Online-Wiederherstellung prüfen, ob Python verfügbar ist, und eine andere Unterversion versuchen (die Apple-Wiederherstellungsdienste für 10.7–10.12 funktionieren möglicherweise nicht mehr);
- bei fehlgeschlagenem Entpacken der Wiederherstellungsversion prüfen, ob 7-Zip / WinRAR installiert ist und alle Teile vollständig heruntergeladen wurden;
- wenn eine GitHub-Beschleunigung nötig ist, kann in den Einstellungen ein Beschleunigungspräfix konfiguriert werden (wirkt nur auf unterstützte Downloadquellen).
