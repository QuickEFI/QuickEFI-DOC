# Compilazione dai sorgenti

QuickEFI è scritto in Flutter e ha come obiettivo principale l'applicazione desktop. La CI usa Flutter **3.41.9** (stable) in modo fisso; per lo sviluppo locale è consigliabile usare la stessa versione.

## Requisiti dell'ambiente

| Elemento | Requisito |
| --- | --- |
| Flutter | 3.41.x (la CI usa 3.41.9) |
| Dart SDK | Fornito con Flutter, `pubspec.yaml` richiede `>=3.2.3 <4.0.0` |
| Windows | Visual Studio 2022, con «Sviluppo desktop con C++» selezionato |
| macOS | Xcode e CocoaPods |
| Linux | Dipendenze di build GTK/Clang della distribuzione in uso |

## Clonazione ed esecuzione

```bash
git clone https://github.com/QuickEFI/QuickEFI.git
cd QuickEFI
flutter pub get

# esecuzione
flutter run -d windows   # oppure macos / linux
```

## Build di rilascio

```bash
flutter build windows --release
flutter build macos --release
flutter build linux --release
```

Posizione degli artefatti:

- Windows: `build/windows/x64/runner/Release/`
- macOS: `build/macos/Build/Products/Release/`
- Linux: `build/linux/x64/release/bundle/`

## Windows senza toolchain di Visual Studio

Se non è installato il carico di lavoro «Sviluppo desktop con C++» di Visual Studio, puoi usare gli script del repository (NMake + CMake portatile):

```powershell
powershell -ExecutionPolicy Bypass -File tool\run_windows_debug.ps1 -BuildOnly
```

Dopo aver eseguito `flutter clean` è necessario lanciare prima una volta `flutter build windows --debug` per generare `windows/flutter/ephemeral/generated_config.cmake`, poi si può compilare con lo script.

## Verifica

```bash
flutter analyze
flutter test
```

Prima di inviare una modifica assicurati almeno che analyze e i test interessati passino; per le modifiche all'applicazione desktop Windows è inoltre necessario completare una build Debug e avviarla realmente per un controllo.

## Struttura delle directory

```text
lib/
├─ application/        shell dell'applicazione, registro di navigazione, stato condiviso della generazione avvio
│  ├─ nav_registry.dart
│  └─ guide/guide_session.dart
├─ pages/
│  ├─ guide/           assistente di configurazione, SSDT, USB, EDID, generazione avvio, temi
│  ├─ tools/           gestione immagini, montaggio partizioni, gestione avvio
│  ├─ manual/          voci di configurazione EFI ed editor avanzato
│  ├─ hardware/        informazioni hardware e interfaccia di compatibilità
│  └─ shared/          componenti UI comuni
├─ utils/
│  ├─ config/          modello di configurazione, motore di regole, pipeline di esportazione
│  ├─ hardware/        raccolta hardware, generazione e modifica degli SSDT
│  ├─ image/           indice delle immagini, download, enumerazione e scrittura USB
│  ├─ storage/         enumerazione/montaggio dell'ESP e distribuzione dell'EFI
│  ├─ theme/           installazione e creazione dei temi OpenCore
│  └─ update/          OpenCore/Kext/OCLP e risorse di runtime
assets/
├─ acpi/               SSDT predefiniti integrati
├─ kexts/              archivi Kext
├─ OpenCore/           file di base del bootloader
├─ branding/           logo del marchio (SVG/PNG)
└─ data/               modelli di piattaforma, dati di compatibilità, FAQ
tool/
├─ run_windows_debug.ps1
└─ generate_branding.py
```

## Sito della documentazione

Questo sito di documentazione usa VitePress ed è conservato separatamente in [QuickEFI/QuickEFI-DOC](https://github.com/QuickEFI/QuickEFI-DOC):

```bash
git clone https://github.com/QuickEFI/QuickEFI-DOC.git
cd QuickEFI-DOC
npm install
npm run docs:dev      # anteprima locale
npm run docs:build    # genera il sito statico
```

Dopo il push su `main`, GitHub Actions compila e distribuisce il sito su GitHub Pages.
