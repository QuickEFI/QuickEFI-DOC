# Flux de travail complet

QuickEFI découpe la génération de l'EFI en sept étapes. Hormis l'EDID et les thèmes, toutes les étapes influencent directement le résultat final. Cette page décrit, pour chaque étape, les entrées, les sorties et les dépendances.

## Vue d'ensemble du flux

| Étape | Obligatoire | Sortie principale |
| --- | --- | --- |
| [Informations matériel](./hardware.md) | Recommandé | Identification de la plateforme, indications de compatibilité, rapport matériel et tables ACPI |
| [Assistant de configuration](./wizard.md) | Oui | Modèle de configuration : plateforme, modèle, kexts, arguments de démarrage, etc. |
| [SSDT personnalisés](./ssdt.md) | Oui | Fichiers AML dans `guide_staging/ACPI` |
| [USB personnalisé](./usb.md) | Selon le besoin | `UTBMap.kext` et configuration USBToolBox/UTBMap |
| [EDID personnalisé](./edid.md) | Facultatif | `AAPL0x,override-no-connect` dans `DeviceProperties` |
| [Gestion des thèmes](./theme.md) | Facultatif | `PickerVariant` et `EFI/OC/Resources` |
| [Génération du chargeur d'amorçage](./generate.md) | Oui | EFI complet dans un dossier, ou EFI écrit sur l'ESP |

## 1. Informations matériel

Ouvrez la page Informations matériel et actualisez d'abord le matériel de la machine. Vérifiez que la plateforme CPU, le chipset de la carte mère, le GPU, la carte réseau, le WiFi, le Bluetooth, les disques et l'écran sont correctement identifiés.

- Les indications de compatibilité sont une aide au diagnostic : le vert signifie généralement utilisable, le jaune nécessite des patchs supplémentaires ou implique des fonctions limitées, le rouge signale une incompatibilité ou la nécessité de changer de matériel.
- Pour créer un EFI destiné à un autre ordinateur, importez le rapport matériel et le dossier des tables ACPI de la machine cible.
- Après vérification, vous pouvez générer en un clic une configuration recommandée et passer directement à l'assistant de configuration.

## 2. Assistant de configuration

L'assistant de configuration détermine la majeure partie de la configuration :

- plateforme CPU, type de plateforme (bureau/portable/mini-PC/serveur) et nom de code de plateforme ;
- version de macOS cible et modèle SMBIOS ;
- iGPU, dGPU, disposition de la carte son, carte réseau, WiFi/OCLP, Bluetooth ;
- arguments de démarrage, pilotes UEFI et Booter Quirks.

Le mode simplifié organise les options autour des valeurs recommandées pour la plateforme ; le mode avancé permet d'éditer tous les champs. Lorsque la plateforme ou la version de macOS change, les SSDT de base sont recalculés automatiquement.

## 3. SSDT personnalisés

Trois onglets traitent des SSDT de sources différentes :

1. **SSDT de base** : patchs ajoutés automatiquement pour la plateforme et options groupées par plateforme.
2. **Extraire des SSDT** : exporte les tables ACPI de la machine ou sélectionne un dossier ACPI existant.
3. **SSDT disponibles** : tables prédéfinies intégrées et fichiers `.aml` / `.dsl` importés localement.

Tous les fichiers ajoutés sont placés dans `guide_staging/ACPI`, dans le dossier de données de l'application ; ce dossier est l'unique source ACPI lors de la génération de l'EFI.

## 4. USB personnalisé

Scannez les contrôleurs et les ports directement dans la page, cochez les connecteurs réellement utilisés et définissez leur type (USB2 / USB3 / Type-C / interne). Après la génération de `UTBMap.kext`, USBToolBox et UTBMap sont activés ensemble.

Le scan des ports locaux n'est actuellement proposé que sous Windows ; sous macOS/Linux, vous pouvez ajouter les ports manuellement.

## 5. EDID personnalisé (facultatif)

Injecte l'EDID de l'écran sur les trois connecteurs de l'iGPU Intel (`AAPL00` / `AAPL01` / `AAPL02`) afin de corriger les écrans noirs HDMI/DP, les résolutions anormales et les problèmes similaires.

- lire l'EDID de l'écran local, ou importer un fichier `.bin`, ou coller une valeur hexadécimale ;
- choisir un écran pour chaque connecteur, ou laisser l'affectation automatique selon le type de connexion ;
- écrire le résultat dans `DeviceProperties`, appliqué automatiquement lors de la génération de l'EFI.

Les plateformes sans iGPU désactivent cette injection.

## 6. Gestion des thèmes (facultatif)

Choisissez un thème déjà téléchargé ou installez-en un depuis la boutique de thèmes : après application, la valeur est écrite dans `PickerVariant` ; lors de l'export de l'EFI, le dossier `Resources` du thème est superposé à `EFI/OC/Resources`. Vous pouvez aussi créer un thème en partant du modèle GoldenGate.

## 7. Génération du chargeur d'amorçage

Vérifiez une dernière fois le récapitulatif et choisissez la destination :

- **Dossier** : génère un dossier EFI complet, adapté à une première validation.
- **Partition ESP** : écriture directe après montage, en écrasant uniquement `EFI/BOOT` et `EFI/OC`.

Si un EFI existe déjà, choisissez « Sauvegarder puis écraser » ou « Fusionner et écraser directement ». Une fois l'écriture terminée, `EFI/OC/config.plist` est vérifié.

## Règles de couplage

Ces règles expliquent pourquoi il est conseillé de suivre le flux dans l'ordre :

- Lorsque la plateforme, le nom de code de plateforme ou la version de macOS change, les SSDT de base sont recalculés automatiquement : les cases encore valides sont conservées et les nouvelles valeurs par défaut de la plateforme sont ajoutées.
- Les fichiers générés, extraits ou importés pour les SSDT arrivent tous dans `guide_staging/ACPI` et sont copiés ensemble lors de la génération de l'EFI.
- Après la sélection des ports USB, `UTBMap.kext` est généré et inscrit dans la configuration, ce qui active automatiquement USBToolBox et UTBMap.
- L'EDID est écrit dans `AAPL0x,override-no-connect` de `DeviceProperties`, en cohérence avec le connecteur iGPU sélectionné lors de la configuration de l'EFI.
- Le thème écrit `PickerVariant` dans `config.plist` et superpose `Resources` lors de l'export.
- La commande « Générer l'EFI » de l'assistant et la page de génération du chargeur d'amorçage partagent la même sortie, ce qui évite que deux flux produisent des résultats différents.

## Après la génération

1. Démarrez depuis une clé USB de secours et vérifiez que le menu OpenCore et l'installateur sont accessibles.
2. Une fois l'installation terminée, copiez l'EFI sur l'ESP du disque système ; en double démarrage Windows et macOS, veillez à ne pas écraser le dossier Microsoft.
3. Conservez une sauvegarde de l'EFI démarrable ; sauvegardez l'EFI actuel avant de mettre à jour OpenCore ou les Kext.
4. En cas d'ajustement, rechargez la configuration depuis l'[Historique](./generate.md#historique) au lieu de repartir de zéro.
