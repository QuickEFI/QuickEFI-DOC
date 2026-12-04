# Remarques

QuickEFI agit directement sur les partitions, les disques et l'EFI. Avant de l'utiliser, prenez connaissance des limitations et des risques suivants.

## Privilèges

Les opérations suivantes nécessitent des droits administrateur :

- énumération et montage des partitions ESP ;
- écriture sur l'ESP ou sur un disque ;
- lecture des tables ACPI locales.

Sans élévation de privilèges, les boutons concernés affichent un message au lieu d'échouer silencieusement. Pour créer un EFI destiné à un autre ordinateur, l'export du rapport matériel et des tables ACPI nécessite également les privilèges correspondants.

## Risques d'écriture

- **L'écriture sur une clé USB efface tout le disque**, y compris toutes ses partitions ;
- **l'écriture sur l'ESP n'écrase que `EFI/BOOT` et `EFI/OC`** et conserve les dossiers d'autres éditeurs, comme Microsoft ;
- avant d'écrire, vérifiez le périphérique cible et conservez une sauvegarde de l'EFI démarrable ainsi qu'un support de récupération ;
- pour une première génération, écrivez dans un dossier et validez avec une clé USB de secours avant toute écriture.

## Différences entre plateformes

| Fonction | Windows | macOS | Linux |
| --- | --- | --- | --- |
| Scan matériel | Complet | Partiel | Partiel |
| Scan des ports USB locaux | Pris en charge | Ajout manuel | Ajout manuel |
| Montage et écriture de l'ESP | Pris en charge | Pris en charge | Pris en charge (non validé intégralement) |
| Écriture d'images | Pris en charge | Pris en charge | Non proposé |
| Gestion des entrées de démarrage UEFI | `bcdedit` | Indisponible | Indisponible |

L'application de bureau est validée de la manière la plus complète sous Windows ; la compilation, les icônes et les opérations sur les partitions sous macOS/Linux n'ont pas encore été entièrement vérifiées sur matériel réel.

## Outils externes

- **DMG** : sous Windows, `dmg2img.exe` est nécessaire, dans le dossier du programme ou dans le PATH ; sous macOS, `hdiutil` fourni par le système est utilisé.
- **RDR** : R-Drive Image doit être installé sur la machine, l'entrée en ligne de commande étant `r-driveimagecl.exe` ; le paramètre de partition source vaut `1:1` par défaut.
- **OCLP** : le patch doit être appliqué en exécutant OCLP dans macOS ; QuickEFI ne prépare que la configuration et les ressources associées.
- **Réseau** : les thèmes, les images et les index OCLP sont récupérés via HTTPS ; une source auto-hébergée doit être accessible et contenir un JSON correctement formé.

## Aucune garantie de succès

Un Hackintosh dépend fortement de la révision du matériel, du BIOS, du firmware, de la version de macOS et de la combinaison de pilotes. Ce que QuickEFI génère est un point de départ vérifiable et réversible :

- une indication de compatibilité ne vaut pas garantie de démarrage ;
- la configuration automatique doit tout de même être vérifiée point par point ;
- en cas de problème, privilégiez le retour en arrière via l'historique et les sauvegardes d'EFI ;
- conservez une clé USB démarrable pour ne pas perdre tout moyen de récupération en cas d'échec.

## Licence et amont

QuickEFI est un fork de [JeoJay127/RapidEFI-Tool](https://github.com/JeoJay127/RapidEFI-Tool), dont le copyright appartient à © 2024 JeoJay. Ce projet est publié sous [AGPL-3.0](https://github.com/QuickEFI/QuickEFI-DOC/blob/main/LICENSE) ; les mentions de copyright et de licence d'origine doivent être conservées.
