# USB personnalisé

macOS impose des limites strictes au nombre de ports USB. L'objectif de la personnalisation USB est de générer un mappage ne contenant que les ports réellement utilisables, afin de rétablir la veille, le branchement à chaud et l'alimentation USB.

La personnalisation USB de QuickEFI repose sur `UTBMap.kext` de USBToolBox ; la liste des ports est intégrée directement dans la page, sans fenêtre modale.

## Déroulement

1. Ouvrez **USB personnalisé** et lancez le scan des contrôleurs et des ports de la machine.
2. Le premier scan prend environ **10 à 30 secondes** ; les contrôleurs XHCI et le périphérique actuellement connecté à chaque port sont listés.
3. Cochez les ports réellement utilisés et choisissez un type pour chacun :

   | Type | Cas d'usage |
   | --- | --- |
   | USB2 | Connecteurs limités à l'USB 2.0, ou récepteurs clavier/souris |
   | USB3 | Connecteurs USB 3.x |
   | Type-C | Connecteurs réversibles prenant en charge l'Alternate Mode |
   | Interne | Périphériques internes : Bluetooth, webcam, lecteur de cartes, etc. |

4. Vous pouvez surveiller un nouveau périphérique branché pour localiser automatiquement son port, ou ajouter manuellement un port vide.
5. Après confirmation, `UTBMap.kext` est généré et l'outil active automatiquement USBToolBox + UTBMap.

## Nombre de ports

macOS reconnaît généralement au maximum 15 ports par contrôleur. Un connecteur USB3 occupe à la fois un port USB2 et un port USB3 : le nombre de connecteurs réellement disponibles est donc souvent inférieur au nombre de connecteurs physiques. Il est conseillé de ne cocher que les ports réellement nécessaires :

- conservez les connecteurs arrière et avant que vous utilisez régulièrement ;
- le Bluetooth interne et la webcam doivent impérativement être conservés ;
- les connecteurs inutilisés peuvent être décochés pour réduire l'occupation des ports.

## Différences entre plateformes

| Plateforme | Scan local | Description |
| --- | --- | --- |
| Windows | Pris en charge | Utilise les interfaces du système pour énumérer les contrôleurs et les ports |
| macOS | Pas de scan automatique | Ajout manuel des ports possible |
| Linux | Pas de scan automatique | Ajout manuel des ports possible |

:::: tip Personnaliser l'USB depuis un autre système
Si la machine cible tourne sous Windows, le plus précis est d'exécuter QuickEFI directement sous Windows pour effectuer le scan. Si elle ne dispose que de macOS, vous pouvez ajouter les ports manuellement, ou effectuer d'abord le scan sous Windows PE / depuis un Windows installé sur un autre disque.
::::

## Après la génération

- `UTBMap.kext` est placé dans `EFI/OC/Kexts` de l'EFI final ;
- `config.plist` active automatiquement USBToolBox et UTBMap et définit les blocages de noyau correspondants ;
- une nouvelle génération de l'EFI se fonde sur les cases cochées à ce moment-là : les ports décochés ne sont pas conservés.

## Problèmes courants

::: details Aucun contrôleur détecté
Vérifiez que l'application est lancée en tant qu'administrateur et que le contrôleur XHCI est bien activé dans le BIOS. Certaines plateformes anciennes disposent à la fois de EHCI et de XHCI, qui doivent être traités séparément.
:::

::: details Bluetooth ou webcam hors service
Les périphériques internes sont généralement reliés au bus USB : le port correspondant doit être défini sur « Interne » et rester coché. Décocher tous les ports internes rend le Bluetooth, la webcam ou le lecteur de cartes inutilisables.
:::

::: details Réveil immédiat après la mise en veille
Il s'agit souvent d'un port interne identifié comme périphérique amovible. Définissez les ports internes (Bluetooth, webcam, etc.) sur « Interne » et vérifiez qu'aucun port inutilisé n'est mappé par erreur.
:::
