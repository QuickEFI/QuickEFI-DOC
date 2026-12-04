---
title: Änderungen
description: Versionshistorie von QuickEFI und dem Upstream-Projekt RapidEFI.
---

# Änderungen

> Diese Seite enthält die historischen Versionshinweise des Upstream-Projekts RapidEFI im Original; für die Änderungen von QuickEFI seit dem Fork sind die [GitHub Releases](https://github.com/QuickEFI/QuickEFI/releases) maßgeblich.


## RapidEFI-Pro-v5.0.0 (basierend auf OpenCore-v1.0.7) -- 2026-6-29

### Neue Funktionen

1. Unterstützung für ältere Plattformen der 3. Generation und älter sowie die Möglichkeit, die EFI automatisch zu konfigurieren.

2. Import von Hardwaredaten anderer Rechner: Hardwareberichte und ACPI-Tabellenverzeichnisse lassen sich per Drag and Drop oder über eine Auswahl einlesen, sodass auf einem anderen Computer eine EFI für den Zielrechner erzeugt werden kann.

3. Kategorisierte Anzeige der Konfigurationsoptionen: Boot-Argumente, optionale Kexte und optionale Einstellungen sind nach Zweck gruppiert und mit passenden Beschreibungen der Parameter und Funktionen ergänzt, damit sie schnell zu finden und auszuwählen sind.

4. Personalisierte Einstellungen für die automatische EFI-Konfiguration: Vor der Ausgabe lassen sich Zielversion von macOS, SMBIOS, Sound-Layout-ID, Above 4G Decoding, CPU-Typ, Plattformtyp und SSDT-Schema anpassen. CPU-Typ, Plattformtyp und Plattforminformationen werden standardmäßig aus der Hardwareerkennung übernommen; bei Abweichungen oder besonderer Hardware können sie manuell korrigiert werden, sodass Automatisierung und individuelle Konfiguration ausbalanciert bleiben.

5. Vollständige automatische SSDT-Anpassung mit integrierter SSDT-Toolchain: Plattform-Patches werden anhand der ACPI-Tabellen ausgewählt, individuelle SSDTs erzeugt und automatisch in die EFI übernommen.

6. Automatische Behandlung inkompatibler PCI-Geräte: Es lassen sich SSDTs zum Ausblenden von Geräten sowie passende Spoofing-SSDTs für Grafikkarten erzeugen, die vorgetäuscht werden müssen.

7. Anpassung der Intel-iGPU-Anschlüsse: Pro Framebuffer lassen sich con-Anschluss, Index, Bus ID und Anschlusstyp konfigurieren; gängige Referenzschemata stehen bereit.

8. SMBIOS-Einstellungen mit ausführlichen Erläuterungen: Der von jedem Modell unterstützte macOS-Bereich, passende Grafikoptionen und besondere Hinweise lassen sich einsehen.

9. Optionale Booter-Quirks-Konfiguration: Mehrere Lösungen für ein Hängenbleiben bei EB stehen bereit, einzelne Booter Quirks lassen sich auch manuell anpassen.

10. Treiber und SSDTs für die Microsoft-Surface-Serie, ACPI-Patches für HP sowie empfohlene SSDT-APIC-Patches für HEDT-Serverplattformen.

11. Der Parameter `ctrsmt=full` für die P-/E-Core-Zuweisung bei Hybrid-CPUs.

12. Eigenständiges Werkzeug „SSDT anpassen“ mit eigenem Einstieg in der Anleitung; es bietet kategorisierte Erläuterungen und Vorgehensweisen zu Plattform-Patches, Sound-Patches, Grafik-Spoofing, Geräteausblendung und Helligkeits-Patches.

### Verbesserungen

1. Verbessertes Zusammenspiel von macOS-Version und SMBIOS-Modell: Kompatible Modelle werden passend zum Ziel-macOS gefiltert und empfohlen; beim Wechsel des SMBIOS wird automatisch eine unterstützte Systemversion gewählt.

2. Erweiterter Umfang der automatischen Hardwarekonfiguration: CPU, Marke, Mainboard, iGPU, integrierte Netzwerkkarte, Speichercontroller und Bluetooth-Geräte werden automatisch konfiguriert.

3. Verbesserte Analyse und Darstellung der Hardwarekompatibilität: Hinweise zu Grafikkarten, mehreren Grafikkarten, Netzwerkkarten, WiFi, Bluetooth, Datenträgern, NVMe und Speichercontrollern wurden vervollständigt.

4. Verbesserte Erkennung und Konfigurationsregeln für AMD-Plattformen: Mainboard-Chipsätze, NVMe, iGPU und AMD-Legacy-Plattformen werden kompatibler behandelt.

5. Verbesserter Ablauf der SSDT-Anpassung: ACPI-Tabellen lassen sich unter Windows, macOS und Linux lesen; Empfehlungen für Plattform-Patches, Stapelverarbeitung und eine Anleitung zur Anpassung wurden ergänzt.

6. Verbessertes Zusammenspiel von WLAN-Karte und OCLP: Wenn Intel-, Broadcom- oder Atheros-WiFi einen Patch benötigt, werden Kexte, SIP, AMFI, Boot-Argumente und Kernel-Blocks automatisch behandelt; bei Auswahl von Qualcomm-WiFi wird der passende Bluetooth-Treiber automatisch zugeordnet.

7. Verbessertes Zusammenspiel der Kext-Abhängigkeiten: Bei der Auswahl einer Treiberkombination werden benötigte Untertreiber und zugehörige Abhängigkeiten automatisch ergänzt, sodass weniger Einträge vergessen oder doppelt gewählt werden.

8. Verbesserte erweiterte Konfiguration der Intel-iGPU: Anschlussanpassung, EDID-Injektion sowie Optionen für HDMI-Blackscreen und Anschlussreparatur bleiben verknüpft.

9. Verbesserte Sound- und ACPI-Konfiguration: Die Sound-Layout-ID lässt sich wählen, zusätzlich gibt es einen Einstieg für den HPET-IRQ-Patch.

10. Verbesserter Ausgabeprozess der automatischen EFI-Konfiguration: Fortschritt und Protokoll werden angezeigt, nach Abschluss lässt sich das EFI-Verzeichnis direkt öffnen.

11. Verbesserter Verlauf und Ablauf der EFI-Nachbearbeitung: Konfigurationen beeinflussen sich weniger gegenseitig, was das Weiterbearbeiten und erneute Exportieren erleichtert.

12. Verbessertes Zusammenspiel der CPU-Frequenzsteuerung bei Intel-Plattformen ab der 12. Generation: Bei Auswahl des Modells MacPro7,1 werden CPUFriend und CPUFriendDataProvider automatisch empfohlen.


## RapidEFI-v4.1.0 (basierend auf OpenCore-v1.0.6) -- 2025-10-19

- 1. Wichtiger Hinweis: Aus urheberrechtlichen Gründen wurden die Kexte NootedRed.kext und NootRX.kext entfernt (Nutzer von AMD-Ryzen-iGPUs müssen sie selbst hinzufügen, sehr wichtig!!!)
  
    - Wenn Sie Hilfe benötigen, siehe [Hilfehinweise](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)

- 2. Aktualisierung auf die neueste Entwicklungsversion OC 1.0.6 (die Basiskexte des Werkzeugs wurden ebenfalls aktualisiert)

- 3. Neuer Bereich für die dGPU-Konfiguration, um benötigte Boot-Argumente und optionale Kexte für bestimmte Grafikkarten schneller zu finden

- 4. Neuer Bereich für die Bluetooth-Konfiguration mit gängigen Bluetooth-Typen (einschließlich Qualcomm-Bluetooth); Bluetooth-Treiber lassen sich separat konfigurieren

- 5. Neu: [Sonstige Korrekturen] -> [UEFI-Konfiguration], behebt die fehlende Anzeige der OpenCore-Bootoberfläche auf einigen Plattformen

- 6. Neu: [Sonstige Korrekturen] -> [Kernel-Konfiguration] -> Option zum Deaktivieren der Energieverwaltung, behebt Startabstürze durch die Energieverwaltung auf einigen Plattformen

- 7. Neu: [WiFi-Treiber] -> benötigte WiFi-Treiber für USB-WiFi

- 8. Anpassung der Kategorie [Intel WiFi] mit optionalem itlwm.kext (hauptsächlich für macOS Tahoe 26)

- 9. Anpassung der Kategorie [Broadcom WiFi], unterstützt ältere Broadcom-WLAN-Karten wie BCM4331 und BCM43224

- 10. Anpassung der [Qualcomm-WiFi]-Treiber: Passend zur gewählten macOS-Version wird automatisch der richtige Treiber ergänzt, unterstützt von macOS Mojave 10.14 bis macOS Sequoia 15

- 11. Neuer Treiber apfs_aligned.efi (wird bei Auswahl von Tahoe 26 automatisch ergänzt); behebt auf einigen Plattformen nach der Installation von macOS Tahoe 26 ein falsches Anmeldepasswort, das durch die automatische Aktivierung von FileVault entsteht

- 12. Bereich Boot-Argumente: einige gängige Parameter ergänzt, Oberfläche angepasst, Parameter und Hilfetexte werden gemeinsam angezeigt

- 13. Optionale Kexte: Oberfläche angepasst, Parameter und Kext-Hilfetexte werden gemeinsam angezeigt
    
- 14. Bereich iGPU-Konfiguration: verbesserte Display-EDID, die aktuelle EDID wird automatisch injiziert

- 15. Bereich spezielle Mainboards: Optionen für B150- und B250-OEM-Mainboards ergänzt

- 16. Neue Kurzanleitung zu „macOS Tahoe 26“

- 17. Weitere Verbesserungen und Korrekturen bekannter Probleme

## RapidEFI-v4.0.0 (basierend auf OpenCore-v1.0.5) -- 2025-7-19

- 1. Wichtiger Hinweis: Aus urheberrechtlichen Gründen wurden die Kexte NootedRed.kext und NootRX.kext entfernt (sie müssen selbst hinzugefügt werden)!!!
  
    - Wenn Sie Hilfe benötigen, siehe [Hilfehinweise](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)

- 2. Anpassung an macOS Tahoe 26, OpenCore auf die neueste stabile Version 1.0.5 aktualisiert, Kexte synchron aktualisiert
  
   - USBInjectAll-v1.0, Anpassung an macOS Tahoe 26

   - USBToolBox auf 1.2.0, Anpassung an macOS Tahoe 26

- 3. Aktualisierung auf die layout-id-Datenbank von AppleALC 1.9.5

- 4. Fehler bei der ID-Berechnung der iGPU der 10. Generation auf dem Desktop behoben

- 5. Verbesserung des kleinen Hardwareerkennungswerkzeugs (hdinfo-v0.5.exe)
     - Unterstützt die Erkennung der meisten Soundkartenmodelle für Hackintoshs und die Inkompatibilitätsprüfung einiger NVMe-SSDs (inkompatible Geräte werden rot markiert); unterstützt das Auslesen der ACPI- und PCI-Pfade von PCI-Geräten sowie der Display-EDID.
     - Prüfung und Empfehlungen zu gängigen BIOS-Grundeinstellungen für Hackintoshs (Secure Boot, CSM, Resizable BAR, Above 4G Decoding, AHCI); bei Bedarf kann das Werkzeug separat heruntergeladen werden        
- 6. Weitere Verbesserungen und Korrekturen


<img width="899" alt="edid" src="https://github.com/user-attachments/assets/9e2cc47c-b841-4d34-b4b0-bd036e2b418c" />

<img width="941" alt="hardware-1" src="https://github.com/user-attachments/assets/e2b6f730-47c0-403e-8bbe-d98d5a15cf76" />

## RapidEFI-v3.9.0 (basierend auf OpenCore-v1.0.4) -- 2025-3-30

- 1. Wichtiger Hinweis: Aus urheberrechtlichen Gründen wurden die Kexte NootedRed.kext und NootRX.kext entfernt (sie müssen selbst hinzugefügt werden)!!!
  
    - Wenn Sie Hilfe benötigen, siehe [Hilfehinweise](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
- 2. Neue Eingabemaske für die Display-EDID; die Daten können manuell in ein Textfeld eingegeben oder eingefügt werden
- 3. Neuer Bereich „Werkzeuge und Anleitungen“ - „OCLP-X-Patches“ mit einer speziell angepassten OCLP-Anleitung (unterstützt Intel-WiFi-Patches)
    - Klicken Sie hier: [OpenCore Legacy Patcher, angepasste Version von JeoJay](https://github.com/JeoJay127/OCLP-X/releases), um das angepasste OpenCore-Patcher.pkg herunterzuladen
    
- 4. Hardwareerkennungsdatenbank weitergeführt und verbessert: bessere Erkennung unterschiedlicher Hardware, genauere Kompatibilitätsprüfung, automatische Kext-Hinweise für kabelgebundene Netzwerkkarten
- 5. Verbesserung des kleinen Hardwareerkennungswerkzeugs (hdinfo-v0.4.exe)
     - Unterstützt die Erkennung der meisten Soundkartenmodelle für Hackintoshs und die Inkompatibilitätsprüfung einiger NVMe-SSDs (inkompatible Geräte werden rot markiert); unterstützt das Auslesen der ACPI- und PCI-Pfade von PCI-Geräten sowie der Display-EDID.
     -  Prüfung und Empfehlungen zu gängigen BIOS-Grundeinstellungen für Hackintoshs (Secure Boot, CSM, Resizable BAR, Above 4G Decoding, AHCI); bei Bedarf kann das Werkzeug separat heruntergeladen werden        
- 6. Weitere Verbesserungen und Korrekturen


<img width="899" alt="edid" src="https://github.com/user-attachments/assets/9e2cc47c-b841-4d34-b4b0-bd036e2b418c" />

<img width="941" alt="hardware-1" src="https://github.com/user-attachments/assets/e2b6f730-47c0-403e-8bbe-d98d5a15cf76" />


## RapidEFI-v3.8.0 (basierend auf OpenCore-v1.0.4) -- 2025-3-9

- 1. Wichtiger Hinweis: Aus urheberrechtlichen Gründen wurden die Kexte NootedRed.kext und NootRX.kext entfernt (sie müssen selbst hinzugefügt werden)!!!
  
    - Wenn Sie Hilfe benötigen, siehe [Hilfehinweise](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
- 2. Aktualisierung auf die Release-Version OpenCore-v1.0.4. Kexte synchron aktualisiert, AppleALC-Layout-Datenbank aktualisiert
- 3. Verbesserung des kleinen Hardwareerkennungswerkzeugs (hdinfo-v0.3.exe)
     - Unterstützt die Erkennung der meisten Soundkartenmodelle für Hackintoshs und die Inkompatibilitätsprüfung einiger NVMe-SSDs (inkompatible Geräte werden rot markiert); unterstützt das Auslesen der ACPI- und PCI-Pfade von PCI-Geräten sowie der Display-EDID.
     -  Prüfung und Empfehlungen zu gängigen BIOS-Grundeinstellungen für Hackintoshs (Secure Boot, CSM, Resizable BAR, Above 4G Decode, AHCI); bei Bedarf kann das Werkzeug separat heruntergeladen werden        
- 4. Weitere Verbesserungen und Korrekturen

<img width="757" alt="hackinfo-1" src="https://github.com/user-attachments/assets/2220a11e-c51d-414d-8f95-8ccc70d2b4a4" />

<img width="796" alt="hackinfo-2" src="https://github.com/user-attachments/assets/ff6b7e68-216b-40ec-9071-7aaaa182790d" />

## RapidEFI-v3.7.0 (basierend auf OpenCore-v1.0.3) -- 2025-3-2

- 1. Wichtiger Hinweis: Aus urheberrechtlichen Gründen wurden die Kexte NootedRed.kext und NootRX.kext entfernt (sie müssen selbst hinzugefügt werden)!!!
  
    - Wenn Sie Hilfe benötigen, siehe [Hilfehinweise](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)

- 2. Das kleine Hardwareerkennungswerkzeug (hdinfo-v0.2.exe) wurde verbessert und unterstützt das Auslesen der ACPI- und PCI-Pfade von PCI-Geräten sowie der Display-EDID.
     Prüfung und Empfehlungen zu gängigen BIOS-Grundeinstellungen für Hackintoshs (Secure Boot, CSM, Resizable BAR, Above 4G Decode, AHCI); bei Bedarf kann das Werkzeug separat heruntergeladen werden
- 3. Unterstützt die Erkennung der meisten Soundkartenmodelle für Hackintoshs und die Inkompatibilitätsprüfung einiger NVMe-SSDs (inkompatible Geräte werden rot markiert)          
- 4. Das Rapid-Werkzeug integriert hdinfo-v0.2.exe zur Hardwareerkennung
- 5. Einige Kext-Aktualisierungen und Fehlerkorrekturen
- 6. Weitere Verbesserungen und Korrekturen

<img width="757" alt="hackinfo-1" src="https://github.com/user-attachments/assets/2220a11e-c51d-414d-8f95-8ccc70d2b4a4" />

<img width="796" alt="hackinfo-2" src="https://github.com/user-attachments/assets/ff6b7e68-216b-40ec-9071-7aaaa182790d" />


## RapidEFI-v3.6.0 (basierend auf OpenCore-v1.0.3) -- 2025-1-27

- 1. Wichtiger Hinweis: Aus urheberrechtlichen Gründen wurden die Kexte NootedRed.kext und NootRX.kext entfernt (sie müssen selbst hinzugefügt werden)!!!
  
    - Wenn Sie Hilfe benötigen, siehe [Hilfehinweise](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
  
- 2. ACPI-Patch zur Behebung von IRQ-Konflikten der Soundkarte ergänzt (der SSDT-HPET-Satz und die zugehörigen Patches sind nicht mehr nötig)

- 3. AMFIPass.kext ist nicht mehr an das Boot-Argument amfi=0x80 gekoppelt; AMFIPass.kext wird nicht mehr standardmäßig hinzugefügt, Details unter [Optionale Kexte]

- 4. Problem behoben, dass das Abwählen der Boot-Argumente amfi=0x80 und ipc_control_port_options=0 keine Wirkung hatte

- 5. Fehlerhafte Plattform-ID beim Spoofing der HD530-iGPU (6. Generation Desktop) als HD620 behoben

- 6. Erweiterte Hardwareerkennung: ACPI- und PCI-Pfade von PCI-Geräten sowie Display-EDID werden unterstützt (derzeit als separates Hardwareerkennungswerkzeug ausgelagert, noch nicht in RapidEFI integriert)

- 7. Weitere Verbesserungen und Korrekturen

## RapidEFI-v3.5.0 (basierend auf OpenCore-v1.0.3) -- 2024-12-15

- 1. Wichtiger Hinweis: Aus urheberrechtlichen Gründen wurden die Kexte NootedRed.kext und NootRX.kext entfernt (sie müssen selbst hinzugefügt werden)!!!
  
    - Wenn Sie Hilfe benötigen, siehe [Hilfehinweise](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
  
- 2. Fehler behoben, dass beim erneuten Export der EFI über [EFI nachbearbeiten] die vorgetäuschte CPU-ID verloren ging

- 3. Unterstützung der Intel-Plattform der 15. Generation (Arrow Lake) Ultra ergänzt
   
  - Es wird dringend empfohlen, mit SSDTTime eigene Tabellen zu extrahieren (RTCAWAC, EC, USBX, PLUG, SBUS) und alle vorgefertigten SSDTs im ACPI-Verzeichnis der vom Werkzeug erzeugten EFI zu ersetzen !!!

- 4. Weitere Verbesserungen und Korrekturen


## RapidEFI-v3.4.0 (basierend auf OpenCore-v1.0.3) -- 2024-12-8

- 1. Wichtiger Hinweis: Aus urheberrechtlichen Gründen wurden die Kexte NootedRed.kext und NootRX.kext entfernt (sie müssen selbst hinzugefügt werden)!!!
  
    - Wenn Sie Hilfe benötigen, siehe [Hilfehinweise](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
  
- 2. OpenCore auf die neueste Version 1.0.3 aktualisiert, Kexte synchron aktualisiert

- 3. Aktualisierung auf die layout-id-Datenbank von AppleALC 1.9.3

- 4. Weitere Verbesserungen und Korrekturen

## RapidEFI-v3.3.0 (basierend auf OpenCore-v1.0.2) -- 2024-11-18

- 1. Wichtiger Hinweis: Aus urheberrechtlichen Gründen wurden die Kexte NootedRed.kext und NootRX.kext entfernt (sie müssen selbst hinzugefügt werden)!!!
  
    - Wenn Sie Hilfe benötigen, siehe [Hilfehinweise](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
  
- 2. Problem behoben, dass die Windows-Version beim Beenden hängen blieb oder langsam beendete

- 3. Fehlende Binärdateien einzelner Kexte behoben

 - 4. Weitere Verbesserungen und Korrekturen

## RapidEFI-v3.2.0 (basierend auf OpenCore-v1.0.2) -- 2024-11-5

- 1. Wichtiger Hinweis: Aus urheberrechtlichen Gründen wurden die Kexte NootedRed.kext und NootRX.kext entfernt (sie müssen selbst hinzugefügt werden)!!!

- 2. Aktualisierung auf die layout-id-Datenbank von AppleALC 1.9.2 (AppleALC 1.9.3 speziell für AMD Ryzen, behebt Soundprobleme)

- 3. Intel-WiFi-Unterstützung für Sequoia 15 ergänzt (nach dem Aktivieren genügt es, im System mit der Intel-Spezialversion 2.1.x von OCLP zu patchen und neu zu starten)

- 4. Die Logik zum Hinzufügen des NootRX-Treibers wurde an die Aktualisierungen des Autors angepasst: Beim Aktivieren dieses Treibers wird WhateverGreen.kext nicht mehr standardmäßig hinzugefügt

- 5. Bei Auswahl des Modells MacPro7,1 kann bei Navi-Grafikkarten ohne Treiberbedarf auf WhateverGreen.kext verzichtet werden, um schwarze Bildschirme zu reduzieren

- 6. Designpakete wurden verkleinert (das komprimierte EFI-Paket inklusive Design ist auf etwa 6 MB geschrumpft)

 - 7. Weitere Verbesserungen und Korrekturen


## RapidEFI-v3.1.0 (basierend auf OpenCore-v1.0.1) -- 2024-9-1

- 1. Wichtiger Hinweis: Aus urheberrechtlichen Gründen wurden die Kexte NootedRed.kext und NootRX.kext entfernt (sie müssen selbst hinzugefügt werden)!!!

- 2. Aktualisierung auf die layout-id-Datenbank von AppleALC 1.9.1

- 3. Korrekturen bekannter Probleme

   - Konfigurationsproblem mit BrcmBluetoothInjector.kext für Broadcom-WLAN-Karten unter Big Sur 11 behoben
   - hfs-Konfigurationsproblem bei Celeron- oder Pentium-Prozessoren behoben
   - Weitere Verbesserungen und Korrekturen

## RapidEFI-v3.0.0 (basierend auf OpenCore-v1.0.1, aktuelle Version) -- 2024-8-13

- 1. Wichtiger Hinweis: Aus urheberrechtlichen Gründen wurden die Kexte NootedRed.kext und NootRX.kext entfernt (sie müssen selbst hinzugefügt werden)!!!

- 2. EFI nachbearbeiten – erneutes Bearbeiten der EFI
   
   - Die EFI lässt sich über einfache grafische Häkchen erneut bearbeiten

- 3. Verlauf – bei jeder EFI-Erstellung wird ein Verlaufseintrag angelegt

   - Über den Verlauf lässt sich erneut bearbeiten, ein Merker umbenennen oder exportieren

- 4. Vollständig überarbeitete Oberfläche
  
  - Unterstützt den dunklen Modus

  - Wechsel der Designfarben innerhalb der Anwendung

  - Wechsel der Schriftart innerhalb der Anwendung

- 5. Korrekturen bekannter Probleme

## RapidEFI-v2.3.0 (basierend auf OpenCore-v1.0.0) -- 2024-6-25

- 1. Wichtiger Hinweis: Aus urheberrechtlichen Gründen wurden die Kexte NootedRed.kext und NootRX.kext entfernt und alle zugehörigen Funktionen gelöscht

- 2. Unterstützung für das neueste macOS Sequoia 15 aktualisiert

- 3. Kext-Aktualisierungen

   - Lilu.kext 1.6.8, unterstützt macOS Sequoia 15 (Boot-Argument -lilubetaall nicht mehr nötig)

   - Intel WiFi auf die stabile Version 2.3 aktualisiert
   
   - AppleIGC aktualisiert, unterstützt macOS Sequoia 15

- 4. AMD-Vanilla-Patches aktualisiert, unterstützen nun das neueste macOS Sequoia 15

- 5. Korrekturen bekannter Probleme


## RapidEFI-v2.2.0 (basierend auf OpenCore-v1.0.0) -- 2024-5-17

- 1. OpenCore auf die stabile Version 1.0.0 aktualisiert

- 2. Intel-WiFi-Treiber angepasst: Treiber werden passend zur macOS-Version ausgewählt (nicht mehr standardmäßig mehrere WiFi-Treiber eingebunden, geringere Größe)

- 3. Markenbereich um Chrome ergänzt (besonders bei ChromeBooks zu beachten, Aktivierung dringend empfohlen)

- 4. Aktualisierte layout-id-Tabelle von AppleALC (2024-05-10 v1.9.0)


## RapidEFI-v2.1.0 (basierend auf OpenCore-v0.9.9) -- 2024-5-5

- 1. Der EFI-Ordner wird direkt ausgegeben, keine standardmäßige ZIP-Komprimierung mehr (die Ausgabe ist über 100 % schneller, meist etwa 3 Sekunden, besonders spürbar bei älteren Rechnern)

- 2. Aktualisierte layout-id-Tabelle von AppleALC

- 3. Boot-Argumente für den Framebuffer ergänzt, die die iGPU der 10. Generation (Ice Lake) möglicherweise benötigt

- 4. Erweiterte Anschlüsse für die iGPU ergänzt

    - bietet mehr notwendige oder optionale Parameter für iGPUs der 6. bis 10. Generation

    - bietet Parameter gegen schwarze HDMI-Bildschirme bei Mainboards der 400er-Serie und darunter für iGPUs der 8. bis 10. Generation

    - bietet zusätzliche EDID-Injektionsparameter für Mainboards der 500er-Serie der 10. Generation (eigene Display-EDID injizieren, um schwarze HDMI-Bildschirme zu beheben)

- 5. Korrekturen bekannter Probleme

     - Spoofing der CPU bei Pentium und Celeron der 4. Generation korrigiert 

     - Benötigte Spoofing-ID für die Comet-Lake-CPU U62 der 10. Generation ergänzt 

     - Doppelte Treiber gleichen Typs unter [Notebook-Treiber] behoben



## RapidEFI-v2.0.0 (basierend auf OpenCore-v0.9.9)  -- 2024-3-16

- 1. Aktualisierung auf OpenCore 0.9.9

- 2. Hardwareerkennung als Referenz ergänzt

- 3. Intel-WiFi-Treiber auf den neuesten Stand 14.4 aktualisiert und mit älteren Systemen kompatibel. Da gleichzeitig Treiber für ältere Systeme eingebunden werden, wächst die EFI nach dem Hinzufügen der Intel-Treiber stark an! 

- 4. Broadcom-WiFi-Treiber aktualisiert, unterstützt das neueste 14.4 (Hinweis: Bei allen 14.x-Systemen benötigt Broadcom-WiFi einen OCLP-Patch, um zu funktionieren)

## RapidEFI-v1.3.0 (basierend auf OpenCore-v0.9.8)  -- 2024-2-6

- 1. Basierend auf OpenCore 0.9.8
