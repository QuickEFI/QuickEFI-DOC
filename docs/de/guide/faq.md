# FAQ

Die Anwendung enthält **9 Kategorien mit 44 Fragen und Antworten**, durchsuchbar und vollständig aufklappbar; sie decken Installation, BIOS, Grafik/EDID, Netzwerkkarten, USB, SSDT, OCLP, Images und den Ablauf der Software ab. Diese Seite listet die häufigsten Fragen auf; die vollständigen Inhalte finden Sie in der Anwendung unter „FAQ“.

## Vor der Installation

::: details Welche BIOS-Einstellungen sind erforderlich?
Secure Boot deaktiviert, CSM deaktiviert, nur UEFI, SATA=AHCI, Above 4G Decoding aktiviert, Fast Boot deaktiviert. Ältere Plattformen oder einige AMD-Grafikkarten benötigen möglicherweise CSM; maßgeblich sind die Hinweise auf der Seite „Hardwareinformationen“.
:::

::: details Läuft macOS auf meiner Hardware?
Prüfen Sie zuerst die Kompatibilitätshinweise auf der Seite [Hardware](./hardware.md). Grün bedeutet meist nutzbar, Gelb erfordert zusätzliche Kexte oder Patches, Rot bedeutet inkompatibel. Die Hinweise unterstützen nur die Einschätzung und garantieren keinen erfolgreichen Start.
:::

::: details Welche macOS-Version sollte ich wählen?
Bevorzugen Sie eine Version, für die es für Ihre Hardware ausgereifte Lösungen gibt. Neuere Systeme unterstützen ältere Grafikkarten und Netzwerkkarten möglicherweise schlechter; auch bei älteren Plattformen muss nicht blind die neueste Version gewählt werden. Der Einrichtungsassistent filtert die verfügbaren Versionen nach Plattform und Modell.
:::

## Start und OpenCore

::: details Beim Start erscheint kein OpenCore-Menü
Prüfen Sie, ob der Datenträger mit OpenCore in der BIOS-Startreihenfolge an erster Stelle steht, ob Secure Boot deaktiviert ist und ob `EFI/BOOT/BOOTx64.efi` auf der ESP vorhanden ist. Sie können den Datenträger auch zuerst manuell im BIOS-Startmenü auswählen.
:::

::: details Hängenbleiben bei EB oder Verbotssymbol
Prüfen Sie zuerst Boot-Argumente und Booter Quirks. Der Einrichtungsassistent bietet gängige Lösungen für ein Hängenbleiben bei EB; prüfen Sie außerdem, ob die Kext-Version zum Ziel-macOS passt. Ändern Sie möglichst nur eine Variable auf einmal.
:::

::: details Kein Start nach einer Konfigurationsänderung
Laden Sie mit dem [Verlauf](./history.md) die letzte funktionierende Konfiguration oder stellen Sie nach dem Start mit einem Reserve-USB-Stick `EFI-backup-*` wieder her. Überschreiben Sie die ESP nicht wiederholt auf einem nicht startfähigen Rechner.
:::

## Grafikkarte und Anzeige

::: details Schwarzer Bildschirm über HDMI/DP
Tritt häufig auf, wenn die Anschlüsse der Intel-iGPU nicht korrekt zugeordnet sind. Injizieren Sie unter [EDID anpassen](./edid.md) die Display-EDID und prüfen Sie die Framebuffer-Konfiguration der Anschlüsse. Bei Ausgabe über eine dGPU ist eine iGPU-EDID-Injektion meist nicht nötig.
:::

::: details Keine Hardwarebeschleunigung der iGPU
Prüfen Sie, ob Plattform-Codename, iGPU-Modell und Framebuffer-Schema zusammenpassen; einige neue Systeme benötigen OCLP-Root-Patches, um die Beschleunigung älterer iGPUs wiederherzustellen. Plattformen ohne iGPU deaktivieren die entsprechenden Optionen.
:::

## Netzwerk

::: details WiFi funktioniert nicht
Intel, Broadcom, Atheros und Qualcomm werden unterschiedlich unterstützt. Wenn Patches nötig sind, verknüpft der Einrichtungsassistent OCLP, SIP, AMFI und Boot-Argumente; der Patch selbst muss in macOS mit OCLP ausgeführt werden. Details unter [OCLP-Patches](./oclp.md).
:::

::: details Bluetooth nicht verfügbar
Bluetooth hängt meist an einem internen USB-Anschluss. Prüfen Sie, ob der entsprechende Anschluss unter [USB anpassen](./usb.md) auf „Intern“ gesetzt und ausgewählt ist, und ob Bluetooth-Kext und USB-Port-Mapping zusammenpassen.
:::

## USB und Peripherie

::: details Einige USB-Anschlüsse funktionieren nicht
Scannen Sie erneut und wählen Sie die tatsächlich genutzten Anschlüsse aus; beachten Sie, dass eine USB3-Schnittstelle gleichzeitig einen USB2- und einen USB3-Port belegt. macOS erkennt pro Controller meist höchstens 15 Anschlüsse; bei zu vielen Anschlüssen muss reduziert werden.
:::

::: details Ruhezustand wird sofort beendet
Setzen Sie interne Anschlüsse wie Bluetooth und Kamera auf „Intern“ und entfernen Sie die Zuordnung ungenutzter Anschlüsse. Prüfen Sie außerdem Konfigurationen im Zusammenhang mit dem Ruhezustand wie `USBWakeFixup`.
:::

## Images und Datenträger

::: details Schreiben auf den USB-Stick fehlgeschlagen
Prüfen Sie, ob der USB-Stick von einem anderen Programm verwendet wird, ob die Zielkapazität ausreicht und ob das Programm mit Administratorrechten läuft. Für das Schreiben von DMG unter Windows wird `dmg2img.exe` benötigt; für RDR muss R-Drive Image installiert sein. Details unter [Installationsmedien](./images.md).
:::

::: details Windows ist nach dem Schreiben in die ESP verschwunden
QuickEFI überschreibt nur `EFI/BOOT` und `EFI/OC` und löscht `EFI/Microsoft` nicht. Ist der Windows-Starteintrag verschwunden, wählen Sie Windows manuell im BIOS-Startmenü oder erstellen Sie den Starteintrag mit der Windows-Startreparatur neu. Details unter [Starteinträge](./boot.md).
:::

## Sonstiges

::: details Sind für das Erzeugen der EFI Administratorrechte erforderlich?
Für die Ausgabe in einen Ordner nicht; das Schreiben in die ESP, das Auflisten und Einbinden von Partitionen und das Lesen der lokalen ACPI-Tabellen erfordern Administratorrechte. Ohne erhöhte Rechte weisen die Schaltflächen darauf hin.
:::

::: details Warum gibt es keine Garantie für einen Erfolg beim ersten Versuch?
Ein Hackintosh wird stark von der konkreten Hardwareversion, dem BIOS, der Firmware und der Systemversion beeinflusst. QuickEFI liefert einen prüfbaren, rückholbaren Ausgangspunkt für die Konfiguration; eine Prüfung und Anpassung auf echter Hardware bleibt erforderlich.
:::
