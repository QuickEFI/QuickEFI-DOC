# Mise à jour des ressources

QuickEFI embarque un jeu de ressources OpenCore et Kext. La page de mise à jour des ressources sert à récupérer de nouvelles versions, afin que la prochaine génération d'EFI utilise un chargeur d'amorçage et des pilotes plus récents.

## Contenu des mises à jour

- **OpenCore** : cœur du chargeur d'amorçage, pilotes et outils ;
- **Kext** : paquets de pilotes courants ;
- **OCLP et ressources d'exécution** : mises à jour séparées par module fonctionnel.

La page affiche la version actuelle, les versions disponibles et la date de mise à jour. Une fois le téléchargement terminé, la nouvelle version est utilisée automatiquement à la prochaine génération d'EFI.

## Opérations

1. ouvrez **Mise à jour des ressources** et consultez les éléments pouvant être mis à jour ;
2. sélectionnez les ressources à mettre à jour et lancez le téléchargement ;
3. attendez la fin de la vérification et de la décompression ;
4. revenez à la génération du chargeur d'amorçage et régénérez l'EFI.

Le téléchargement de miroirs et le retour aux versions intégrées sont pris en charge. En cas d'échec, vous pouvez revenir aux ressources intégrées sans affecter l'EFI existant.

## Quand mettre à jour

- une nouvelle version d'OpenCore corrige un problème de démarrage ou ajoute la prise en charge d'une plateforme ;
- de nouveaux Kext sont nécessaires pour une nouvelle version de macOS ;
- les ressources liées aux thèmes ou à OCLP doivent être synchronisées ;
- si votre EFI actuel fonctionne correctement, il n'est pas nécessaire de mettre à jour à chaque publication.

::: warning Sauvegardez avant de mettre à jour
L'EFI régénéré après une mise à jour d'OpenCore ou des Kext constitue une nouvelle configuration. Avant d'écrire sur l'ESP, conservez une sauvegarde de l'EFI démarrable actuel et ne remplacez celui-ci qu'après avoir confirmé que la nouvelle version démarre.
:::

## Versions et compatibilité

- il existe des relations de compatibilité entre la version d'OpenCore, la version de macOS et les versions de Kext ;
- l'assistant de configuration choisit les versions de ressources selon le macOS cible ;
- si vous avez remplacé manuellement des fichiers dans `EFI/OC`, la mise à jour des ressources ne fusionne pas automatiquement ces modifications.

## Étapes suivantes

- [Génération du chargeur d'amorçage](./generate.md) : régénérer l'EFI avec les nouvelles ressources.
- [Historique](./history.md) : revenir à une configuration antérieure.
