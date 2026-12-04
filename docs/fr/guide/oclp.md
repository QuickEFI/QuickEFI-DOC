# Patchs OCLP

OpenCore Legacy Patcher (OCLP) permet de rétablir des fonctionnalités sur les anciens modèles ou sur du matériel récent non pris en charge, sous des versions plus récentes de macOS. QuickEFI prépare les ressources et la configuration liées à OCLP ; le patch lui-même doit être appliqué en exécutant OCLP dans macOS.

## Ce que permet la page

- lister les différentes branches d'OCLP et les versions de KDK correspondantes ;
- configurer un index OCLP personnalisé ;
- configurer un préfixe d'accélération GitHub ;
- consulter les notes de version et les liens de téléchargement.

## Quand OCLP est nécessaire

- un ancien iGPU Intel perd l'accélération matérielle sur un système récent ;
- certaines cartes réseau sans fil Broadcom/Intel nécessitent un root patch pour retrouver leurs fonctionnalités ;
- un ancien modèle doit contourner la vérification de modèle ou retrouver un pilote graphique ;
- vous utilisez la solution KDK d'OCLP pour gérer les capacités liées à Metal.

Lorsque vous choisissez dans l'assistant de configuration une solution WiFi nécessitant OCLP, les kexts, SIP, AMFI, les arguments de démarrage et les blocages de noyau associés sont ajustés en conséquence. Ces réglages ne font que préparer le patch ; ils ne remplacent pas OCLP lui-même.

## Flux recommandé

1. terminez dans QuickEFI la configuration de la plateforme et du WiFi/GPU, puis générez l'EFI ;
2. installez macOS et vérifiez que le système démarre ;
3. téléchargez et exécutez dans macOS la version d'OCLP correspondante ;
4. installez le root patch en suivant les instructions d'OCLP ;
5. après redémarrage, vérifiez l'accélération graphique, le WiFi, le Bluetooth, etc.

::: warning Démarrez d'abord, patchez ensuite
N'appliquez pas de patch OCLP sans disposer d'un EFI démarrable. Le patch modifie le volume système : en cas de problème, vous devez pouvoir revenir en arrière ou réinstaller.
:::

## Index personnalisé

Préférences → « Sources de ressources » permet de configurer l'URL d'un index OCLP, au format JSON (`schema = 1`) :

```json
{
  "schema": 1,
  "tools": [
    {
      "name": "OpenCore-Legacy-Patcher",
      "version": "2.4.1",
      "download": "https://example.com/oclp.zip",
      "notes": "Miroir auto-hébergé"
    }
  ]
}
```

Les tableaux `oclp` / `items` ainsi que les champs `url` / `downloadUrl` sont également acceptés. Les entrées sont affichées avec la liste des versions publiées sur GitHub.

## Liens utiles

- [OpenCore-Legacy-Patcher](https://github.com/dortania/OpenCore-Legacy-Patcher)
- [Documentation OCLP](https://dortania.github.io/OpenCore-Legacy-Patcher/)
