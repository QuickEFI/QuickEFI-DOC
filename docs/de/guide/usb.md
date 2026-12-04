# USB anpassen

macOS ist bei USB-Anschlüssen stark eingeschränkt. Ziel der USB-Anpassung ist eine Zuordnung, die nur die tatsächlich nutzbaren Anschlüsse enthält, damit Ruhezustand, Hot-Plug und USB-Stromversorgung wieder normal funktionieren.

Die USB-Anpassung in QuickEFI basiert auf `UTBMap.kext` von USBToolBox; die Anschlussliste ist direkt in die Seite eingebettet und verwendet keine Pop-ups.

## Vorgehen

1. Wechseln Sie zu **USB anpassen** und starten Sie den Scan der lokalen Controller und Anschlüsse.
2. Der erste Scan dauert etwa **10–30 Sekunden**; dabei werden die XHCI-Controller und die aktuell an jedem Anschluss angeschlossenen Geräte aufgelistet.
3. Wählen Sie die tatsächlich genutzten Anschlüsse aus und legen Sie für jeden den Typ fest:

   | Typ | Einsatzbereich |
   | --- | --- |
   | USB2 | Schnittstellen, die nur USB 2.0 unterstützen, oder Empfänger für Tastatur und Maus |
   | USB3 | USB-3.x-Schnittstellen |
   | Type-C | Schnittstellen mit beidseitigem Einstecken und Alternate Mode |
   | Intern | Interne Geräte wie Bluetooth, Kamera oder Kartenleser |

4. Sie können neu angesteckte Geräte überwachen und den zugehörigen Anschluss automatisch ermitteln; leere Anschlüsse lassen sich auch manuell hinzufügen.
5. Nach der Bestätigung wird `UTBMap.kext` erzeugt; das Werkzeug aktiviert USBToolBox und UTBMap automatisch.

## Anzahl der Anschlüsse

macOS erkennt pro Controller in der Regel höchstens 15 Anschlüsse. Eine USB3-Schnittstelle belegt gleichzeitig einen USB2- und einen USB3-Port, daher ist die Zahl der nutzbaren Schnittstellen oft geringer als die Zahl der physischen Anschlüsse. Wählen Sie möglichst nur die wirklich benötigten Anschlüsse aus:

- gängige Anschlüsse auf der Rückseite und an der Front beibehalten;
- internes Bluetooth und Kamera müssen beibehalten werden;
- nicht genutzte Schnittstellen können abgewählt werden, um die Portbelegung zu reduzieren.

## Unterschiede je Plattform

| Plattform | Lokaler Scan | Beschreibung |
| --- | --- | --- |
| Windows | Unterstützt | Verwendet Systemschnittstellen zum Auflisten von Controllern und Anschlüssen |
| macOS | Kein automatischer Scan | Anschlüsse können manuell hinzugefügt werden |
| Linux | Kein automatischer Scan | Anschlüsse können manuell hinzugefügt werden |

:::: tip USB-Anpassung unter einem anderen System
Wenn auf dem Zielrechner Windows installiert ist, scannen Sie am genauesten direkt unter Windows mit QuickEFI. Steht auf dem Zielrechner nur macOS zur Verfügung, können Sie Anschlüsse manuell hinzufügen oder den Scan zuvor unter Windows PE bzw. auf einer Windows-Installation auf einer weiteren Festplatte durchführen.
::::

## Nach der Erstellung

- `UTBMap.kext` gelangt in die finale EFI unter `EFI/OC/Kexts`;
- `config.plist` aktiviert USBToolBox und UTBMap automatisch und setzt die passenden Kernel-Blocks;
- bei einer erneuten Erstellung der EFI gelten die aktuellen Häkchen; bereits entfernte Anschlüsse bleiben nicht erhalten.

## Häufige Fragen

::: details Kein Controller gefunden
Stellen Sie sicher, dass das Programm mit Administratorrechten läuft, und prüfen Sie, ob der XHCI-Controller im Mainboard aktiviert ist. Bei einigen älteren Plattformen sind EHCI und XHCI gleichzeitig vorhanden und müssen getrennt behandelt werden.
:::

::: details Bluetooth oder Kamera funktioniert nicht
Interne Geräte hängen meist am USB-Bus; der entsprechende Anschluss muss auf „Intern“ gesetzt und ausgewählt bleiben. Werden alle internen Anschlüsse abgewählt, sind Bluetooth, Kamera oder Kartenleser nicht mehr verfügbar.
:::

::: details Ruhezustand wird sofort beendet
Meist wird ein interner Anschluss als entfernbares Gerät erkannt. Setzen Sie interne Anschlüsse wie Bluetooth und Kamera auf „Intern“ und prüfen Sie, ob ungenutzte Anschlüsse falsch zugeordnet sind.
:::
