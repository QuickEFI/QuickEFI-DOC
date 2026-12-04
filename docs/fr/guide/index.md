# Vue d'ensemble du guide

QuickEFI est un outil de configuration du chargeur d'amorçage OpenCore destiné à un public non expert : on commence par identifier le matériel, on choisit la plateforme et les kexts dans l'assistant, on personnalise les SSDT, l'USB et l'EDID, puis on écrit l'EFI dans un dossier ou directement sur la partition ESP.

C'est un fork de [RapidEFI](https://github.com/JeoJay127/RapidEFI-Tool), qui reprend ses règles de configuration et le flux recommandé par OpenCore/Dortania, et réorganise les pages fonctionnelles autrefois juxtaposées en trois sections.

## Les trois sections

| Section | Pages incluses | À quel problème elle répond |
| --- | --- | --- |
| **Informations matériel** | Informations matériel | Quelle est la configuration de cette machine ? Peut-elle faire tourner macOS ? Quels kexts sont nécessaires ? |
| **Génération du chargeur d'amorçage** | Assistant de configuration, SSDT personnalisés, USB personnalisé, EDID personnalisé, génération du chargeur d'amorçage, gestion des thèmes, historique | Le processus complet, du choix de la plateforme à l'EFI final |
| **Utilitaires** | Gestion des images, patchs OCLP, mise à jour des ressources, montage des partitions, gestion du démarrage, questions fréquentes | Support d'installation, mises à jour des ressources et maintenance de l'EFI |

Les pages de la section « Génération du chargeur d'amorçage » partagent une même configuration : les choix effectués à n'importe quelle étape sont fusionnés dans l'EFI généré à la fin. Après un changement de plateforme, les SSDT de base sont recalculés pour la nouvelle plateforme et les cases toujours valides sont conservées.

## Flux de travail complet

1. **Informations matériel** : actualisez le matériel de la machine ; pour un autre ordinateur, importez son rapport matériel et le dossier des tables ACPI.
2. **Assistant de configuration** : confirmez la plateforme CPU, le nom de code de plateforme, la version de macOS et le modèle, puis ajustez si besoin le GPU, la carte son, le réseau et les arguments de démarrage.
3. **SSDT personnalisés** : confirmez les patchs de base ; extrayez si nécessaire les tables ACPI de la machine, ou ajoutez des tables prédéfinies et des AML locaux.
4. **USB personnalisé** : scannez les ports, cochez les connecteurs réellement utilisés, définissez leur type et générez `UTBMap.kext`.
5. **EDID personnalisé** (facultatif) : affectez les EDID d'écran aux connecteurs de l'iGPU pour corriger les écrans noirs HDMI/DP.
6. **Gestion des thèmes** (facultatif) : choisissez ou créez un thème pour l'interface de démarrage OpenCore.
7. **Génération du chargeur d'amorçage** : vérifiez le récapitulatif, puis écrivez dans un dossier ou sur l'ESP ; pour une première génération, écrivez dans un dossier et validez avec une clé USB de secours.

Les détails sont décrits dans [Flux de travail complet](./workflow.md).

## Choisir votre parcours

::: tip Première utilisation de QuickEFI
Commencez par [Démarrage rapide](./quick-start.md) : vérifiez d'abord le BIOS et le support d'installation, puis configurez chaque point en suivant le [Flux de travail complet](./workflow.md). Pour une première génération, écrivez uniquement dans un dossier, pas directement sur l'ESP.
:::

::: tip Créer un EFI pour un autre ordinateur
Importez le rapport matériel et le dossier des tables ACPI de la machine cible dans la page « Informations matériel », puis ouvrez l'assistant de configuration. Les SSDT et les kexts correspondront mieux au matériel visé. Voir [Informations matériel](./hardware.md).
:::

::: tip Vous maintenez simplement un EFI existant
Vous pouvez utiliser directement [Montage des partitions](./mount.md), [Gestion du démarrage](./boot.md), [Mise à jour des ressources](./resources.md) et [Gestion des thèmes](./theme.md), sans repasser par l'assistant complet.
:::

## Limites du périmètre

- QuickEFI ne garantit pas qu'un matériel donné démarrera macOS du premier coup. Le résultat généré n'est qu'un point de départ vérifiable : validez-le sur la machine réelle.
- L'énumération et le montage de l'ESP, l'écriture sur disque et la lecture des tables ACPI locales nécessitent des droits administrateur.
- L'application de bureau est validée de la manière la plus complète sous Windows ; la compilation, les icônes et les opérations sur les partitions sous macOS/Linux n'ont pas encore été entièrement vérifiées sur matériel réel.
- Les limitations détaillées se trouvent dans [Remarques](../reference/notes.md).
