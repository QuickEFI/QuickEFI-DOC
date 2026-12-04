# Gestion des thèmes

La gestion des thèmes contrôle l'apparence de l'interface de démarrage OpenCore. QuickEFI permet de choisir un thème déjà téléchargé, d'en installer un depuis la boutique de thèmes, ou d'en créer un en partant du modèle GoldenGate.

## Trois onglets

### Choisir un thème

- gérer les thèmes téléchargés et le thème intégré GoldenGate ;
- après application, le nom du thème est écrit dans `PickerVariant` de `config.plist` ;
- lors de l'export de l'EFI, le dossier `Resources` du thème est superposé à `EFI/OC/Resources`.

### Boutique de thèmes

L'index est récupéré à partir de l'URL de la liste de thèmes définie dans Préférences → « Sources de ressources » :

1. parcourez la liste des thèmes et consultez l'aperçu, l'auteur, la version et les étiquettes ;
2. téléchargez le paquet du thème et vérifiez-le avec la valeur `sha256` de l'index ;
3. en cas d'échec du téléchargement, basculez sur l'adresse miroir indiquée dans `mirrors` ;
4. après installation, le thème peut être appliqué dans « Choisir un thème ».

Le format de l'index des thèmes est décrit dans [Sources de ressources et format d'index](../reference/index-format.md#index-des-themes).

### Créer un thème

En partant du modèle GoldenGate, remplacez un à un les emplacements d'icônes, d'audio et de polices :

- les icônes se trouvent dans `Resources/Image/<Vendor>/<Name>/` et peuvent être au format `.icns` ou `.png` ;
- `Resources/Font`, `Resources/Audio` et `Resources/Label` peuvent être remplacés ;
- une fois terminé, exportez un zip que vous pouvez distribuer vous-même ou proposer à l'index des thèmes.

## Structure d'un paquet de thème

Une fois décompressé, le zip d'un thème doit contenir au minimum :

```text
Resources/
└── Image/
    └── <Vendor>/
        └── <Name>/
            ├── *.icns
            └── *.png
```

Dossiers facultatifs :

```text
Resources/
├── Font/
├── Audio/
└── Label/
```

La valeur de `PickerVariant` est `Vendor\Name` et doit correspondre à la structure des dossiers.

## Application et export

Après application d'un thème :

- `PickerVariant` de `config.plist` reçoit la valeur correspondante ;
- lors de l'export de l'EFI, les ressources du thème sont copiées dans `EFI/OC/Resources` ;
- si OpenCanopy est activé, l'interface de démarrage utilise le nouveau thème.

::: tip Sauvegardez d'abord le thème d'origine
Avant d'écraser `EFI/OC/Resources`, il est conseillé de conserver le dossier d'origine : en cas d'icône manquante ou d'anomalie de l'interface de démarrage, vous pourrez revenir en arrière immédiatement.
:::

## Problèmes courants

::: details Le thème ne s'applique pas
Vérifiez que `PickerVariant` correspond bien au nom du dossier du thème, puis contrôlez le pilote OpenCanopy et la configuration `Misc/Boot/PickerMode`. Certains thèmes dépendent aussi des polices présentes dans `Resources/Font`.
:::

::: details Icônes manquantes
Le paquet du thème ne fournit peut-être qu'une partie des icônes. En l'absence d'image, OpenCore revient aux icônes par défaut ; réinstallez le paquet complet ou complétez les fichiers de `Resources/Image`.
:::

::: details Échec de la vérification au téléchargement
La valeur `sha256` de l'index ne correspond pas au fichier, probablement parce que le miroir n'est pas synchronisé. Réessayez avec une autre adresse `mirrors`, ou contactez le mainteneur de l'index pour qu'il mette à jour la somme de contrôle.
:::
