# Sources de ressources et format d'index

Les sources personnalisées de thèmes et d'OCLP sont récupérées via une URL définie dans Préférences → « Sources de ressources » ; l'index des images dispose d'une adresse par défaut intégrée (`efires.opkg.cn`) et peut aussi être personnalisé. Le format est toujours du JSON, avec `schema` actuellement à `1`. Chaque source peut être testée directement dans l'application pour vérifier la connexion et le format.

## Règles générales

- l'index doit être un objet JSON encodé en UTF-8 ;
- le champ `schema` de premier niveau vaut `1` ;
- les adresses de téléchargement prennent en charge `https://` ; un préfixe d'accélération peut être configuré pour GitHub ;
- les entrées comportant un `sha256` sont vérifiées après téléchargement et ne sont pas installées en cas d'échec ;
- lorsqu'un champ de type tableau autorise plusieurs adresses de téléchargement, elles sont essayées dans l'ordre.

## Index des thèmes

```json
{
  "schema": 1,
  "updated": "2026-11-30T00:00:00Z",
  "themes": [
    {
      "id": "vendor.dark",
      "name": "Dark",
      "author": "vendor",
      "version": "1.0.0",
      "description": "Thème de démarrage sombre",
      "preview": "https://example.com/dark.png",
      "download": "https://example.com/dark.zip",
      "mirrors": ["https://mirror.example.com/dark.zip"],
      "sha256": "<sha256>",
      "size": 1234567,
      "variant": "Vendor\\Dark",
      "tags": ["dark"]
    }
  ]
}
```

| Champ | Obligatoire | Description |
| --- | --- | --- |
| `id` | Oui | Identifiant unique |
| `name` | Oui | Nom affiché |
| `author` | Non | Auteur |
| `version` | Non | Numéro de version |
| `description` | Non | Description courte |
| `preview` | Non | URL de l'image d'aperçu |
| `download` | Oui | URL de téléchargement du zip du thème |
| `mirrors` | Non | URL de téléchargement de secours |
| `sha256` | Non | Somme de contrôle du fichier |
| `size` | Non | Taille du fichier (en octets) |
| `variant` | Oui | Valeur écrite dans `PickerVariant`, généralement `Vendor\Name` |
| `tags` | Non | Étiquettes de catégorie |

Une fois décompressé, le zip du thème doit contenir `Resources/Image/<Vendor>/<Name>/*.icns` (les fichiers `.png` sont aussi acceptés), avec `Resources/Font`, `Resources/Audio` et `Resources/Label` en option.

## Index des images

La gestion des images utilise la structure `releases`, issue de la même source que le site de ressources `https://efires.opkg.cn/data/releases.json`. Si aucune adresse personnalisée n'est renseignée, le client essaie successivement le site de ressources, GitHub raw, le cache local, puis l'index intégré.

```json
{
  "schema": 1,
  "updated": "2026-12-03T16:14:13.115Z",
  "releases": [
    {
      "id": "tahoe",
      "name": "macOS Tahoe",
      "major": "26",
      "accent": "#3a0ca3",
      "legacyRecovery": true,
      "online": {
        "boardId": "Mac-CFF7D910A743CAAF",
        "mlb": "00000000000000000",
        "osType": "latest"
      },
      "versions": [
        {
          "id": "26.7.3",
          "version": "26.7.3",
          "build": "25G342",
          "date": "2026-11-09",
          "latest": true,
          "offline": {
            "kind": "pkg",
            "url": "https://swcdn.apple.com/…/InstallAssistant.pkg",
            "size": 18388869343
          },
          "recovery": {
            "parts": [
              {
                "name": "macOS Tahoe 26.4 恢复版.part1.rar",
                "url": "https://shared.pika.net.cn/…/part1.rar",
                "size": 8588886016
              }
            ]
          },
          "note": "Remarque facultative"
        }
      ]
    }
  ]
}
```

| Champ | Obligatoire | Description |
| --- | --- | --- |
| `releases[].id` | Oui | Identifiant de la version majeure |
| `releases[].name` | Oui | Nom affiché |
| `releases[].major` | Oui | Numéro de version majeure sous forme de chaîne (`10.7`, `26`), pour éviter les problèmes de précision flottante |
| `releases[].accent` | Non | Couleur du badge de version majeure, `#RRGGBB` |
| `releases[].legacyRecovery` | Non | Si la valeur est `true`, le disque hors-ligne démarre via Monterey Recovery (Sonoma et versions ultérieures) |
| `releases[].online` | Non | Paramètres macrecovery : `boardId`, `mlb`, `osType` (`default` / `latest`) |
| `releases[].versions[]` | Oui | Liste des versions mineures ; `latest: true` désigne l'élément sélectionné par défaut |
| `versions[].offline` | Non | `kind` (`pkg` / `dmg`), `url`, `size` |
| `versions[].recovery` | Non | `parts[]` : `name`, `url`, `size` |
| `versions[].note` | Non | Remarque |

Tous les liens directs utilisent `https://` ; `size` exprime un nombre d'octets, utilisé pour l'affichage et la vérification du téléchargement. L'ancien format d'index `images[]` n'est plus lu par la page des images.

## Index OCLP personnalisé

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

Les tableaux `oclp` / `items` ainsi que les champs `url` / `downloadUrl` sont également acceptés ; les entrées sont affichées avec la liste des versions publiées sur GitHub.

## Vérification et débogage

1. renseignez l'URL dans les préférences ;
2. cliquez sur « Tester » et vérifiez que la connexion et le format JSON sont corrects ;
3. contrôlez que `schema` vaut `1` et que les champs obligatoires sont présents ;
4. en local, vous pouvez vérifier la syntaxe avec n'importe quel outil de validation JSON ;
5. si le `sha256` ne correspond pas après téléchargement, changez d'abord l'adresse miroir, puis envisagez la mise à jour de l'index.

::: tip Index auto-hébergé
Il suffit de placer le JSON sur n'importe quel serveur statique HTTPS. Le zip du thème et les fichiers d'image peuvent être hébergés sur le même domaine ; les téléchargements inter-domaines ne sont généralement pas limités, mais le serveur doit autoriser l'accès direct.
:::
