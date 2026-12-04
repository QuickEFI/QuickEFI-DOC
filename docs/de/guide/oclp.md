# OCLP-Patches

Der OpenCore Legacy Patcher (OCLP) ermöglicht es älteren Modellen oder nicht unterstützter neuer Hardware, unter neueren macOS-Versionen Funktionen wiederherzustellen. QuickEFI bereitet die OCLP-Ressourcen und die Konfiguration vor; der Patch selbst muss in macOS mit OCLP ausgeführt werden.

## Funktionen der Seite

- OCLP-Zweige und die jeweils passende KDK-Version auflisten;
- einen eigenen OCLP-Index konfigurieren;
- ein GitHub-Beschleunigungspräfix konfigurieren;
- Versionshinweise und Download-Einstiege ansehen.

## Wann OCLP benötigt wird

- eine ältere Intel-iGPU verliert unter einem neuen System die Hardwarebeschleunigung;
- einige Broadcom-/Intel-WLAN-Karten benötigen einen Root-Patch, um ihre Funktion wiederzuerlangen;
- ältere Modelle müssen die Modellprüfung überspringen oder den Grafiktreiber wiederherstellen;
- das KDK-Schema von OCLP wird verwendet, um Metal-Funktionen zu behandeln.

Wird im Einrichtungsassistenten ein WiFi-Schema gewählt, das OCLP benötigt, werden die zugehörigen Kexte, SIP, AMFI, Boot-Argumente und Kernel-Blocks verknüpft. Diese Einstellungen bereiten nur den Patch vor und ersetzen OCLP selbst nicht.

## Empfohlener Ablauf

1. In QuickEFI die Konfiguration zu Plattform sowie WiFi und Grafik abschließen und die EFI erzeugen;
2. macOS installieren und prüfen, ob das System startet;
3. in macOS die passende OCLP-Version herunterladen und ausführen;
4. die Root-Patches nach der Anleitung von OCLP installieren;
5. nach einem Neustart Grafikbeschleunigung, WiFi, Bluetooth und weitere Funktionen prüfen.

::: warning Erst startfähig machen, dann patchen
Führen Sie die OCLP-Patches nicht aus, solange keine startfähige EFI vorhanden ist. Die Patches verändern das Systemvolume; bei Problemen muss ein Rollback oder eine Neuinstallation möglich sein.
:::

## Eigener Index

Unter Einstellungen → „Ressourcenquellen“ kann eine OCLP-Index-URL im JSON-Format (`schema = 1`) konfiguriert werden:

```json
{
  "schema": 1,
  "tools": [
    {
      "name": "OpenCore-Legacy-Patcher",
      "version": "2.4.1",
      "download": "https://example.com/oclp.zip",
      "notes": "eigener Mirror"
    }
  ]
}
```

Akzeptiert werden auch die Arrays `oclp` / `items` sowie die Felder `url` / `downloadUrl`. Die Einträge werden zusammen mit der GitHub-Release-Liste angezeigt.

## Weiterführende Links

- [OpenCore-Legacy-Patcher](https://github.com/dortania/OpenCore-Legacy-Patcher)
- [OCLP-Dokumentation](https://dortania.github.io/OpenCore-Legacy-Patcher/)
