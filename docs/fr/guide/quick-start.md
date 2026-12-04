# Démarrage rapide

Cette page vous aide à préparer QuickEFI, à vérifier les réglages du BIOS et à générer votre premier EFI en une dizaine de minutes.

## Configuration requise

| Plateforme | Prise en charge | Description |
| --- | --- | --- |
| Windows 10/11 x64 | Cible principale, validation la plus complète | Prise en charge du scan matériel, du montage de l'ESP, de la gravure d'images et de la gestion des entrées de démarrage UEFI |
| macOS | Disponible | Certaines opérations réservées à Windows sont masquées ou signalées selon la plateforme |
| Linux | Disponible | Pas d'écriture d'image dans l'application ; les opérations sur les partitions ne sont pas entièrement validées |

La compilation depuis les sources nécessite Flutter 3.41.x (la CI utilise 3.41.9) ; voir [Compilation depuis les sources](../reference/build.md).

## Téléchargement

- [Dernière version publiée](https://github.com/QuickEFI/QuickEFI/releases/latest)
- Windows : `QuickEFI-Windows-x64.zip`
- macOS : `QuickEFI-macOS-universal.zip`
- Linux : `QuickEFI-Linux-x64.tar.gz`

Sous Windows, décompressez l'archive et lancez directement `quickefi.exe`. Si une bibliothèque d'exécution manque, placez le dossier `dll` de l'archive (`msvcp140.dll`, `vcruntime140.dll`, `vcruntime140_1.dll`) dans le même dossier que le programme, ou installez Microsoft Visual C++ Redistributable.

## Avant le premier démarrage

### 1. Vérifier le BIOS

Il est conseillé de vérifier les réglages suivants ; leur nom peut varier légèrement d'une carte mère à l'autre :

- **Secure Boot** : désactivé
- **CSM / Compatibility Support Module** : désactivé (certaines plateformes anciennes ou certains GPU nécessitent de l'activer, voir ci-dessous)
- **Mode de démarrage** : UEFI only
- **Mode SATA** : AHCI
- **Above 4G Decoding** : activé
- **Fast Boot** : désactivé

Les plateformes anciennes (4e génération et antérieures) ou certains GPU des séries RX 400/500 peuvent nécessiter l'activation du CSM, faute de quoi l'affichage peut être corrompu ou le démarrage impossible. La page Informations matériel affiche des indications pour la plateforme et le GPU détectés ; combinez-les avec l'[Assistant de configuration](./wizard.md) pour décider.

### 2. Préparer le support d'installation

Téléchargez une image macOS dans « Gestion des images » et écrivez-la sur une clé USB, ou utilisez un support d'installation existant. L'écriture de l'image efface la totalité du disque : vérifiez d'abord le périphérique cible. Voir [Gestion des images](./images.md).

### 3. Préparer un EFI récupérable

Si cette machine dispose déjà d'un EFI fonctionnel, sauvegardez-le d'abord sur une clé USB ou une autre partition. Lors de l'écriture sur l'ESP, QuickEFI propose « Sauvegarder puis écraser », mais une sauvegarde externe supplémentaire reste plus sûre.

## Exécution et privilèges

- L'identification du matériel ne nécessite pas de droits administrateur.
- Les opérations suivantes doivent être lancées en tant qu'administrateur : énumération et montage de l'ESP, écriture sur disque, lecture des tables ACPI locales.
- Sans élévation de privilèges, les boutons concernés affichent un message au lieu d'échouer silencieusement.

## Générer un premier EFI

1. Ouvrez **Informations matériel** et vérifiez les résultats de détection du CPU, de la carte mère, du GPU et de la carte réseau. Pour un EFI destiné à cette machine, cliquez d'abord sur « Actualiser les informations matériel ».
2. Passez à l'**Assistant de configuration** et choisissez successivement la plateforme CPU, le type de plateforme, le nom de code de plateforme, la version de macOS et le modèle SMBIOS.
3. Ajustez si besoin l'iGPU/le dGPU, la carte son, la carte réseau, le WiFi/OCLP, les arguments de démarrage et les pilotes UEFI.
4. Ouvrez **SSDT personnalisés** et confirmez les patchs de base ; extrayez ou ajoutez des SSDT supplémentaires si nécessaire.
5. Si vous avez besoin d'une personnalisation USB, ouvrez **USB personnalisé**, scannez et cochez les ports réellement utilisés.
6. Ouvrez **Génération du chargeur d'amorçage**, vérifiez le récapitulatif et **écrivez d'abord dans un dossier**.
7. Testez le démarrage avec une clé USB de secours ; une fois l'installateur ou le système accessible, envisagez l'écriture sur l'ESP.

::: warning Validez avant d'écrire
Pour une première génération, n'écrasez pas directement l'ESP de la machine. Écrivez dans un dossier, validez avec une clé USB de secours ou un autre disque, puis écrivez seulement après confirmation.
:::

## Étapes suivantes

- Comprendre le rôle de chaque étape : [Flux de travail complet](./workflow.md)
- Vérifier le matériel et la compatibilité : [Informations matériel](./hardware.md)
- En cas de problème : [Questions fréquentes](./faq.md)
- Exécuter depuis les sources : [Compilation depuis les sources](../reference/build.md)
