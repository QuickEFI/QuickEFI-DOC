# Gestión de temas

La gestión de temas controla el aspecto de la interfaz de arranque de OpenCore. QuickEFI permite elegir temas ya descargados, instalarlos desde el mercado de temas y crear temas usando GoldenGate como plantilla.

## Tres pestañas

### Seleccionar tema

- Gestiona los temas descargados y GoldenGate integrado;
- al aplicarlo, escribe el nombre del tema en `PickerVariant` de `config.plist`;
- al exportar la EFI, los `Resources` del tema se superponen en `EFI/OC/Resources`.

### Mercado de temas

Obtiene el índice desde la URL de la lista de temas configurada en Preferencias → «Fuentes de recursos»:

1. explora la lista de temas y consulta la imagen de vista previa, el autor, la versión y las etiquetas;
2. descarga el paquete del tema y verifícalo con el `sha256` del índice;
3. si la descarga falla, usa como alternativa las direcciones de `mirrors`;
4. una vez instalado, puedes aplicarlo en «Seleccionar tema».

Consulta el formato del índice de temas en [Fuentes de recursos y formato de índice](../reference/index-format.md#indice-de-temas).

### Crear un tema

Usa GoldenGate como plantilla y sustituye uno a uno los iconos, el audio y las ranuras de fuentes:

- los iconos están en `Resources/Image/<Vendor>/<Name>/` y admiten `.icns` y `.png`;
- opcionalmente puedes sustituir `Resources/Font`, `Resources/Audio` y `Resources/Label`;
- al terminar, exporta un zip para distribuirlo por tu cuenta o enviarlo al índice de temas.

## Estructura del paquete de temas

Una vez descomprimido, el zip del tema debe contener al menos:

```text
Resources/
└── Image/
    └── <Vendor>/
        └── <Name>/
            ├── *.icns
            └── *.png
```

Directorios opcionales:

```text
Resources/
├── Font/
├── Audio/
└── Label/
```

El valor de `PickerVariant` es `Vendor\Name` y debe coincidir con la estructura de directorios.

## Aplicación y exportación

Después de aplicar el tema:

- `PickerVariant` de `config.plist` se establece con el valor correspondiente;
- al exportar la EFI, los recursos del tema se copian en `EFI/OC/Resources`;
- si OpenCanopy está activado, la interfaz de arranque usa el nuevo tema.

::: tip Haz copia del tema original primero
Antes de sobrescribir `EFI/OC/Resources` se recomienda conservar el directorio original; si faltan iconos o la interfaz de arranque presenta anomalías, podrás revertir directamente.
:::

## Preguntas frecuentes

::: details El tema no surte efecto
Comprueba que `PickerVariant` coincide con el nombre del directorio del tema y revisa el controlador OpenCanopy y la configuración de `Misc/Boot/PickerMode`. Algunos temas también dependen de los archivos de fuente de `Resources/Font`.
:::

::: details Faltan iconos
Puede que el paquete del tema solo incluya algunos iconos. Cuando falta una imagen, OpenCore usa el icono predeterminado; vuelve a instalar el paquete completo del tema o añade los archivos que faltan en `Resources/Image`.
:::

::: details Falla la verificación de la descarga
El `sha256` del índice no coincide con el archivo, probablemente porque el espejo no está sincronizado. Prueba con otra dirección de `mirrors` o pide al responsable del índice que actualice el valor de verificación.
:::
