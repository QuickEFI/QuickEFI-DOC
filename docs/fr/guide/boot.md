# Gestion du démarrage

La gestion du démarrage sert à entretenir l'EFI de l'ESP monté et à ajuster l'ordre de démarrage UEFI.

## Inspecter l'EFI

Une fois l'ESP monté, la page affiche l'arborescence du répertoire `EFI` :

- `EFI/BOOT/BOOTx64.efi` : point d'entrée de démarrage par défaut ;
- `EFI/OC/` : configuration, pilotes, ACPI et ressources OpenCore ;
- `EFI/Microsoft/` : répertoire de démarrage Windows (s'il existe).

Vous pouvez ouvrir le dossier depuis la page, ou sauvegarder directement l'ensemble du répertoire `EFI`.

## Sauvegarder et supprimer EFI/OC

- **Sauvegarder** : copier le `EFI/OC` actuel vers un emplacement choisi, ou créer une sauvegarde horodatée ;
- **Supprimer** : retirer `EFI/OC`, par exemple pour nettoyer une configuration corrompue.

::: danger Sauvegardez avant de supprimer
Après la suppression de `EFI/OC`, OpenCore ne pourra plus démarrer. Assurez-vous de disposer d'une sauvegarde récupérable ou d'une clé USB démarrable.
:::

## Entrées de démarrage UEFI

Sous Windows, `bcdedit` permet de lister les entrées de démarrage UEFI et de définir OpenCore comme entrée par défaut :

1. ouvrez **Gestion du démarrage** ;
2. consultez la liste actuelle des entrées de démarrage ;
3. sélectionnez l'entrée contenant OpenCore et définissez-la par défaut ;
4. redémarrez pour vérifier.

Vous pouvez aussi utiliser directement `bcdedit /enum firmware` sous Windows pour consulter les entrées d'origine. Le nom des entrées de démarrage varie selon la carte mère ; il contient généralement `OpenCore`, `EFI` ou le modèle du disque.

## Remarques pour le double démarrage

- n'écrasez que `EFI/BOOT` et `EFI/OC`, ne supprimez pas `EFI/Microsoft` ;
- si l'entrée de démarrage Windows a disparu, lancez la réparation du démarrage sous Windows, ou recréez l'entrée de démarrage UEFI ;
- si OpenCore ne démarre plus après un changement d'ordre de démarrage, sélectionnez temporairement Windows dans le menu de démarrage du BIOS.

## Pages liées

- [Montage des partitions](./mount.md) : monter d'abord l'ESP.
- [Génération du chargeur d'amorçage](./generate.md) : réécrire l'EFI.
- [Questions fréquentes](./faq.md) : diagnostic des entrées de démarrage et du chargeur d'amorçage.
