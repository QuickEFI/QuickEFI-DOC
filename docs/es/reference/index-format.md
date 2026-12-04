# Fuentes de recursos y formato de índice

Las fuentes personalizadas de temas y OCLP se obtienen de las URL configuradas en Preferencias → «Fuentes de recursos»; el índice de imágenes tiene una dirección predeterminada integrada (`efires.opkg.cn`) y también se puede personalizar. El formato es siempre JSON y `schema` vale actualmente `1`. Cada entrada se puede «probar» directamente en la aplicación para comprobar la conexión y el formato.

## Reglas generales

- El índice debe ser un objeto JSON codificado en UTF-8;
- el `schema` de nivel superior debe ser `1`;
- las direcciones de descarga admiten `https://`; si necesitas acelerar GitHub, puedes configurar un prefijo de aceleración;
- las entradas con `sha256` se verifican tras la descarga; si la verificación falla, no se instalan;
- cuando un campo de tipo array admite varias direcciones de descarga, se prueban en orden.

## Índice de temas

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

| Campo | Obligatorio | Descripción |
| --- | --- | --- |
| `id` | Sí | Identificador único |
| `name` | Sí | Nombre visible |
| `author` | No | Autor |
| `version` | No | Número de versión |
| `description` | No | Descripción breve |
| `preview` | No | Dirección de la imagen de vista previa |
| `download` | Sí | Dirección de descarga del zip del tema |
| `mirrors` | No | Direcciones de descarga alternativas |
| `sha256` | No | Valor de verificación del archivo |
| `size` | No | Tamaño del archivo (bytes) |
| `variant` | Sí | Valor escrito en `PickerVariant`, normalmente `Vendor\Name` |
| `tags` | No | Etiquetas de categoría |

Una vez descomprimido, el zip del tema debe contener `Resources/Image/<Vendor>/<Name>/*.icns` (también se acepta `.png`) y, opcionalmente, `Resources/Font`, `Resources/Audio` y `Resources/Label`.

## Índice de imágenes

La gestión de imágenes usa la estructura `releases`, con el mismo origen que el sitio de recursos `https://efires.opkg.cn/data/releases.json`. Si no se indica una dirección propia, el cliente prueba sucesivamente el sitio de recursos, GitHub raw y la caché local, y por último recurre al índice integrado.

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

| Campo | Obligatorio | Descripción |
| --- | --- | --- |
| `releases[].id` | Sí | Identificador de la versión principal |
| `releases[].name` | Sí | Nombre visible |
| `releases[].major` | Sí | Número de versión principal, como cadena (`10.7`, `26`), para evitar problemas de precisión de coma flotante |
| `releases[].accent` | No | Color del distintivo de la versión principal, `#RRGGBB` |
| `releases[].legacyRecovery` | No | Si es `true`, el disco sin conexión usa el arranque de Monterey Recovery (Sonoma y posteriores) |
| `releases[].online` | No | Parámetros de macrecovery: `boardId`, `mlb`, `osType` (`default` / `latest`) |
| `releases[].versions[]` | Sí | Lista de subversiones; `latest: true` indica la seleccionada por defecto |
| `versions[].offline` | No | `kind` (`pkg` / `dmg`), `url`, `size` |
| `versions[].recovery` | No | `parts[]`: `name`, `url`, `size` |
| `versions[].note` | No | Nota |

Todos los enlaces directos usan `https://`; `size` es el número de bytes y se usa para mostrar el tamaño y verificar la descarga. La página de imágenes ya no lee el índice antiguo `images[]`.

## Índice propio de OCLP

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

También se aceptan los arrays `oclp` / `items` y los campos `url` / `downloadUrl`; las entradas se muestran junto con la lista de versiones de GitHub.

## Verificación y depuración

1. introduce la URL en Preferencias;
2. pulsa «Probar» y confirma que la conexión y el formato JSON son correctos;
3. comprueba que `schema` es `1` y que están todos los campos obligatorios;
4. en local puedes comprobar la sintaxis con cualquier validador de JSON;
5. si tras la descarga el `sha256` no coincide, cambia primero la dirección del espejo y después valora actualizar el índice.

::: tip Índice propio
Basta con publicar el JSON en cualquier servidor estático HTTPS. El zip del tema y los archivos de imagen pueden estar en el mismo dominio; las descargas entre dominios no suelen estar restringidas, pero el servidor debe permitir el acceso directo.
:::
