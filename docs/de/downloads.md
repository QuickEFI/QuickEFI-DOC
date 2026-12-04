---
title: QuickEFI herunterladen
description: QuickEFI für Windows, macOS und Linux herunterladen, inklusive Systemanforderungen und Installationsschritten.
---

# QuickEFI herunterladen

QuickEFI ist ein kostenloses Offline-Werkzeug für OpenCore-Bootloader-Konfigurationen. Die Desktop-Pakete werden von GitHub Actions aus dem Quellcode gebaut und enthalten keine macOS-Installationsimages.

## Stabile Version

Offizielle Builds werden auf GitHub Releases veröffentlicht. Wähle das Archiv für deine Plattform:

| Plattform | Architektur | Datei | Download |
| --- | --- | --- | --- |
| Windows | x64 | `QuickEFI-Windows-x64.zip` | [Herunterladen](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-Windows-x64.zip) |
| macOS | Universal (Intel / Apple Silicon) | `QuickEFI-macOS-universal.zip` | [Herunterladen](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-macOS-universal.zip) |
| Linux | x64 | `QuickEFI-Linux-x64.tar.gz` | [Herunterladen](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-Linux-x64.tar.gz) |

> Die Direktlinks verweisen auf die neueste stabile Version. Bei einem 404 wähle den Build manuell auf [Releases](https://github.com/QuickEFI/QuickEFI/releases).

## Beta-Builds

Jeder Push in den main-Branch baut das `beta`-Release neu. Es enthält die neuesten Änderungen und kann instabil sein; wechsle bei Problemen zuerst zurück zur stabilen Version.

[Beta-Build herunterladen](https://github.com/QuickEFI/QuickEFI/releases/tag/beta)

## Systemanforderungen

- **Windows**: Windows 10 1809 oder neuer bzw. Windows 11, x64.
- **macOS**: macOS 10.15 Catalina oder neuer, Intel und Apple Silicon.
- **Linux**: x64-Desktop mit GTK 3 (auf den meisten Distributionen vorinstalliert).
- Zusätzlicher Speicherplatz wird für das Erzeugen von EFI-Ordnern, den Image-Download und das Schreiben von USB-Medien benötigt.

::: info Plattformhinweise
Windows ist am gründlichsten getestet. Unter macOS und Linux lassen sich Konfiguration und EFI erzeugen, Partitionseingriffe und USB-Port-Scans wurden auf echter Hardware jedoch nicht vollständig geprüft. Für ESP-Arbeiten, Schreibvorgänge und lokale USB-Scans empfiehlt sich Windows.
:::

## Installation

### Windows

1. `QuickEFI-Windows-x64.zip` entpacken.
2. `quickefi.exe` starten. Erscheint beim ersten Start ein SmartScreen-Hinweis, wähle „Weitere Informationen → Trotzdem ausführen“.

### macOS

1. `QuickEFI-macOS-universal.zip` entpacken und `QuickEFI.app` in den Ordner „Programme“ ziehen.
2. Wird der erste Start von Gatekeeper blockiert, mit der rechten Maustaste „Öffnen“ wählen oder die App unter „Systemeinstellungen → Datenschutz & Sicherheit“ erlauben.

### Linux

```bash
mkdir QuickEFI
tar -xzf QuickEFI-Linux-x64.tar.gz -C QuickEFI
cd QuickEFI
./quickefi
```

## Nach dem Download

- Die Dateinamen sollten der Tabelle entsprechen; das Archiv sollte keine zusätzlichen ausführbaren Dateien enthalten.
- Die Release-Seite nennt Commit und Build-Nummer. Vergleiche sie mit der Version im „Info“-Bereich der App.
- Bei Downloads von Drittanbieter-Mirrors gilt das Artefakt auf GitHub Releases als maßgeblich.

## Noch ein macOS-Installationsimage benötigt?

QuickEFI erzeugt nur EFI-Ordner und liefert keine macOS-Installer. Direktlinks, Schreibanleitungen und die Umwandlung in DMG/ISO/CDR findest du unter [Images](https://efires.opkg.cn/downloads).

Zum Selbstkompilieren oder Prüfen des Codes siehe [Aus Quellcode bauen](/de/reference/build).
