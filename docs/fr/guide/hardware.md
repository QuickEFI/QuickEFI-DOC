# Informations matériel

La page Informations matériel répond à trois questions : quelle est la configuration de cette machine, jusqu'où peut-on raisonnablement aller sous macOS, et quels kexts et patchs choisir ensuite.

## Lire le matériel de la machine

Ouvrez la page et cliquez sur **Actualiser les informations matériel** ; QuickEFI lit alors :

- le CPU et le nom de code de plateforme ;
- la marque, le modèle et le chipset de la carte mère ;
- la capacité et la fréquence de la mémoire ;
- les GPU (iGPU et dGPU) ;
- la carte son et son layout ;
- la carte réseau filaire, le WiFi et le Bluetooth ;
- les disques et les contrôleurs USB ;
- l'écran et son EDID.

Les résultats de détection servent de valeurs par défaut à l'assistant de configuration. Si la plateforme CPU ou la carte mère est mal identifiée, vous pouvez la corriger manuellement dans l'assistant.

## Indications de compatibilité

Chaque catégorie de matériel affiche un état de compatibilité :

| État | Signification |
| --- | --- |
| Compatible | Généralement utilisable directement, ou kext mature disponible |
| Partiellement compatible | Nécessite des Kext, des patchs supplémentaires, ou certaines fonctions sont limitées (AirDrop, Sidecar, par exemple) |
| Incompatible | Nécessite un changement de matériel, le masquage du périphérique, ou ne peut pas être utilisé sur cette plateforme |

::: warning Une indication n'est pas une garantie
Les diagnostics de compatibilité reposent sur des règles internes et des cas connus ; ils ne garantissent pas le démarrage. Le résultat final dépend de la révision exacte du matériel, du BIOS et de la configuration.
:::

## Exporter et importer un rapport matériel

La page Informations matériel permet d'exporter le rapport matériel et les tables ACPI de la machine, mais aussi d'importer les données d'un autre ordinateur :

1. exportez le rapport matériel et le dossier des tables ACPI sur la machine cible ;
2. importez le rapport matériel sur la machine courante et, si nécessaire, sélectionnez en même temps le dossier des tables ACPI ;
3. l'assistant de configuration utilise les données importées comme valeurs par défaut ;
4. lors de la personnalisation des SSDT, vous pouvez extraire ou générer des patchs à partir des tables ACPI importées.

Pour créer un EFI destiné à un autre ordinateur, il est conseillé de fournir également le dossier des tables ACPI de cette machine ; sinon, certains SSDT devront se contenter des tables prédéfinies génériques.

## Générer une configuration recommandée en un clic

Une fois la détection matérielle vérifiée, cliquez sur la génération de configuration recommandée :

- sélection automatique de la plateforme CPU, du nom de code de plateforme et du modèle SMBIOS ;
- recommandation des kexts iGPU/dGPU, réseau, WiFi et Bluetooth selon le matériel ;
- sélection automatique des SSDT de base ;
- passage à l'assistant de configuration pour affiner les réglages.

La configuration automatique n'est qu'un point de départ. Avant d'installer, vérifiez chaque point, en particulier les options liées au GPU, à la carte réseau et au WiFi/OCLP.

## Problèmes de détection courants

::: details Plateforme CPU mal identifiée
Sélectionnez manuellement la bonne plateforme CPU et le bon nom de code dans l'assistant de configuration. Les plateformes anciennes ou les échantillons d'ingénierie (ES/QS) peuvent ne pas être détectés automatiquement.
:::

::: details La carte réseau sans fil n'apparaît pas
Certaines cartes USB ou interfaces non standard n'apparaissent pas dans la liste du matériel. Vous pouvez choisir manuellement la solution WiFi/Bluetooth dans l'assistant de configuration ; les cartes Intel nécessitent généralement OCLP ou `itlwm`.
:::

::: details Seule une partie des GPU est affichée
Les machines virtuelles, les GPU sans sortie ou les périphériques sans pilote peuvent ne pas être lus complètement. Vérifiez avec les informations système ou le Gestionnaire de périphériques de Windows, puis sélectionnez manuellement dans l'assistant de configuration.
:::

## Étapes suivantes

- [Assistant de configuration](./wizard.md) : choisir la plateforme, le modèle et les kexts selon le matériel.
- [SSDT personnalisés](./ssdt.md) : traiter les patchs de plateforme et les tables ACPI.
