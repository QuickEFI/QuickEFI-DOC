# EDID anpassen

Die EDID-Injektion behebt schwarze Bildschirme, Auflösungsprobleme oder eingeschränkte Wiederholraten der Intel-iGPU an HDMI-/DP-Anschlüssen. QuickEFI schreibt die Display-EDID in die `DeviceProperties` der iGPU, sodass sie mit der EFI wirksam wird.

::: info Einsatzbereich
Die EDID-Anpassung betrifft die drei Anschlüsse der Intel-iGPU: `AAPL00`, `AAPL01` und `AAPL02`, entsprechend `override-no-connect` von WhateverGreen. Plattformen ohne iGPU deaktivieren diese Funktion.
:::

## EDID ermitteln

Dafür gibt es drei Wege:

1. **Lokales Display auslesen**: Das Werkzeug listet die aktuell angeschlossenen Displays und ihre EDID auf.
2. **Datei importieren**: Eine EDID im `.bin`-Format auswählen.
3. **Hexadezimalwerte einfügen**: Die 128/256 Byte großen EDID-Daten aus einem anderen Werkzeug kopieren.

## Anschlüsse zuweisen

Jedem iGPU-Anschluss kann ein Display zugewiesen werden; alternativ erfolgt die Zuweisung automatisch nach Verbindungstyp:

- **HDMI**: häufig bei Fernsehern und einigen Monitoren;
- **DP**: DisplayPort-Anschlüsse;
- **VGA**: ältere Monitore oder Adapterlösungen.

Die automatische Zuweisung ordnet Displays nach dem Verbindungstyp des aktuellen Anschlusses zu. Weichen Anschlussnummer und physischer Port voneinander ab, lässt sich dies manuell korrigieren.

## Speicherort

Beim Erzeugen der EFI wird die EDID in `DeviceProperties` in `config.plist` geschrieben:

```text
PciRoot(0x0)/Pci(0x2,0x0)
└── AAPL00,override-no-connect = <EDID-Daten>
```

Die Anschlüsse entsprechen den beim Erzeugen der EFI ausgewählten iGPU-Anschlüssen. Eine erneute Erstellung der EFI überschreibt die zuvor injizierten Werte.

## Hinweise

- Die Zuordnung von Anschlussnummer zu Framebuffer-Port unterscheidet sich je nach Plattform und lässt sich nicht am Mainboard-Aufdruck ablesen.
- Die EDID eines falschen Displays kann schwarze Bildschirme oder falsche Auflösungen verursachen; ändern Sie möglichst nur einen Anschluss auf einmal.
- Bei Ausgabe über eine dGPU ist eine iGPU-EDID-Injektion in der Regel nicht erforderlich.
- Prüfen Sie Änderungen zuerst mit einem Reserve-USB-Stick und schreiben Sie erst in die ESP, wenn die Anzeige korrekt funktioniert.

## Häufige Fragen

::: details Weiterhin schwarzer Bildschirm nach der Injektion
Prüfen Sie, ob das Display am richtigen iGPU-Anschluss hängt und ob der Framebuffer-Port in der Konfiguration aktiviert ist. Bei einigen Plattformen müssen `framebuffer-conX-enable` und der Anschlusstyp gemeinsam gesetzt werden.
:::

::: details Wie lässt sich das rückgängig machen?
Löschen Sie den entsprechenden Eintrag `AAPL0x,override-no-connect` in `DeviceProperties` oder erzeugen Sie aus dem Verlauf eine Konfiguration ohne EDID-Injektion neu.
:::

## Nächste Schritte

- [Bootloader erstellen](./generate.md): EDID-Injektion in die finale EFI übernehmen.
- [FAQ](./faq.md): Fehlersuche zu Anzeige und Anschlüssen.
