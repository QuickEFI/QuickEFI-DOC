# Quellen & Indexformat

Designs und eigene OCLP-Quellen werden über URLs unter Einstellungen → „Ressourcenquellen“ geladen; für den Image-Index gibt es eine integrierte Standardadresse (`efires.opkg.cn`), die sich auch anpassen lässt. Das Format ist einheitlich JSON, `schema` ist derzeit `1`. Jeder Eintrag kann in der Anwendung direkt über „Testen“ auf Verbindung und Format geprüft werden.

## Allgemeine Regeln

- Der Index muss ein JSON-Objekt in UTF-8 sein;
- das Feld `schema` auf oberster Ebene ist `1`;
- Downloadadressen unterstützen `https://`; für eine GitHub-Beschleunigung kann ein Präfix konfiguriert werden;
- Einträge mit `sha256` werden nach dem Download geprüft; bei fehlgeschlagener Prüfung erfolgt keine Installation;
- erlaubt ein Array-Feld mehrere Downloadadressen, wird der Reihe nach zurückgefallen.

## Theme-Index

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
      "description": "Dunkles Boot-Design",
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

| Feld | Erforderlich | Beschreibung |
| --- | --- | --- |
| `id` | Ja | Eindeutige Kennung |
| `name` | Ja | Anzeigename |
| `author` | Nein | Autor |
| `version` | Nein | Versionsnummer |
| `description` | Nein | Kurzbeschreibung |
| `preview` | Nein | Adresse des Vorschaubilds |
| `download` | Ja | Downloadadresse des Design-ZIP |
| `mirrors` | Nein | Alternative Downloadadressen |
| `sha256` | Nein | Prüfwert der Datei |
| `size` | Nein | Dateigröße (Bytes) |
| `variant` | Ja | Wert für `PickerVariant`, meist `Vendor\Name` |
| `tags` | Nein | Kategorie-Schlagwörter |

Das entpackte Design-ZIP muss `Resources/Image/<Vendor>/<Name>/*.icns` enthalten (`.png` wird ebenfalls akzeptiert), optional `Resources/Font`, `Resources/Audio` und `Resources/Label`.

## Image-Index

Die Image-Verwaltung verwendet die Struktur `releases`, die mit der Ressourcenseite `https://efires.opkg.cn/data/releases.json` übereinstimmt. Ist keine eigene Adresse eingetragen, versucht der Client der Reihe nach die Ressourcenseite, GitHub raw, den lokalen Cache und schließlich den integrierten Index.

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
          "note": "optionale Notiz"
        }
      ]
    }
  ]
}
```

| Feld | Erforderlich | Beschreibung |
| --- | --- | --- |
| `releases[].id` | Ja | Kennung der Hauptversion |
| `releases[].name` | Ja | Anzeigename |
| `releases[].major` | Ja | Hauptversionsnummer als Zeichenkette (`10.7`, `26`), um Probleme mit Gleitkommapräzision zu vermeiden |
| `releases[].accent` | Nein | Farbe der Hauptversionsmarke, `#RRGGBB` |
| `releases[].legacyRecovery` | Nein | Bei `true` verwendet das Offline-Medium Monterey Recovery als Bootmedium (ab Sonoma) |
| `releases[].online` | Nein | macrecovery-Parameter: `boardId`, `mlb`, `osType` (`default` / `latest`) |
| `releases[].versions[]` | Ja | Liste der Unterversionen; `latest: true` ist die standardmäßig ausgewählte |
| `versions[].offline` | Nein | `kind` (`pkg` / `dmg`), `url`, `size` |
| `versions[].recovery` | Nein | `parts[]`: `name`, `url`, `size` |
| `versions[].note` | Nein | Notiz |

Alle Direktlinks verwenden `https://`; `size` ist die Bytezahl und dient der Anzeige und der Downloadprüfung. Der alte `images[]`-Index wird von der Imageseite nicht mehr gelesen.

## Eigener OCLP-Index

```json
{
  "schema": 1,
  "tools": [
    {
      "name": "OpenCore-Legacy-Patcher",
      "version": "2.4.1",
      "download": "https://example.com/oclp.zip",
      "notes": "eigener Mirror"
    }
  ]
}
```

Akzeptiert werden auch die Arrays `oclp` / `items` sowie die Felder `url` / `downloadUrl`; die Einträge werden zusammen mit der GitHub-Release-Liste angezeigt.

## Prüfung und Fehlersuche

1. Tragen Sie die URL in den Einstellungen ein;
2. klicken Sie auf „Testen“ und prüfen Sie Verbindung und JSON-Format;
3. prüfen Sie, ob `schema` den Wert `1` hat und alle Pflichtfelder vorhanden sind;
4. kontrollieren Sie die Syntax lokal mit einem beliebigen JSON-Prüfwerkzeug;
5. stimmt der `sha256` nach dem Download nicht, wechseln Sie zuerst die Mirroradresse und aktualisieren Sie erst dann den Index.

::: tip Eigener Index
Legen Sie die JSON-Datei auf einem beliebigen statischen HTTPS-Server ab. Design-ZIPs und Imagedateien können unter derselben Domain liegen; Cross-Origin-Downloads sind meist unproblematisch, der Server muss den direkten Zugriff jedoch erlauben.
:::
