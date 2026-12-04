# Montage des partitions

La page de montage des partitions permet de consulter les partitions ESP/EFI de la machine et de les monter sur une lettre de lecteur temporaire, afin d'inspecter ou de remplacer l'EFI.

## Ce que permet la page

- lister les partitions ESP/EFI des disques de la machine ;
- les monter sur une lettre de lecteur temporaire ;
- ouvrir directement le dossier monté ;
- démonter une fois terminé pour libérer la lettre de lecteur.

## Étapes

1. lancez QuickEFI en tant qu'administrateur ;
2. ouvrez **Montage des partitions** ;
3. repérez la partition ESP correspondant au disque cible et cliquez sur monter ;
4. une fois le montage réussi, ouvrez le dossier et vérifiez le répertoire `EFI` ;
5. cliquez sur démonter une fois l'opération terminée.

::: warning Droits administrateur requis
L'énumération et le montage de l'ESP nécessitent des droits administrateur. Sans élévation de privilèges, la liste peut être vide ou les boutons indisponibles.
:::

## Que faire après le montage

- consulter les dossiers `EFI/BOOT` et `EFI/OC` existants ;
- sauvegarder manuellement l'ensemble du répertoire `EFI` ;
- écrire sur l'ESP avec [Génération du chargeur d'amorçage](./generate.md) ;
- sauvegarder ou supprimer `EFI/OC` avec [Gestion du démarrage](./boot.md).

## Problèmes courants

::: details La partition ESP n'apparaît pas
Vérifiez que les privilèges ont bien été élevés et que le disque utilise une table de partitions GPT/GUID. Certains disques USB externes ou disques derrière un contrôleur RAID peuvent ne pas être énumérés.
:::

::: details Échec du montage
Il peut s'agir d'un conflit de lettre de lecteur ou d'une partition occupée par un autre programme. Démontez les montages existants, fermez les fenêtres de l'explorateur, puis réessayez.
:::

::: details Le dossier reste visible après le démontage
Le démontage ne fait que retirer la lettre de lecteur ; une fenêtre déjà ouverte peut continuer à afficher un contenu en cache. Il suffit de la fermer.
:::
