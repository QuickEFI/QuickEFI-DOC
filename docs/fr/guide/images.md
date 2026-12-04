# Gestion des images

La gestion des images couvre le téléchargement et la gravure des supports d'installation macOS ; elle se divise en deux pages : « Téléchargement des images » et « Gravure des images ».

## Téléchargement des images

La page des images liste les versions majeures de macOS, de Lion à Tahoe. Cliquez sur une version majeure pour déplier ses versions mineures ; celle marquée « la plus récente » est sélectionnée par défaut. Chaque version mineure propose trois types de sources :

| Source | Contenu | Description |
| --- | --- | --- |
| Récupération en ligne (REC) | `com.apple.recovery.boot` | Téléchargement via macrecovery depuis Apple ; le reste est complété en ligne pendant l'installation |
| Installateur hors-ligne (PKG / DMG) | Installateur officiel Apple | Téléchargé tel quel, sans aucune conversion de format |
| Image de restauration (RDR) | Volumes RAR | Téléchargez tous les volumes et extrayez le fichier `.rdr` |

L'index est récupéré par défaut depuis `https://efires.opkg.cn/data/releases.json` ; en cas d'échec, l'application bascule successivement sur GitHub raw, le cache local puis l'index intégré. Préférences → « Sources de ressources » permet de saisir un index auto-hébergé ; laissez vide pour utiliser les valeurs par défaut. Le format de l'index est décrit dans [Sources de ressources et format d'index](../reference/index-format.md#index-des-images).

::: tip Dépendances
La récupération en ligne nécessite Python sur la machine (pour exécuter `macrecovery.py` fourni avec OpenCore) ; l'extraction des images de restauration nécessite 7-Zip, WinRAR ou `unar`.
:::

## Gravure des images

Les trois types de supports arrivent sur la clé USB de manières différentes :

- **Récupération en ligne** : une fois le téléchargement terminé, l'application passe automatiquement à « Gravure des images » ; dans « Récupération REC », choisissez l'ESP de la clé USB ou n'importe quelle partition FAT32 (sans formatage). L'EFI est écrit sur la même clé USB depuis la page « Génération du chargeur d'amorçage ».
- **PKG hors-ligne** : une fois le téléchargement terminé, choisissez la clé USB et l'EFI OpenCore généré dans « Disque d'installation hors-ligne (écriture du PKG tel quel) », puis cliquez sur « Créer un disque d'installation à deux partitions ». Le programme reconstruit un GPT à deux partitions (2 Go FAT32 + le reste en ExFAT), écrit l'EFI et la Recovery, puis copie le PKG tel quel sur la partition ExFAT. Windows ne convertit pas PKG en DMG. À partir de Sonoma, la Recovery de Monterey est automatiquement utilisée pour le démarrage.
- **Image de restauration** : après téléchargement et extraction du fichier `.rdr`, passez à « Gravure des images », sélectionnez la clé USB et confirmez la partition source (souvent `1:1`) ; R-Drive restaure alors l'ensemble du disque.
- **Fichier local** : vous pouvez glisser-déposer un fichier `.dmg / .iso / .img / .cdr / .rdr` pour l'écrire.

Une phrase de confirmation doit être saisie avant l'écriture. Limites de sécurité :

- le disque système est exclu et ne peut pas être la cible de l'écriture ;
- l'écriture ou la reconstruction des partitions efface tout le disque, y compris toutes ses partitions ;
- ne débranchez pas la clé USB pendant l'opération.

::: danger L'écriture efface toute la clé USB
Vérifiez que le périphérique cible ne contient aucune donnée importante. Un mauvais choix de disque peut aussi effacer un disque externe ou un disque de sauvegarde.
:::

## Différences entre plateformes

| Opération | Windows | macOS | Linux |
| --- | --- | --- | --- |
| Écrire une récupération en ligne sur une partition | Pris en charge | Pris en charge | Non proposé dans l'application |
| Disque à deux partitions avec PKG hors-ligne | Pris en charge (`diskpart`) | Non proposé, voir les scripts du site de ressources | Non proposé, voir les scripts du site de ressources |
| Écrire un DMG | Nécessite `dmg2img.exe` (dossier du programme ou PATH) | Utilise `hdiutil` du système | Non proposé dans l'application |
| Écrire une ISO / CDR | Pris en charge | Pris en charge | Non proposé dans l'application |
| Restauration RDR | Nécessite R-Drive Image (`r-driveimagecl.exe`) | Non proposé dans l'application | Non proposé dans l'application |

Le paramètre de partition source de RDR vaut `1:1` par défaut et peut être ajusté selon l'image.

## Que faire en cas d'échec de téléchargement

- vérifiez le réseau et l'accessibilité de `efires.opkg.cn` ou de votre adresse d'index personnalisée ;
- cliquez sur « Actualiser l'index » dans la page des images pour réessayer ; hors-ligne, l'index intégré est utilisé ;
- si la récupération en ligne échoue, vérifiez que Python est disponible et essayez une autre version mineure (le service de récupération Apple pour 10.7 à 10.12 peut ne plus fonctionner) ;
- si l'extraction d'une image de restauration échoue, vérifiez que 7-Zip / WinRAR est installé et que tous les volumes ont été téléchargés intégralement ;
- si vous avez besoin d'un accélérateur GitHub, configurez un préfixe d'accélération dans les préférences (il ne s'applique qu'aux sources de téléchargement prises en charge).
