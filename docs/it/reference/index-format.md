# Sorgenti delle risorse e formato dell'indice

Le sorgenti personalizzate di temi e OCLP vengono recuperate tramite l'URL in Preferenze → «Sorgenti risorse»; l'indice delle immagini dispone di un indirizzo predefinito integrato (`efires.opkg.cn`) ed è comunque personalizzabile. Il formato è sempre JSON e `schema` vale attualmente `1`. Ogni voce può essere verificata direttamente nell'applicazione con «Test», che controlla connessione e formato.

## Regole generali

- l'indice deve essere un oggetto JSON codificato in UTF-8;
- il campo di primo livello `schema` vale `1`;
- gli indirizzi di download supportano `https://`; se serve l'accelerazione GitHub è possibile configurare un prefisso di accelerazione;
- le voci con `sha256` vengono verificate dopo il download e, se la verifica fallisce, non vengono installate;
- quando un campo array ammette più indirizzi di download, si procede in ordine come fallback.

## Indice dei temi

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
      "description": "Tema di avvio scuro",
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

| Campo | Obbligatorio | Descrizione |
| --- | --- | --- |
| `id` | Sì | Identificatore univoco |
| `name` | Sì | Nome visualizzato |
| `author` | No | Autore |
| `version` | No | Numero di versione |
| `description` | No | Descrizione breve |
| `preview` | No | Indirizzo dell'immagine di anteprima |
| `download` | Sì | Indirizzo di download dello zip del tema |
| `mirrors` | No | Indirizzi di download alternativi |
| `sha256` | No | Valore di verifica del file |
| `size` | No | Dimensione del file (byte) |
| `variant` | Sì | Valore scritto in `PickerVariant`, di solito `Vendor\Name` |
| `tags` | No | Tag di classificazione |

Dopo l'estrazione, lo zip del tema deve contenere `Resources/Image/<Vendor>/<Name>/*.icns` (sono accettati anche i `.png`) e può includere `Resources/Font`, `Resources/Audio` e `Resources/Label`.

## Indice delle immagini

La gestione immagini usa la struttura `releases`, con la stessa origine del sito delle risorse `https://efires.opkg.cn/data/releases.json`. Se non è stato inserito un indirizzo personalizzato, il client prova in ordine il sito delle risorse, GitHub raw, la cache locale e infine l'indice integrato.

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
          "note": "Nota facoltativa"
        }
      ]
    }
  ]
}
```

| Campo | Obbligatorio | Descrizione |
| --- | --- | --- |
| `releases[].id` | Sì | Identificatore della versione principale |
| `releases[].name` | Sì | Nome visualizzato |
| `releases[].major` | Sì | Numero della versione principale, come stringa (`10.7`, `26`), per evitare problemi di precisione in virgola mobile |
| `releases[].accent` | No | Colore del badge della versione principale, `#RRGGBB` |
| `releases[].legacyRecovery` | No | Se vale `true`, il disco offline usa l'avvio con Monterey Recovery (da Sonoma in poi) |
| `releases[].online` | No | Parametri di macrecovery: `boardId`, `mlb`, `osType` (`default` / `latest`) |
| `releases[].versions[]` | Sì | Elenco delle sotto-versioni; `latest: true` indica quella selezionata per impostazione predefinita |
| `versions[].offline` | No | `kind` (`pkg` / `dmg`), `url`, `size` |
| `versions[].recovery` | No | `parts[]`: `name`, `url`, `size` |
| `versions[].note` | No | Nota |

Tutti i link diretti usano `https://`; `size` è il numero di byte, usato per la visualizzazione e per la verifica del download. L'indice `images[]` delle vecchie versioni non viene più letto dalla pagina delle immagini.

## Indice OCLP personalizzato

```json
{
  "schema": 1,
  "tools": [
    {
      "name": "OpenCore-Legacy-Patcher",
      "version": "2.4.1",
      "download": "https://example.com/oclp.zip",
      "notes": "Mirror auto-ospitato"
    }
  ]
}
```

Sono accettati anche gli array `oclp` / `items` e i campi `url` / `downloadUrl`; le voci vengono mostrate insieme all'elenco delle release pubblicate su GitHub.

## Verifica e debug

1. inserisci l'URL nelle preferenze;
2. clicca su «Test» e verifica che connessione e formato JSON siano corretti;
3. controlla che `schema` valga `1` e che i campi obbligatori siano tutti presenti;
4. in locale puoi verificare la sintassi con un qualsiasi strumento di validazione JSON;
5. se dopo il download `sha256` non corrisponde, prova prima a cambiare l'indirizzo del mirror e solo dopo valuta l'aggiornamento dell'indice.

::: tip Indice auto-ospitato
È sufficiente pubblicare il JSON su un qualsiasi server statico HTTPS. Lo zip del tema e i file delle immagini possono stare sullo stesso dominio; il download cross-origin di solito non è limitato, ma il server deve consentire l'accesso diretto.
:::
