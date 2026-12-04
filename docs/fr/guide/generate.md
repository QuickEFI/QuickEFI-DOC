# Génération du chargeur d'amorçage

La génération du chargeur d'amorçage est la sortie de tout le processus. Elle rassemble les résultats de l'assistant de configuration, des SSDT, de l'USB, de l'EDID et des thèmes, puis produit un EFI directement utilisable.

## Vérifications avant génération

Avant de cliquer sur le bouton de génération, vérifiez chaque point :

- [ ] la plateforme, le nom de code de plateforme et le modèle SMBIOS correspondent au macOS cible ;
- [ ] la solution iGPU/dGPU et les arguments de démarrage correspondent au matériel ;
- [ ] le layout-id de la carte son correspond aux connecteurs de la carte mère ;
- [ ] les dépendances OCLP du WiFi/Bluetooth sont connues ;
- [ ] les SSDT de base sont entièrement cochés et les SSDT supplémentaires ne présentent pas de conflit ;
- [ ] le mappage des ports USB correspond aux connecteurs réels ;
- [ ] l'EDID a été injecté si un correctif HDMI/DP est nécessaire ;
- [ ] le thème et `PickerVariant` sont conformes à ce qui est attendu.

La page affiche un récapitulatif de la configuration courante. La génération montre sa progression et ses journaux ; en cas d'échec, l'étape concernée est indiquée.

## Écrire dans un dossier

Cette méthode est recommandée pour une première utilisation :

1. choisissez le dossier de sortie ;
2. lancez la génération et attendez la fin ;
3. ouvrez le dossier de sortie et vérifiez la présence de `EFI/BOOT`, `EFI/OC`, `EFI/OC/Kexts`, `EFI/OC/ACPI` et `config.plist` ;
4. copiez l'EFI sur l'ESP d'une clé USB de secours et validez le démarrage.

L'écriture dans un dossier ne nécessite pas de droits administrateur et ne modifie pas les disques de la machine.

## Écrire sur la partition ESP

L'écriture sur l'ESP nécessite des droits administrateur. Le déroulement habituel est le suivant :

1. choisissez la partition ESP cible (vous pouvez d'abord la vérifier avec [Montage des partitions](./mount.md)) ;
2. choisissez « Sauvegarder puis écraser » ou « Fusionner et écraser directement » ;
3. confirmez l'écriture ;
4. une fois la génération terminée, `EFI/OC/config.plist` est vérifié.

Différences entre les deux modes d'écrasement :

| Mode | Comportement |
| --- | --- |
| Sauvegarder puis écraser | Crée `EFI-backup-<timestamp>` sur la même partition, puis écrase `EFI/BOOT` et `EFI/OC` |
| Fusionner et écraser directement | Écrase directement `EFI/BOOT` et `EFI/OC` sans créer de sauvegarde |

Dans les deux cas, seuls `EFI/BOOT` et `EFI/OC` sont écrasés ; les dossiers d'autres éditeurs, comme Microsoft, ne sont pas supprimés. C'est ce qui permet d'utiliser cette méthode sans risque sur une machine en double démarrage.

::: warning L'écriture comporte des risques
Écrire sur la mauvaise partition peut empêcher le système existant de démarrer. Avant d'écrire, vérifiez le disque et la partition cibles, conservez une sauvegarde externe et assurez-vous de disposer d'un moyen de récupération.
:::

## Vérification et gestion des échecs

Une fois la génération terminée, `EFI/OC/config.plist` est vérifié. Causes d'échec courantes :

::: details Privilèges insuffisants
Relancez QuickEFI en tant qu'administrateur. L'énumération et le montage de l'ESP, la lecture ACPI et l'écriture sur disque nécessitent une élévation de privilèges.
:::

::: details Espace insuffisant sur l'ESP
L'ESP ne fait généralement que 100 à 300 MB. Supprimez les anciens dossiers `EFI-backup-*`, ou effacez les ressources Kext/thème inutiles, puis réessayez.
:::

::: details Échec de la vérification de config.plist
Il s'agit souvent d'une entrée Kext, ACPI ou pilote pointant vers un fichier inexistant. Revenez à l'étape correspondante pour vérifier les cases cochées et régénérez ; vous pouvez aussi consulter le journal pour identifier le fichier manquant.
:::

::: details Impossible de démarrer après l'écriture
Démarrez d'abord depuis la clé USB de secours pour confirmer que l'EFI lui-même fonctionne, puis vérifiez l'ordre de démarrage du BIOS et Secure Boot. Conservez `EFI-backup-*` pour pouvoir revenir en arrière.
:::

## Historique

Chaque génération d'EFI réussie enregistre un instantané de la configuration ; vous pouvez le consulter, le recharger ou l'exporter à nouveau depuis l'[Historique](./history.md).

## Étapes suivantes

- Entretenir l'ESP après l'écriture : [Gestion du démarrage](./boot.md)
- Mettre à jour les ressources après l'installation : [Mise à jour des ressources](./resources.md)
- En cas de problème de démarrage : [Questions fréquentes](./faq.md)
