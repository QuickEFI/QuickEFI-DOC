# Compilation depuis les sources

QuickEFI est écrit en Flutter, l'application de bureau étant la cible principale. La CI utilise Flutter **3.41.9** (stable) ; il est conseillé d'utiliser la même version en développement local.

## Prérequis

| Élément | Exigence |
| --- | --- |
| Flutter | 3.41.x (la CI utilise 3.41.9) |
| Dart SDK | Fourni avec Flutter, `pubspec.yaml` exige `>=3.2.3 <4.0.0` |
| Windows | Visual Studio 2022 avec la charge de travail « Développement Desktop en C++ » |
| macOS | Xcode et CocoaPods |
| Linux | Dépendances de compilation GTK/Clang de la distribution concernée |

## Cloner et exécuter

```bash
git clone https://github.com/QuickEFI/QuickEFI.git
cd QuickEFI
flutter pub get

# Lancer
flutter run -d windows   # ou macos / linux
```

## Compilation de publication

```bash
flutter build windows --release
flutter build macos --release
flutter build linux --release
```

Emplacement des artefacts :

- Windows : `build/windows/x64/runner/Release/`
- macOS : `build/macos/Build/Products/Release/`
- Linux : `build/linux/x64/release/bundle/`

## Windows sans chaîne d'outils Visual Studio

Si la charge de travail « Développement Desktop en C++ » de Visual Studio n'est pas installée, vous pouvez utiliser le script du dépôt (NMake + CMake portable) :

```powershell
powershell -ExecutionPolicy Bypass -File tool\run_windows_debug.ps1 -BuildOnly
```

Après un `flutter clean`, exécutez d'abord `flutter build windows --debug` pour générer `windows/flutter/ephemeral/generated_config.cmake`, puis compilez avec le script.

## Validation

```bash
flutter analyze
flutter test
```

Avant de soumettre une contribution, assurez-vous au minimum que analyze et les tests concernés passent ; pour les modifications touchant l'application de bureau Windows, effectuez également une compilation Debug et un lancement réel pour vérification.

## Structure des répertoires

```text
lib/
├─ application/        coque de l'application, registre de navigation, état partagé de la génération
│  ├─ nav_registry.dart
│  └─ guide/guide_session.dart
├─ pages/
│  ├─ guide/           assistant de configuration, SSDT, USB, EDID, génération, thèmes
│  ├─ tools/           gestion des images, montage des partitions, gestion du démarrage
│  ├─ manual/          éléments de configuration EFI et éditeur avancé
│  ├─ hardware/        informations matériel et interface de compatibilité
│  └─ shared/          composants d'interface communs
├─ utils/
│  ├─ config/          modèle de configuration, moteur de règles, pipeline d'export
│  ├─ hardware/        collecte matérielle, génération et édition des SSDT
│  ├─ image/           index des images, téléchargement, énumération et écriture USB
│  ├─ storage/         énumération et montage de l'ESP, déploiement de l'EFI
│  ├─ theme/           installation et création des thèmes OpenCore
│  └─ update/          OpenCore/Kext/OCLP et ressources d'exécution
assets/
├─ acpi/               SSDT prédéfinis intégrés
├─ kexts/              archives Kext
├─ OpenCore/           fichiers de base du chargeur d'amorçage
├─ branding/           logo de marque (SVG/PNG)
└─ data/               modèles de plateforme, données de compatibilité, FAQ
tool/
├─ run_windows_debug.ps1
└─ generate_branding.py
```

## Site de documentation

Ce site de documentation utilise VitePress et se trouve dans un dépôt séparé, [QuickEFI/QuickEFI-DOC](https://github.com/QuickEFI/QuickEFI-DOC) :

```bash
git clone https://github.com/QuickEFI/QuickEFI-DOC.git
cd QuickEFI-DOC
npm install
npm run docs:dev      # aperçu local
npm run docs:build    # génération du site statique
```

Après un push sur `main`, GitHub Actions compile et déploie le site sur GitHub Pages.
