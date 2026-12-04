# SSDT personnalisés

Les SSDT servent à combler les différences de plateforme qu'OpenCore ne peut pas gérer automatiquement : gestion de l'énergie du CPU, propriétés d'alimentation USB, masquage de périphériques et spoofing de GPU, par exemple. QuickEFI répartit les SSDT en trois sources, toutes fusionnées dans l'EFI final.

## Trois onglets

### SSDT de base

Patchs ajoutés automatiquement pour la plateforme, complétés par des options groupées par plateforme :

- patchs communs à la plateforme (comme `SSDT-PLUG`, `SSDT-EC-USBX`, `SSDT-AWAC`, etc.) ;
- options groupées par plateforme CPU, chipset ou type de périphérique ;
- chaque entrée possède une description de son usage et une indication des plateformes concernées.

Après un changement de plateforme, la liste est recalculée pour la nouvelle plateforme et les cases encore valides sont conservées.

### Extraire des SSDT

Pour traiter les tables ACPI de la machine locale ou de la machine cible :

1. exportez les tables ACPI de la machine, ou sélectionnez un dossier ACPI existant ;
2. l'outil liste les fichiers `SSDT*.aml` / `.dat` ;
3. vous pouvez les décompiler pour en inspecter le contenu avant de les ajouter à l'EFI ;
4. la lecture des tables ACPI est prise en charge sous Windows, macOS et Linux.

::: warning Ne chargez pas directement les tables d'origine
Charger directement les tables OEM d'origine crée facilement des conflits avec OpenCore ou avec d'autres patchs. En général, on ne charge que des tables réécrites ou réduites pour corriger un problème précis.
:::

### SSDT disponibles

Tables prédéfinies intégrées et fichiers `.aml` / `.dsl` importés localement :

- les tables intégrées sont classées par usage et peuvent être ajoutées directement ;
- l'import de fichiers locaux est pris en charge ;
- le résultat de la décompilation permet de vérifier ou de modifier une table.

## Où sont placés les fichiers

Tous les fichiers générés, extraits et importés sont placés dans `guide_staging/ACPI`, dans le dossier de données de l'application. Lors de la génération de l'EFI, ce dossier est l'unique source ACPI ; par conséquent :

- les éléments décochés dans la page SSDT n'entrent pas dans l'EFI ;
- les fichiers placés manuellement dans `guide_staging/ACPI` peuvent être copiés lors de la génération ;
- une nouvelle génération n'entraîne pas les fichiers de l'ancienne plateforme dans la nouvelle configuration (seules les cases cochées comptent).

## Processus de génération

Lors de la génération de l'EFI, le moteur ACPI intégré compile les SSDT sélectionnés en `.aml`, les copie dans `EFI/OC/ACPI` et ajoute les entrées correspondantes dans `ACPI/Add` de `config.plist`.

En cas d'échec de compilation, le processus de génération affiche un message d'erreur. Les causes courantes sont :

- une erreur de syntaxe DSL ou une référence à un objet inexistant ;
- un conflit de nom ou de portée avec un autre SSDT ;
- une inadéquation de plateforme (par exemple un patch réservé à Intel appliqué à une plateforme AMD).

## Conseils de sélection

- **Commencez petit** : ne chargez que les tables liées au problème actuel, puis ajoutez les autres une fois le démarrage obtenu.
- **Une seule catégorie à la fois** : ajouter plusieurs patchs inconnus en même temps rend le diagnostic beaucoup plus difficile.
- **Conservez les fichiers d'origine** : gardez une copie des AML/DSL importés et des tables ACPI extraites pour pouvoir revenir en arrière.
- **Tenez compte des informations matériel** : l'identification de la plateforme et des périphériques influence les recommandations ; terminez d'abord [Informations matériel](./hardware.md) avant de personnaliser les SSDT.

## Étapes suivantes

- [USB personnalisé](./usb.md) : traiter le mappage des ports.
- [Génération du chargeur d'amorçage](./generate.md) : fusionner les SSDT dans l'EFI final.
