# Assistant de configuration

L'assistant de configuration est le point d'entrée principal pour générer l'EFI. Il rassemble la plateforme, le modèle, les kexts et les arguments de démarrage dans un modèle de configuration ; les SSDT, l'USB, l'EDID et les thèmes viennent ensuite alimenter la même sortie.

## Mode simplifié et mode avancé

| Mode | Pour qui | Particularités |
| --- | --- | --- |
| Simplifié | Première utilisation, matériel courant | Options organisées autour des valeurs recommandées pour la plateforme, seuls les champs usuels sont affichés |
| Avancé | Besoin d'un contrôle fin | Édition de tous les champs, y compris les arguments de démarrage, les pilotes UEFI, les Booter Quirks, etc. |

Les deux modes écrivent la même configuration. Changer de mode ne fait pas perdre les valeurs déjà saisies.

## Sélections de base

1. **Plateforme CPU** : Intel ou AMD ; pour les plateformes Intel anciennes, le nom de code doit aussi être choisi correctement.
2. **Type de plateforme** : bureau, portable, mini-PC ou serveur.
3. **Nom de code de plateforme** : par exemple Ivy Bridge, Haswell, Skylake, Alder Lake, etc.
4. **Version de macOS cible** : détermine la plage de modèles disponibles et une partie des kexts.
5. **Modèle SMBIOS** : l'outil filtre les modèles compatibles selon la version de macOS ; changer de modèle peut aussi ajuster la version du système.

::: tip Plateforme et SSDT liés
Après modification de la plateforme CPU, du nom de code ou de la version de macOS, les SSDT de base sont recalculés automatiquement : les cases encore valides sont conservées et les nouvelles valeurs par défaut de la plateforme sont ajoutées. Les tables extraites et les AML locaux déjà ajoutés manuellement ne sont pas supprimés.
:::

## GPU

- **iGPU** : choisissez le modèle d'iGPU et le profil de framebuffer ; certaines plateformes nécessitent une injection EDID pour corriger les connecteurs.
- **dGPU** : choisissez les arguments de démarrage ou les Kext facultatifs selon la marque et le modèle du GPU.
- **Périphériques incompatibles** : possibilité de générer un SSDT de masquage pour éviter qu'un périphérique PCI incompatible perturbe le démarrage.

Les plateformes sans iGPU désactivent les options associées et l'injection EDID.

## Carte son et réseau

- **Carte son** : choisissez le layout-id ; le pilote AppleALC est utilisé par défaut. Selon la disposition des connecteurs de la carte mère, plusieurs ID peuvent devoir être essayés.
- **Carte réseau filaire** : choisissez le pilote selon la puce.
- **WiFi / Bluetooth** : les solutions Intel, Broadcom, Atheros et Qualcomm sont prises en charge différemment ; lorsqu'un patch est nécessaire, OCLP, SIP, AMFI, les arguments de démarrage et les blocages de noyau sont ajustés en conséquence.
- **WiFi USB** : choisissez le pilote tiers correspondant.

::: warning WiFi et OCLP
Certaines cartes Intel/Broadcom nécessitent un patch via OpenCore Legacy Patcher sur les systèmes récents. L'assistant signale les dépendances, mais le patch lui-même doit être appliqué en exécutant OCLP dans macOS.
:::

## Arguments de démarrage et pilotes UEFI

- **Arguments de démarrage** : regroupés par usage (débogage, GPU, réseau, gestion de l'énergie, etc.), chacun avec une explication.
- **Pilotes UEFI** : OpenRuntime, OpenCanopy, audio, systèmes de fichiers, etc. ; la fonction de thème nécessite une configuration OpenCanopy adaptée.
- **Booter Quirks** : propose des correctifs courants pour les blocages en EB, avec la possibilité d'ajuster chaque entrée manuellement.
- **Configuration Kernel** : inclut des correctifs comme la désactivation de la gestion de l'énergie.

## Vérifications avant génération

En bas de l'assistant, vous pouvez lancer directement « Générer l'EFI » ou cliquer sur « Suivant : SSDT personnalisés ». Quelle que soit l'entrée utilisée, le même pipeline de sortie est appliqué.

Avant de générer, vérifiez :

- [ ] le nom de code de plateforme et le modèle SMBIOS correspondent-ils au macOS cible ;
- [ ] la solution iGPU/dGPU correspond-elle au matériel réel ;
- [ ] le layout-id de la carte son correspond-il aux connecteurs de la carte mère ;
- [ ] le WiFi/Bluetooth nécessite-t-il un patch OCLP ;
- [ ] seuls les arguments de démarrage nécessaires ont-ils été conservés ;
- [ ] l'USB et l'EDID ont-ils déjà été traités.

## Étapes suivantes

- [SSDT personnalisés](./ssdt.md) : confirmer les patchs de plateforme et les tables ACPI supplémentaires.
- [Génération du chargeur d'amorçage](./generate.md) : vérifier le récapitulatif et produire l'EFI.
