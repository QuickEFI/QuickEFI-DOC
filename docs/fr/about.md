# À propos de QuickEFI

QuickEFI est un outil gratuit et hors-ligne de configuration du chargeur d'amorçage OpenCore, dont l'objectif est de permettre à un utilisateur ordinaire de mener à bien tout le processus, de l'identification du matériel à la génération de l'EFI.

Il est issu d'un fork de [RapidEFI](https://github.com/JeoJay127/RapidEFI-Tool) : il reprend ses règles de configuration et le flux recommandé par OpenCore/Dortania, et réorganise les fonctionnalités en trois sections :

- **Informations matériel** : CPU, carte mère, GPU, carte son, carte réseau, WiFi, Bluetooth, disques, contrôleurs USB et écran ;
- **Génération du chargeur d'amorçage** : assistant de configuration, SSDT personnalisés, USB personnalisé, EDID personnalisé, génération du chargeur d'amorçage, gestion des thèmes, historique ;
- **Utilitaires** : gestion des images, patchs OCLP, mise à jour des ressources, montage des partitions, gestion du démarrage, questions fréquentes.

## Liens du projet

- [Dépôt principal QuickEFI](https://github.com/QuickEFI/QuickEFI)
- [Dernière version publiée](https://github.com/QuickEFI/QuickEFI/releases/latest)
- [Signaler un problème](https://github.com/QuickEFI/QuickEFI/issues)
- [Dépôt de la documentation](https://github.com/QuickEFI/QuickEFI-DOC)

## Amont et licence

Les règles de configuration et les versions historiques de QuickEFI proviennent de [JeoJay127/RapidEFI-Tool](https://github.com/JeoJay127/RapidEFI-Tool), dont le copyright appartient à © 2024 JeoJay.

Ce projet est publié sous [GNU Affero General Public License version 3 (AGPL-3.0)](https://github.com/QuickEFI/QuickEFI-DOC/blob/main/LICENSE) :

- vous pouvez l'utiliser, le modifier et le redistribuer librement ;
- vous devez conserver les mentions de copyright et de licence d'origine ;
- les versions modifiées doivent fournir leur code source sous la même licence.

Si vous souhaitez uniquement utiliser la version amont, consultez [RapidEFI](https://github.com/JeoJay127/RapidEFI-Tool).

## Projets liés

- [OpenCorePkg](https://github.com/acidanthera/OpenCorePkg) : spécification du chargeur d'amorçage et de la configuration
- [Dortania OpenCore Install Guide](https://dortania.github.io/OpenCore-Install-Guide/) : guide d'installation et de dépannage
- [USBToolBox](https://github.com/USBToolBox/tool) : mappage des ports USB et UTBMap
- [WhateverGreen](https://github.com/acidanthera/WhateverGreen) : connecteurs iGPU et injection EDID
- [OpenCore-Legacy-Patcher](https://github.com/dortania/OpenCore-Legacy-Patcher) : patchs pour anciens modèles

## Site de documentation

Ce site est construit avec [VitePress](https://vitepress.dev/) ; son code source se trouve dans [QuickEFI-DOC](https://github.com/QuickEFI/QuickEFI-DOC) et il est déployé automatiquement par GitHub Actions après un push sur `main`.

Si vous constatez une erreur dans la documentation ou souhaitez ajouter un cas d'usage, n'hésitez pas à ouvrir une Issue ou une Pull Request dans le dépôt de la documentation.

::: warning Avertissement
L'installation d'un Hackintosh comporte des risques : perte de données ou système incapable de démarrer. Sauvegardez vos données et assumez ces risques. QuickEFI ne garantit pas qu'une combinaison matérielle donnée parviendra à démarrer macOS.
:::
