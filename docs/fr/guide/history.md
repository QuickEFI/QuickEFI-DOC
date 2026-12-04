# Historique

Chaque génération d'EFI réussie enregistre un instantané de la configuration. L'historique permet de revoir les options utilisées, de recharger une configuration pour continuer à l'éditer, ou de l'exporter à nouveau directement.

## Ce que l'on peut faire

- **Consulter** : afficher la plateforme, le modèle, les kexts, les SSDT, l'USB et l'EDID utilisés lors d'une génération.
- **Recharger** : charger une configuration historique dans la session courante et la modifier à partir de là.
- **Exporter à nouveau** : régénérer l'EFI avec les réglages de l'époque, sans modifier la configuration.

## Quand l'utiliser

- après la modification d'un kext ou d'un SSDT, le système ne démarre plus et vous devez revenir à la dernière configuration fonctionnelle ;
- une même machine doit disposer de plusieurs EFI pour différentes versions de macOS ;
- vous créez des EFI pour plusieurs machines au matériel similaire et souhaitez réutiliser une configuration existante ;
- vous voulez comparer deux configurations avant d'écrire sur l'ESP.

## Remarques

- L'historique conserve un instantané de la configuration, pas l'ensemble des fichiers EFI générés à l'époque ; un nouvel export utilise les versions de ressources actuelles.
- Si OpenCore ou les Kext ont été mis à jour entre-temps, un nouvel export utilisera les nouvelles ressources et non les anciennes versions.
- Après le chargement d'une configuration historique, un changement de plateforme déclenche toujours le recalcul des SSDT de base.

## Étapes suivantes

- [Génération du chargeur d'amorçage](./generate.md) : produire à nouveau l'EFI.
- [Mise à jour des ressources](./resources.md) : gérer les versions d'OpenCore et des Kext.
