# Aus Quellcode bauen

QuickEFI ist in Flutter geschrieben, Hauptziel ist der Desktop. Die CI verwendet fest Flutter **3.41.9** (stable); für die lokale Entwicklung empfiehlt sich dieselbe Version.

## Voraussetzungen

| Komponente | Anforderung |
| --- | --- |
| Flutter | 3.41.x (CI verwendet 3.41.9) |
| Dart SDK | Wird mit Flutter geliefert, `pubspec.yaml` verlangt `>=3.2.3 <4.0.0` |
| Windows | Visual Studio 2022 mit „Desktopentwicklung mit C++“ |
| macOS | Xcode und CocoaPods |
| Linux | GTK-/Clang-Build-Abhängigkeiten der jeweiligen Distribution |

## Klonen und ausführen

```bash
git clone https://github.com/QuickEFI/QuickEFI.git
cd QuickEFI
flutter pub get

# Ausführen
flutter run -d windows   # oder macos / linux
```

## Release-Build

```bash
flutter build windows --release
flutter build macos --release
flutter build linux --release
```

Speicherorte der Artefakte:

- Windows: `build/windows/x64/runner/Release/`
- macOS: `build/macos/Build/Products/Release/`
- Linux: `build/linux/x64/release/bundle/`

## Windows ohne Visual-Studio-Toolchain

Wenn die Arbeitslast „Desktopentwicklung mit C++“ von Visual Studio nicht installiert ist, kann das Skript im Repository verwendet werden (NMake + portables CMake):

```powershell
powershell -ExecutionPolicy Bypass -File tool\run_windows_debug.ps1 -BuildOnly
```

Nach `flutter clean` muss zuerst einmal `flutter build windows --debug` ausgeführt werden, um `windows/flutter/ephemeral/generated_config.cmake` zu erzeugen; danach kann mit dem Skript gebaut werden.

## Prüfung

```bash
flutter analyze
flutter test
```

Vor einem Commit sollten mindestens analyze und die relevanten Tests durchlaufen; bei Änderungen an der Windows-Desktop-Variante ist zusätzlich ein Debug-Build mit tatsächlichem Start und Prüfung erforderlich.

## Verzeichnisstruktur

```text
lib/
├─ application/        App-Shell, Navigationsregister, gemeinsamer Status von Bootloader erstellen
│  ├─ nav_registry.dart
│  └─ guide/guide_session.dart
├─ pages/
│  ├─ guide/           Einrichtungsassistent, SSDT, USB, EDID, Bootloader erstellen, Designs
│  ├─ tools/           Installationsmedien, Partitionen einbinden, Starteinträge
│  ├─ manual/          EFI-Konfigurationsoptionen und erweiterter Editor
│  ├─ hardware/        Hardwareinformationen und Kompatibilitätsoberfläche
│  └─ shared/          Einheitliche UI-Komponenten
├─ utils/
│  ├─ config/          Konfigurationsmodell, Regel-Engine, Export-Pipeline
│  ├─ hardware/        Hardwareerfassung, SSDT-Erzeugung und -Bearbeitung
│  ├─ image/           Image-Index, Download, USB-Auflistung und Schreiben
│  ├─ storage/         ESP-Auflistung/-Einbindung und EFI-Bereitstellung
│  ├─ theme/           Installation und Erstellung von OpenCore-Designs
│  └─ update/          OpenCore/Kext/OCLP und Laufzeitressourcen
assets/
├─ acpi/               integrierte SSDT-Vorlagen
├─ kexts/              Kext-Archive
├─ OpenCore/           Basisdateien des Bootloaders
├─ branding/           Marken-Logo (SVG/PNG)
└─ data/               Plattformvorlagen, Kompatibilitätsdaten, FAQ
tool/
├─ run_windows_debug.ps1
└─ generate_branding.py
```

## Dokumentationsseite

Diese Dokumentationsseite verwendet VitePress und liegt separat in [QuickEFI/QuickEFI-DOC](https://github.com/QuickEFI/QuickEFI-DOC):

```bash
git clone https://github.com/QuickEFI/QuickEFI-DOC.git
cd QuickEFI-DOC
npm install
npm run docs:dev      # lokale Vorschau
npm run docs:build    # statische Seite erzeugen
```

Nach einem Push auf `main` wird sie über GitHub Actions gebaut und auf GitHub Pages bereitgestellt.
