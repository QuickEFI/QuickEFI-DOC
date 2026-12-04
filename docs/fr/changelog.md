---
title: Journal des modifications
description: Historique des versions de QuickEFI et du projet amont RapidEFI.
---

# Journal des modifications

> Cette page conserve le texte d'origine de l'historique du projet amont RapidEFI ; les changements apportés par QuickEFI depuis le fork sont documentés dans les [GitHub Releases](https://github.com/QuickEFI/QuickEFI/releases).


## RapidEFI-Pro-v5.0.0 (basé sur OpenCore-v1.0.7) -- 2026-6-29

### Nouvelles fonctionnalités

1. Ajout de la prise en charge des plateformes anciennes jusqu'à la 3e génération et de la génération automatique de l'EFI

2. Ajout de l'import des données matérielles d'une autre machine : par glisser-déposer ou sélection d'un rapport matériel et d'un dossier de tables ACPI, il est possible d'importer les données de la machine cible sur un autre ordinateur et de générer automatiquement l'EFI.

3. Ajout d'un affichage des options par catégorie : les arguments de démarrage, les Kexts facultatifs et les réglages facultatifs sont classés par usage, avec les explications correspondantes, pour faciliter la recherche et la sélection.

4. Ajout de réglages de personnalisation pour la génération automatique de l'EFI : il est possible d'ajuster avant l'export la version de macOS cible, le SMBIOS, le layout-id de la carte son, Above 4G Decoding, le type de CPU, le type de plateforme et la stratégie SSDT. Le type de CPU, le type de plateforme et les informations de plateforme sont déduits automatiquement des résultats de détection matérielle ; en cas d'écart de détection ou de matériel particulier, ils peuvent être ajustés manuellement, ce qui concilie efficacité de l'automatisation et besoins de personnalisation.

5. Ajout d'une personnalisation SSDT complète, avec une chaîne d'outils SSDT intégrée capable de sélectionner les patchs de plateforme à partir des tables ACPI, de générer des SSDT personnalisés et de les fusionner automatiquement dans l'EFI.

6. Ajout du traitement automatique des périphériques PCI incompatibles : génération d'un SSDT de masquage de périphérique et, pour les GPU nécessitant un spoofing, du patch SSDT de spoofing correspondant.

7. Ajout de la personnalisation des connecteurs d'iGPU Intel : configuration des connecteurs con, de l'index, du Bus ID et du type de connecteur selon le framebuffer, avec des profils de référence courants.

8. Ajout des réglages SMBIOS et d'explications détaillées : plage de versions de macOS prise en charge par chaque modèle, solutions graphiques adaptées et points d'attention particuliers.

9. Ajout de réglages facultatifs pour les Booter Quirks : plusieurs correctifs de blocage en EB sont proposés, chaque Booter Quirk pouvant aussi être ajusté manuellement.

10. Ajout des pilotes et SSDT pour la gamme Microsoft Surface, du patch ACPI HP, ainsi que du patch recommandé SSDT-APIC pour les plateformes serveur HEDT.

11. Ajout du paramètre d'ordonnancement des cœurs performants et efficients `ctrsmt=full` pour les CPU à architecture hybride.

12. Ajout d'un outil et d'un guide « SSDT personnalisés » distincts, avec des explications et des références d'utilisation classées par thème : patchs de plateforme, patchs de carte son, spoofing de GPU, masquage de périphériques et patchs de luminosité.

### Améliorations

1. Amélioration du couplage entre la version de macOS et le modèle SMBIOS : les modèles compatibles sont filtrés et recommandés automatiquement selon le macOS cible, et le passage à un autre SMBIOS ajuste automatiquement la version du système prise en charge.

2. Amélioration de la portée de la configuration automatique des informations matériel : ajout de la configuration automatique du CPU, de la marque, de la carte mère, de l'iGPU, de la carte réseau intégrée, du contrôleur de stockage et du Bluetooth.

3. Amélioration de l'analyse et de l'affichage de la compatibilité matérielle : indications de compatibilité complétées pour les GPU, les configurations multi-GPU, les cartes réseau, le WiFi, le Bluetooth, les disques, le NVMe et les contrôleurs de stockage.

4. Amélioration de la détection des plateformes AMD et des règles de configuration : prise en charge complétée pour les chipsets de carte mère, le NVMe, l'iGPU et les plateformes AMD Legacy.

5. Amélioration du processus de personnalisation SSDT : lecture des tables ACPI sous Windows, macOS et Linux, avec recommandations de patchs de plateforme, traitement par lots et guide de personnalisation.

6. Amélioration du couplage entre cartes réseau sans fil et OCLP : lorsque le WiFi Intel, Broadcom ou Atheros nécessite un patch, les pilotes, SIP, AMFI, arguments de démarrage et blocages de noyau associés sont traités automatiquement ; la sélection d'un WiFi Qualcomm associe automatiquement le pilote Bluetooth correspondant.

7. Amélioration du couplage des dépendances entre Kext : la sélection d'une combinaison de pilotes ajoute automatiquement les sous-pilotes à activer et les dépendances associées, ce qui limite les oublis et les doublons.

8. Amélioration de la configuration avancée de l'iGPU Intel : la personnalisation des connecteurs reste couplée à l'injection EDID, aux écrans noirs HDMI et aux options de correction des connecteurs.

9. Amélioration de la configuration de la carte son et de l'ACPI : sélection du layout-id de la carte son et ajout d'un point d'entrée pour le patch HPET IRQ.

10. Amélioration du flux de sortie de la génération automatique de l'EFI : affichage de la progression et des journaux, avec ouverture directe du dossier EFI à la fin.

11. Amélioration de l'historique et du flux de retouche de l'EFI : réduction des interactions entre configurations, pour faciliter l'édition et les exports successifs.

12. Amélioration du couplage des pilotes de variation de fréquence CPU pour les plateformes Intel de 12e génération et ultérieures : la sélection du modèle MacPro7,1 recommande automatiquement les pilotes CPUFriend et CPUFriendDataProvider.


## RapidEFI-v4.1.0 (basé sur OpenCore-v1.0.6) -- 2025-10-19

- 1. Remarque importante : pour des raisons de droits d'auteur, les pilotes NootedRed.kext et NootRX.kext ont été supprimés (les utilisateurs d'iGPU AMD Ryzen doivent les ajouter eux-mêmes, très important !!!)
  
    - Si vous avez besoin d'aide, consultez le [Guide d'aide](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)

- 2. Passage à la dernière version de développement d'OC 1.0.6 (les kexts de base de l'outil sont mis à jour en conséquence)

- 3. Ajout d'une section de configuration du dGPU pour retrouver rapidement les arguments de démarrage et les Kexts facultatifs nécessaires à certains GPU

- 4. Ajout d'une section de configuration Bluetooth avec les types courants (y compris le Bluetooth Qualcomm), permettant de configurer séparément le pilote Bluetooth

- 5. Ajout de [Corrections diverses] -> [Configuration UEFI] pour corriger l'absence d'affichage de l'interface OpenCore sur certaines plateformes

- 6. Ajout de [Corrections diverses] -> [Configuration Kernel] -> option de désactivation de la gestion de l'énergie, pour corriger les plantages au démarrage liés à la gestion de l'énergie sur certaines plateformes

- 7. Ajout de [Pilotes WiFi] -> pilotes WiFi nécessaires au WiFi USB

- 8. Réorganisation de la catégorie de pilotes [Intel WiFi], avec ajout de itlwm.kext en option (principalement pour macOS Tahoe 26)

- 9. Réorganisation de la catégorie de pilotes [Broadcom WiFi], avec prise en charge des anciennes cartes sans fil Broadcom BCM4331, BCM43224, etc.

- 10. Réorganisation des pilotes [Qualcomm WiFi] : le pilote correspondant est ajouté automatiquement selon la version de macOS choisie, de macOS Mojave 10.14 à macOS Sequoia 15

- 11. Ajout du pilote apfs_aligned.efi (ajouté automatiquement lorsque la version Tahoe 26 est choisie), qui corrige principalement les mots de passe de connexion erronés sur certaines plateformes après l'installation de macOS Tahoe 26, lorsque FileVault s'active automatiquement

- 12. Section des arguments de démarrage : ajout de plusieurs paramètres courants, ajustements d'interface et affichage simultané du paramètre et de son aide

- 13. Kexts facultatifs : ajustements d'interface et affichage simultané du paramètre et de l'aide du Kext
    
- 14. Section de configuration de l'iGPU : amélioration de l'EDID de l'écran, avec injection automatique de l'EDID actuel

- 15. Section des cartes mères particulières : ajout des options de cartes mères OEM B150 et B250

- 16. Ajout du « Guide simplifié de macOS Tahoe 26 »

- 17. Améliorations et corrections d'autres problèmes connus

## RapidEFI-v4.0.0 (basé sur OpenCore-v1.0.5) -- 2025-7-19

- 1. Remarque importante : pour des raisons de droits d'auteur, les pilotes NootedRed.kext et NootRX.kext ont été supprimés (à ajouter vous-même) !!!
  
    - Si vous avez besoin d'aide, consultez le [Guide d'aide](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)

- 2. Adaptation à macOS Tahoe 26, mise à jour d'OpenCore vers la dernière version stable 1.0.5 et mise à jour des Kexts 
  
   - USBInjectAll-v1.0, adapté à macOS Tahoe 26

   - USBToolBox to 1.2.0, adapté à macOS Tahoe 26

- 3. Mise à jour de la base de données de recherche layout-id d'AppleALC 1.9.5

- 4. Correction d'une erreur de calcul d'ID sur l'iGPU de 10e génération pour le bureau

- 5. Amélioration du petit outil de détection matérielle (hdinfo-v0.5.exe)
     - prise en charge de la détection de la plupart des cartes son compatibles Hackintosh, détection des incompatibilités de certains SSD NVMe (signalées en rouge), récupération du chemin ACPI et du chemin PCI des périphériques PCI, et récupération de l'EDID des écrans.
     - détection et recommandations pour les réglages de base du BIOS courants en Hackintosh (Secure Boot, CSM, Resizable BAR, Above 4G Decoding, AHCI), téléchargeable séparément si nécessaire        
- 6. Autres améliorations et corrections


<img width="899" alt="edid" src="https://github.com/user-attachments/assets/9e2cc47c-b841-4d34-b4b0-bd036e2b418c" />

<img width="941" alt="hardware-1" src="https://github.com/user-attachments/assets/e2b6f730-47c0-403e-8bbe-d98d5a15cf76" />

## RapidEFI-v3.9.0 (basé sur OpenCore-v1.0.4) -- 2025-3-30

- 1. Remarque importante : pour des raisons de droits d'auteur, les pilotes NootedRed.kext et NootRX.kext ont été supprimés (à ajouter vous-même) !!!
  
    - Si vous avez besoin d'aide, consultez le [Guide d'aide](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
- 2. Ajout d'une interface de saisie de l'EDID de l'écran, avec saisie manuelle ou collage des données EDID dans un champ de texte
- 3. Ajout de la section « Outils et guides » - « Patch OCLP-X », avec un guide de la version modifiée dédiée à OCLP (prise en charge du patch WiFi Intel) 
    - Cliquez pour accéder à [OpenCore Legacy Patcher version modifiée par JeoJay](https://github.com/JeoJay127/OCLP-X/releases) et télécharger OpenCore-Patcher.pkg modifié
    
- 4. Suivi et amélioration de la base de données de détection matérielle : meilleure reconnaissance des différents matériels, précision accrue de la détection de compatibilité des périphériques, indication automatique du Kext correspondant pour les cartes réseau filaires, etc.
- 5. Amélioration du petit outil de détection matérielle (hdinfo-v0.4.exe)
     - prise en charge de la détection de la plupart des cartes son compatibles Hackintosh, détection des incompatibilités de certains SSD NVMe (signalées en rouge), récupération du chemin ACPI et du chemin PCI des périphériques PCI, et récupération de l'EDID des écrans.
     -  détection et recommandations pour les réglages de base du BIOS courants en Hackintosh (Secure Boot, CSM, Resizable BAR, Above 4G Decoding, AHCI), téléchargeable séparément si nécessaire        
- 6. Autres améliorations et corrections


<img width="899" alt="edid" src="https://github.com/user-attachments/assets/9e2cc47c-b841-4d34-b4b0-bd036e2b418c" />

<img width="941" alt="hardware-1" src="https://github.com/user-attachments/assets/e2b6f730-47c0-403e-8bbe-d98d5a15cf76" />


## RapidEFI-v3.8.0 (basé sur OpenCore-v1.0.4) -- 2025-3-9

- 1. Remarque importante : pour des raisons de droits d'auteur, les pilotes NootedRed.kext et NootRX.kext ont été supprimés (à ajouter vous-même) !!!
  
    - Si vous avez besoin d'aide, consultez le [Guide d'aide](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
- 2. Mise à jour vers la version Release OpenCore-v1.0.4. Mise à jour des Kexts et de la base de données de layouts AppleALC
- 3. Amélioration du petit outil de détection matérielle (hdinfo-v0.3.exe)
     - prise en charge de la détection de la plupart des cartes son compatibles Hackintosh, détection des incompatibilités de certains SSD NVMe (signalées en rouge), récupération du chemin ACPI et du chemin PCI des périphériques PCI, et récupération de l'EDID des écrans.
     -  détection et recommandations pour les réglages de base du BIOS courants en Hackintosh (Secure Boot, CSM, Resizable BAR, Above 4G Decode, AHCI), téléchargeable séparément si nécessaire        
- 4. Autres améliorations et corrections

<img width="757" alt="hackinfo-1" src="https://github.com/user-attachments/assets/2220a11e-c51d-414d-8f95-8ccc70d2b4a4" />

<img width="796" alt="hackinfo-2" src="https://github.com/user-attachments/assets/ff6b7e68-216b-40ec-9071-7aaaa182790d" />

## RapidEFI-v3.7.0 (basé sur OpenCore-v1.0.3) -- 2025-3-2

- 1. Remarque importante : pour des raisons de droits d'auteur, les pilotes NootedRed.kext et NootRX.kext ont été supprimés (à ajouter vous-même) !!!
  
    - Si vous avez besoin d'aide, consultez le [Guide d'aide](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)

- 2. Amélioration du petit outil de détection matérielle (hdinfo-v0.2.exe) : récupération du chemin ACPI et du chemin PCI des périphériques PCI et de l'EDID des écrans.
     Détection et recommandations pour les réglages de base du BIOS courants en Hackintosh (Secure Boot, CSM, Resizable BAR, Above 4G Decode, AHCI), téléchargeable séparément si nécessaire
- 3. Prise en charge de la détection de la plupart des cartes son compatibles Hackintosh et des incompatibilités de certains SSD NVMe (signalées en rouge)          
- 4. Intégration de l'outil de détection matérielle hdinfo-v0.2.exe à Rapid
- 5. Mise à jour de certains kexts et corrections de problèmes
- 6. Autres améliorations et corrections

<img width="757" alt="hackinfo-1" src="https://github.com/user-attachments/assets/2220a11e-c51d-414d-8f95-8ccc70d2b4a4" />

<img width="796" alt="hackinfo-2" src="https://github.com/user-attachments/assets/ff6b7e68-216b-40ec-9071-7aaaa182790d" />


## RapidEFI-v3.6.0 (basé sur OpenCore-v1.0.3) -- 2025-1-27

- 1. Remarque importante : pour des raisons de droits d'auteur, les pilotes NootedRed.kext et NootRX.kext ont été supprimés (à ajouter vous-même) !!!
  
    - Si vous avez besoin d'aide, consultez le [Guide d'aide](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
  
- 2. Ajout d'un patch ACPI de correction des conflits IRQ de la carte son (sans avoir besoin de la série SSDT-HPET ni de ses patchs)

- 3. Dissociation de AMFIPass.kext et de l'argument de démarrage amfi=0x80 : AMFIPass.kext n'est plus ajouté par défaut, voir les explications détaillées dans [Kexts facultatifs]

- 4. Correction du problème où décocher les arguments de démarrage amfi=0x80 et ipc_control_port_options=0 n'avait aucun effet

- 5. Correction d'une erreur de saisie du platform-id lors du spoofing HD530 vers HD620 sur iGPU de 6e génération pour le bureau

- 6. Amélioration de la détection matérielle : récupération du chemin ACPI et du chemin PCI des périphériques PCI et de l'EDID des écrans (actuellement extraite dans un petit outil de détection matérielle séparé, pas encore intégré à RapidEFI)

- 7. Autres améliorations et corrections

## RapidEFI-v3.5.0 (basé sur OpenCore-v1.0.3) -- 2024-12-15

- 1. Remarque importante : pour des raisons de droits d'auteur, les pilotes NootedRed.kext et NootRX.kext ont été supprimés (à ajouter vous-même) !!!
  
    - Si vous avez besoin d'aide, consultez le [Guide d'aide](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
  
- 2. Correction de la perte du CPU ID spoofé lors d'un nouvel export de l'EFI via [Retouche de l'EFI]

- 3. Ajout de la prise en charge de la plateforme Intel 15e génération Arrow Lake Ultra
   
  - Il est fortement recommandé d'extraire et d'adapter vos propres SSDT avec SSDTTime (RTCAWAC, EC, USBX, PLUG, SBUS) et de remplacer tous les SSDT prédéfinis du dossier ACPI de l'EFI généré par l'outil !!!

- 4. Autres améliorations et corrections


## RapidEFI-v3.4.0 (basé sur OpenCore-v1.0.3) -- 2024-12-8

- 1. Remarque importante : pour des raisons de droits d'auteur, les pilotes NootedRed.kext et NootRX.kext ont été supprimés (à ajouter vous-même) !!!
  
    - Si vous avez besoin d'aide, consultez le [Guide d'aide](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
  
- 2. Mise à jour d'OpenCore vers la dernière version 1.0.3, avec mise à jour des Kexts

- 3. Mise à jour de la base de données de recherche layout-id d'AppleALC 1.9.3

- 4. Autres améliorations et corrections

## RapidEFI-v3.3.0 (basé sur OpenCore-v1.0.2) -- 2024-11-18

- 1. Remarque importante : pour des raisons de droits d'auteur, les pilotes NootedRed.kext et NootRX.kext ont été supprimés (à ajouter vous-même) !!!
  
    - Si vous avez besoin d'aide, consultez le [Guide d'aide](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
  
- 2. Correction du blocage ou de la fermeture lente de l'application Windows

- 3. Correction de l'absence du binaire de certains Kext

 - 4. Autres améliorations et corrections

## RapidEFI-v3.2.0 (basé sur OpenCore-v1.0.2) -- 2024-11-5

- 1. Remarque importante : pour des raisons de droits d'auteur, les pilotes NootedRed.kext et NootRX.kext ont été supprimés (à ajouter vous-même) !!!

- 2. Mise à jour de la base de données de recherche layout-id d'AppleALC 1.9.2 (AppleALC 1.9.3 dédié aux AMD Ryzen, corrigeant des problèmes de carte son)

- 3. Ajout de la prise en charge du WiFi Intel sous Sequoia 15 (après activation, il suffit de démarrer le système, d'appliquer le patch avec la version 2.1.x dédiée à Intel d'OCLP et de redémarrer)

- 4. Amélioration de la logique d'ajout du pilote NootRX selon les mises à jour de son auteur : l'activation de ce pilote n'ajoute plus WhateverGreen.kext par défaut

- 5. Avec le modèle MacPro7,1 et une carte AMD à noyau Navi fonctionnant sans pilote, il est possible de retirer WhateverGreen.kext pour réduire les écrans noirs

- 6. Allègement de la taille des paquets de thèmes (l'archive EFI compressée avec un paquet de thème est réduite à environ 6 Mo)

 - 7. Autres améliorations et corrections


## RapidEFI-v3.1.0 (basé sur OpenCore-v1.0.1) -- 2024-9-1

- 1. Remarque importante : pour des raisons de droits d'auteur, les pilotes NootedRed.kext et NootRX.kext ont été supprimés (à ajouter vous-même) !!!

- 2. Mise à jour de la base de données de recherche layout-id d'AppleALC 1.9.1

- 3. Correction de problèmes connus

   - correction de la configuration du pilote BrcmBluetoothInjector.kext nécessaire aux cartes sans fil Broadcom sous Big Sur 11
   - correction de la configuration hfs sur les processeurs Celeron et Pentium
   - autres améliorations et corrections

## RapidEFI-v3.0.0 (basé sur OpenCore-v1.0.1, version la plus récente à ce jour) -- 2024-8-13

- 1. Remarque importante : pour des raisons de droits d'auteur, les pilotes NootedRed.kext et NootRX.kext ont été supprimés (à ajouter vous-même) !!!

- 2. Retouche de l'EFI - fonction de réédition de l'EFI
   
   - réédition de l'EFI par simple cochage dans une interface graphique

- 3. Historique - création d'un enregistrement d'historique à chaque génération d'EFI

   - possibilité de rééditer depuis l'historique, de renommer pour s'en souvenir ou d'exporter

- 4. Refonte complète de l'interface
   
  - prise en charge du mode sombre

  - prise en charge du changement de couleur de thème dans l'application

  - prise en charge du changement de police dans l'application

- 5. Correction de problèmes connus

## RapidEFI-v2.3.0 (basé sur OpenCore-v1.0.0) -- 2024-6-25

- 1. Remarque importante : pour des raisons de droits d'auteur, les pilotes NootedRed.kext et NootRX.kext ont été supprimés, ainsi que toutes les fonctionnalités associées

- 2. Prise en charge de la dernière version macOS Sequoia 15

- 3. Mise à jour des pilotes Kext

   - Lilu.kext 1.6.8, compatible avec macOS Sequoia 15 (sans ajouter l'argument -lilubetaall)

   - Intel WiFi mis à jour vers la version stable 2.3
   
   - AppleIGC mis à jour, compatible avec macOS Sequoia 15

- 4. Mise à jour du patch AMD Vanilla, désormais compatible avec la dernière version macOS Sequoia 15

- 5. Correction de problèmes connus


## RapidEFI-v2.2.0 (basé sur OpenCore-v1.0.0) -- 2024-5-17

- 1. Mise à jour d'OpenCore vers la version stable 1.0.0

- 2. Ajustement des pilotes WiFi Intel : ajout des pilotes selon la version de macOS (plus d'ajout par défaut de plusieurs pilotes WiFi, ce qui réduit la taille)

- 3. Section marque : ajout de Chrome (attention particulière aux ChromeBook, l'activation est fortement recommandée)

- 4. Mise à jour du dernier tableau layout-id d'AppleALC (2024-05-10 v1.9.0)


## RapidEFI-v2.1.0 (basé sur OpenCore-v0.9.9) -- 2024-5-5

- 1. Sortie directe du dossier EFI, sans compression ZIP par défaut (la sortie de l'EFI est plus de 100 % plus rapide, généralement en 3 s environ, avec un gain particulièrement net sur les vieux ordinateurs)

- 2. Mise à jour du dernier tableau layout-id d'AppleALC

- 3. Ajout des arguments de démarrage de framebuffer pouvant être nécessaires à l'iGPU de 10e génération Ice Lake

- 4. Ajout des connecteurs avancés de l'iGPU

    - davantage de paramètres nécessaires ou facultatifs pour les iGPU de 6e à 10e génération

    - paramètres anti écran noir pour les connecteurs HDMI de l'iGPU sur les cartes mères série 400 et antérieures avec iGPU de 8e à 10e génération

    - paramètres supplémentaires d'injection EDID pour les cartes mères série 500 de 10e génération (injection de l'EDID de votre écran pour corriger les écrans noirs sur HDMI)

- 5. Correction de problèmes connus

     - correction du spoofing CPU sur les Pentium et Celeron de 4e génération 
     - ajout de l'ID de spoofing nécessaire au CPU U62 d'architecture Comet Lake de 10e génération 
     - correction des doublons de pilotes de même type dans [Pilotes pour portables]



## RapidEFI-v2.0.0 (basé sur OpenCore-v0.9.9)  -- 2024-3-16

- 1. Mise à jour vers OpenCore 0.9.9

- 2. Ajout de la détection matérielle, à titre indicatif

- 3. Mise à jour des pilotes WiFi Intel vers la dernière version 14.4, avec compatibilité des systèmes plus anciens. Comme les pilotes pour anciens systèmes sont ajoutés en même temps, la taille de l'EFI augmente fortement après l'ajout des pilotes Intel ! 

- 4. Mise à jour des pilotes WiFi Broadcom pour la dernière version 14.4 (attention : sur tout système 14.x, le WiFi Broadcom nécessite un patch OCLP pour fonctionner correctement)

## RapidEFI-v1.3.0 (basé sur OpenCore-v0.9.8)  -- 2024-2-6

- 1. Basé sur OpenCore 0.9.8
