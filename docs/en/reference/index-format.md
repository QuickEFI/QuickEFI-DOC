# Feeds & index format

Custom theme and OCLP feeds are fetched from the URLs configured under Preferences > "Feeds"; the installer index has a built-in default address (`efires.opkg.cn`) and can also be customized. All formats are JSON, and `schema` is currently `1`. Every entry can be tested for connectivity and format directly in the app via "Test".

## General rules

- The index must be a UTF-8 encoded JSON object;
- The top-level `schema` must be `1`;
- Download addresses support `https://`; a GitHub accelerator prefix can be configured if needed;
- Entries with `sha256` are verified after download, and a verification failure prevents installation;
- When array fields allow several download addresses, they are tried in order.

## Theme index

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
      "description": "深色引导主题",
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

| Field | Required | Notes |
| --- | --- | --- |
| `id` | Yes | Unique identifier |
| `name` | Yes | Display name |
| `author` | No | Author |
| `version` | No | Version number |
| `description` | No | Short description |
| `preview` | No | Preview image address |
| `download` | Yes | Theme zip download address |
| `mirrors` | No | Fallback download addresses |
| `sha256` | No | File checksum |
| `size` | No | File size (bytes) |
| `variant` | Yes | Value written to `PickerVariant`, usually `Vendor\Name` |
| `tags` | No | Category tags |

An extracted theme zip must contain `Resources/Image/<Vendor>/<Name>/*.icns` (`.png` is also accepted), and optionally `Resources/Font`, `Resources/Audio`, `Resources/Label`.

## Installer index

Installer management uses the `releases` structure, sourced from `https://efires.opkg.cn/data/releases.json`. When no custom address is set, the client tries the resource site, GitHub raw, the local cache and finally the built-in index.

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
          "note": "可选备注"
        }
      ]
    }
  ]
}
```

| Field | Required | Notes |
| --- | --- | --- |
| `releases[].id` | Yes | Major version identifier |
| `releases[].name` | Yes | Display name |
| `releases[].major` | Yes | Major version number as a string (`10.7`, `26`) to avoid floating-point precision issues |
| `releases[].accent` | No | Badge color for the major version, `#RRGGBB` |
| `releases[].legacyRecovery` | No | When `true`, the offline installer boots with Monterey Recovery (Sonoma and later) |
| `releases[].online` | No | macrecovery parameters: `boardId`, `mlb`, `osType` (`default` / `latest`) |
| `releases[].versions[]` | Yes | Minor version list; `latest: true` marks the default selection |
| `versions[].offline` | No | `kind` (`pkg` / `dmg`), `url`, `size` |
| `versions[].recovery` | No | `parts[]`: `name`, `url`, `size` |
| `versions[].note` | No | Note |

All direct links use `https://`; `size` is the byte count, used for display and download verification. Legacy `images[]` indexes are no longer read by the installer page.

## Custom OCLP index

```json
{
  "schema": 1,
  "tools": [
    {
      "name": "OpenCore-Legacy-Patcher",
      "version": "2.4.1",
      "download": "https://example.com/oclp.zip",
      "notes": "自建镜像"
    }
  ]
}
```

Arrays named `oclp` / `items` and fields named `url` / `downloadUrl` are also accepted; entries are shown together with the GitHub release list.

## Verification and debugging

1. Enter the URL in the preferences;
2. Click "Test" to confirm connectivity and JSON format;
3. Check that `schema` is `1` and that all required fields are present;
4. Locally, any JSON validator can check the syntax;
5. If `sha256` does not match after downloading, try another mirror address before updating the index.

::: tip Self-hosted index
Any HTTPS static server can host the JSON. Theme zips and installer files can live on the same domain; cross-origin downloads are usually unrestricted, but the server must allow direct access.
:::
