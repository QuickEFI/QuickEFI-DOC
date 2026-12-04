# EDID personnalisé

L'injection EDID sert à corriger les écrans noirs, les résolutions anormales ou les fréquences de rafraîchissement limitées des iGPU Intel sur les connecteurs HDMI/DP. QuickEFI écrit l'EDID de l'écran dans les `DeviceProperties` de l'iGPU, appliqués avec l'EFI.

::: info Périmètre d'application
La personnalisation EDID concerne les trois connecteurs de l'iGPU Intel : `AAPL00`, `AAPL01`, `AAPL02`, correspondant à `override-no-connect` de WhateverGreen. Les plateformes sans iGPU désactivent cette fonction.
:::

## Obtenir l'EDID

Trois méthodes sont disponibles :

1. **Lire l'écran de la machine** : l'outil liste les écrans actuellement connectés et leur EDID ;
2. **Importer un fichier** : sélection d'un EDID au format `.bin` ;
3. **Coller une valeur hexadécimale** : copie des 128/256 octets d'un EDID depuis un autre outil.

## Affecter les connecteurs

Chaque connecteur d'iGPU peut recevoir un écran, ou être affecté automatiquement selon le type de connexion :

- **HDMI** : courant sur les téléviseurs et certains écrans ;
- **DP** : connecteurs DisplayPort ;
- **VGA** : écrans anciens ou configurations avec adaptateur.

L'affectation automatique associe les écrans en fonction du type de connexion du connecteur. Si la numérotation des connecteurs ne correspond pas aux ports physiques, ajustez-la manuellement.

## Emplacement d'écriture

Lors de la génération de l'EFI, l'EDID est écrit dans `DeviceProperties` de `config.plist` :

```text
PciRoot(0x0)/Pci(0x2,0x0)
└── AAPL00,override-no-connect = <données EDID>
```

Le connecteur reste cohérent avec celui sélectionné pour l'iGPU lors de la génération de l'EFI. Une nouvelle génération de l'EFI écrase les valeurs injectées précédemment.

## Points d'attention

- La correspondance entre la numérotation des connecteurs et les ports du framebuffer varie selon la plateforme : ne vous fiez pas uniquement à la sérigraphie de la carte mère.
- Injecter l'EDID d'un mauvais écran peut provoquer un écran noir ou une résolution anormale ; ne modifiez qu'un connecteur à la fois.
- Si vous utilisez la sortie du dGPU, l'injection EDID sur l'iGPU n'est généralement pas nécessaire.
- Après modification, validez d'abord avec une clé USB de secours, puis écrivez sur l'ESP une fois l'affichage confirmé.

## Problèmes courants

::: details L'écran reste noir après l'injection
Vérifiez que l'écran est branché sur le connecteur correspondant à l'iGPU et que le port est bien activé dans la configuration du framebuffer. Certaines plateformes nécessitent de définir à la fois `framebuffer-conX-enable` et le type de connecteur.
:::

::: details Comment revenir en arrière
Supprimez l'entrée `AAPL0x,override-no-connect` correspondante dans `DeviceProperties`, ou régénérez depuis l'historique une configuration sans injection EDID.
:::

## Étapes suivantes

- [Génération du chargeur d'amorçage](./generate.md) : fusionner l'injection EDID dans l'EFI final.
- [Questions fréquentes](./faq.md) : diagnostic lié à l'affichage et aux connecteurs.
