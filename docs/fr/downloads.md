---
title: Télécharger QuickEFI
description: Téléchargez QuickEFI pour Windows, macOS et Linux, avec la configuration requise et les étapes d’installation.
---

# Télécharger QuickEFI

QuickEFI est un outil gratuit et hors ligne de configuration du bootloader OpenCore. Les paquets de bureau sont compilés depuis les sources par GitHub Actions et ne contiennent aucune image d’installation macOS.

## Version stable

Les versions officielles sont publiées sur GitHub Releases. Choisissez l’archive correspondant à votre plateforme :

| Plateforme | Architecture | Fichier | Téléchargement |
| --- | --- | --- | --- |
| Windows | x64 | `QuickEFI-Windows-x64.zip` | [Télécharger](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-Windows-x64.zip) |
| macOS | Universal (Intel / Apple Silicon) | `QuickEFI-macOS-universal.zip` | [Télécharger](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-macOS-universal.zip) |
| Linux | x64 | `QuickEFI-Linux-x64.tar.gz` | [Télécharger](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-Linux-x64.tar.gz) |

> Les liens directs pointent vers la dernière version stable. En cas de 404, choisissez le build manuellement sur [Releases](https://github.com/QuickEFI/QuickEFI/releases).

## Versions bêta

Chaque envoi sur la branche main reconstruit la version `beta`. Elle contient les dernières modifications et peut être instable ; revenez à la version stable avant de signaler un problème.

[Télécharger la version bêta](https://github.com/QuickEFI/QuickEFI/releases/tag/beta)

## Configuration requise

- **Windows** : Windows 10 1809 ou ultérieur, ou Windows 11, x64.
- **macOS** : macOS 10.15 Catalina ou ultérieur, Intel et Apple Silicon.
- **Linux** : bureau x64 avec GTK 3 (préinstallé sur la plupart des distributions).
- De l’espace disque supplémentaire est nécessaire pour générer les dossiers EFI, télécharger les images et écrire les clés USB.

::: info Prise en charge par plateforme
Windows est la plateforme la plus testée. macOS et Linux permettent la configuration et la génération d’EFI, mais les opérations de partition et l’analyse des ports USB n’ont pas été validées entièrement sur matériel réel. Pour travailler sur l’ESP, écrire une clé USB ou scanner les ports USB locaux, préférez Windows.
:::

## Installation

### Windows

1. Décompressez `QuickEFI-Windows-x64.zip`.
2. Lancez `quickefi.exe`. Si SmartScreen apparaît au premier démarrage, choisissez « Informations complémentaires → Exécuter quand même ».

### macOS

1. Décompressez `QuickEFI-macOS-universal.zip` et glissez `QuickEFI.app` dans Applications.
2. Si Gatekeeper bloque le premier lancement, faites un clic droit sur l’application puis « Ouvrir », ou autorisez-la dans « Réglages Système → Confidentialité et sécurité ».

### Linux

```bash
mkdir QuickEFI
tar -xzf QuickEFI-Linux-x64.tar.gz -C QuickEFI
cd QuickEFI
./quickefi
```

## Après le téléchargement

- Les noms de fichiers doivent correspondre au tableau ; l’archive ne doit pas contenir d’exécutable superflu.
- La page de version indique le commit et le numéro de build, à comparer avec la version affichée dans « À propos » de l’application.
- Pour un paquet obtenu depuis un miroir tiers, considérez l’artefact GitHub Releases comme référence.

## Besoin d’une image d’installation macOS ?

QuickEFI génère uniquement les dossiers EFI et ne fournit pas d’installateur macOS. Les liens directs, les guides de gravure et la conversion DMG/ISO/CDR sont sur [Images](https://efires.opkg.cn/downloads).

Pour compiler ou auditer le code vous-même, voir [Compiler depuis les sources](/fr/reference/build).
