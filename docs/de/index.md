---
layout: home

hero:
  name: QuickEFI
  text: Ein einfaches Hackintosh-Boot-Tool
  tagline: Hackintosh-Bootdateien in wenigen Minuten erstellen und an die eigene Hardware anpassen.
  image:
    src: /logo.svg
    alt: QuickEFI
features:
  - icon:
      src: /icons/cpu.svg
    title: Hardwareerkennung
    details: Liest CPU, Mainboard, Grafikkarte, Soundkarte, Netzwerkkarte, Bluetooth, Datenträger und Displays aus, gibt Hinweise zur macOS-Kompatibilität und kann Hardwareberichte anderer Rechner importieren.
    link: /de/guide/hardware
    linkText: Hardwareinformationen anzeigen
  - icon:
      src: /icons/sliders.svg
    title: Einrichtungsassistent
    details: Empfiehlt Modell und Kexte nach Plattform, Plattform-Codename und macOS-Version; der einfache Modus reicht meist aus, im erweiterten Modus lassen sich alle Felder bearbeiten.
    link: /de/guide/wizard
    linkText: Assistent öffnen
  - icon:
      src: /icons/file-code.svg
    title: SSDT-Anpassung
    details: Basis-Patches werden je nach Plattform automatisch neu berechnet; ACPI-Tabellen des Rechners lassen sich extrahieren, mitgelieferte Tabellen und lokale AML importieren, und alles fließt in die finale EFI ein.
    link: /de/guide/ssdt
    linkText: Mehr zu SSDT
  - icon:
      src: /icons/usb.svg
    title: USB und EDID
    details: USB-Anschlüsse direkt auf der Seite auswählen und UTBMap.kext erzeugen; Display-EDID pro Anschluss injizieren und schwarze Bildschirme über HDMI/DP beheben.
    link: /de/guide/usb
    linkText: USB anpassen
  - icon:
      src: /icons/display.svg
    title: Designs
    details: Designs aus dem Design-Markt installieren, die per sha256 geprüft wurden, oder mit GoldenGate als Vorlage eine eigene OpenCore-Oberfläche erstellen.
    link: /de/guide/theme
    linkText: Designs verwalten
  - icon:
      src: /icons/package.svg
    title: Werkzeuge
    details: Images herunterladen und schreiben, OCLP-Patchquellen, OpenCore-/Kext-Ressourcen aktualisieren, ESP einbinden, EFI sichern und UEFI-Starteinträge verwalten.
    link: /de/guide/images
    linkText: Werkzeuge durchsuchen
---

## In drei Schritten zum Bootloader

<div class="home-steps">
  <a class="home-step" href="./guide/quick-start">
    <strong>1. Vorbereiten</strong>
    <span>Bestätigen Sie die BIOS-Einstellungen und die Zielversion von macOS und laden Sie das Installationspaket für Ihre Plattform herunter.</span>
  </a>
  <a class="home-step" href="./guide/workflow">
    <strong>2. Konfigurieren</strong>
    <span>Hardware erkennen und im Assistenten Plattform, Modell, Kexte, SSDT, USB und EDID auswählen.</span>
  </a>
  <a class="home-step" href="./guide/generate">
    <strong>3. Erstellen</strong>
    <span>Zuerst in einen Ordner ausgeben und prüfen, erst danach sichern und in die ESP-Partition schreiben.</span>
  </a>
</div>

## So arbeitet QuickEFI

- **Offline zuerst**: Hardwareerkennung, Konfigurationserstellung sowie SSDT- und EDID-Verarbeitung laufen vollständig lokal; Hardwareinformationen werden nicht hochgeladen.
- **Nachvollziehbarer Ablauf**: In jedem Schritt sehen Sie die Konfiguration, Kexte und Patches, die geschrieben werden; vor der Erstellung gibt es eine vollständige Zusammenfassung.
- **Rückholbare Ergebnisse**: Vor dem Schreiben in die ESP können Sie nach `EFI-backup-<Zeitstempel>` sichern; der Verlauf behält einen Konfigurations-Snapshot jeder Erstellung.
- **Am Upstream orientiert**: Übernimmt die Konfigurationsregeln von RapidEFI und den empfohlenen Ablauf von OpenCore/Dortania und hält OpenCore- und Kext-Ressourcen aktuell.
- **Open Source und kostenlos**: Veröffentlicht unter AGPL-3.0, ohne Werbung und ohne kostenpflichtige Funktionen.

::: warning Zuerst sichern
QuickEFI kann nicht garantieren, dass jeder Rechner macOS beim ersten Versuch startet. Das Ergebnis ist nur ein prüfbarer Ausgangspunkt: Bewahren Sie eine wiederherstellbare EFI und das Installationsmedium auf und sichern Sie wichtige Daten, bevor Sie auf einen Datenträger schreiben.
:::
