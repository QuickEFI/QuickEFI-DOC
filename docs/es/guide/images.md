# Gestión de imágenes

La gestión de imágenes se encarga de la descarga y la grabación de los medios de instalación de macOS, y se divide en las páginas «Descarga de imágenes» y «Grabación de imágenes».

## Descarga de imágenes

La página de imágenes lista las versiones principales de macOS, de Lion a Tahoe. Al pulsar una versión principal se despliegan sus subversiones y se selecciona por defecto la marcada como «más reciente»; cada subversión ofrece tres tipos de origen:

| Origen | Contenido | Descripción |
| --- | --- | --- |
| Recuperación en línea (REC) | `com.apple.recovery.boot` | Llama a macrecovery para descargar desde Apple; el resto del contenido se completa con conexión a Internet durante la instalación |
| Paquete de instalación sin conexión (PKG / DMG) | Paquete de instalación oficial de Apple | Se descarga tal cual, sin ninguna conversión de formato |
| Versión de recuperación (RDR) | Volúmenes RAR | Descarga todos los volúmenes y extrae el archivo `.rdr` |

Por defecto, el índice se obtiene de `https://efires.opkg.cn/data/releases.json`; si falla, se recurre sucesivamente a GitHub raw, a la caché local y al índice integrado. En Preferencias → «Fuentes de recursos» puedes indicar un índice propio; si lo dejas vacío, se usan los valores predeterminados. Consulta el formato del índice en [Fuentes de recursos y formato de índice](../reference/index-format.md#indice-de-imagenes).

::: tip Dependencias
La recuperación en línea requiere Python en el equipo (para ejecutar `macrecovery.py`, incluido con OpenCore); la extracción de la versión de recuperación requiere 7-Zip, WinRAR o `unar`.
:::

## Grabación de imágenes

Los tres tipos de medio se escriben en el USB de forma distinta:

- **Recuperación en línea**: al terminar la descarga se pasa automáticamente a «Grabación de imágenes»; en «Recuperación REC» se elige la ESP del USB o cualquier partición FAT32 y se escribe (sin formatear). La EFI se escribe en el mismo USB desde la página «Generar el gestor de arranque».
- **PKG sin conexión**: al terminar la descarga, en «Disco de instalación sin conexión (escritura directa del PKG)» se elige el USB y la EFI de OpenCore ya generada, y se pulsa «Crear disco de instalación de dos particiones». El programa reconstruye el GPT con dos particiones (2 GB FAT32 + el resto en ExFAT), escribe la EFI y Recovery, y copia el PKG tal cual a la partición ExFAT. En Windows no se convierte PKG→DMG. A partir de Sonoma se usa automáticamente la recuperación de Monterey como arranque.
- **Versión de recuperación**: después de descargar y extraer el `.rdr`, pasa a «Grabación de imágenes», elige el USB y confirma la partición de origen (habitualmente `1:1`); R-Drive restaura el disco completo.
- **Archivos locales**: puedes arrastrar directamente archivos `.dmg / .iso / .img / .cdr / .rdr` para escribirlos.

Antes de escribir hay que introducir un texto de confirmación. Restricciones de seguridad:

- la unidad del sistema se excluye y no puede ser el destino de la escritura;
- la escritura o la reconstrucción de particiones borra el disco completo, incluidas todas sus particiones;
- no extraigas el USB durante la operación.

::: danger La escritura borra todo el USB
Confirma que el dispositivo de destino no contiene datos importantes. Elegir el disco equivocado puede borrar también un disco externo o un disco de copias de seguridad.
:::

## Diferencias entre plataformas

| Operación | Windows | macOS | Linux |
| --- | --- | --- | --- |
| Escritura de recuperación en línea en una partición | Compatible | Compatible | No disponible en la aplicación |
| Disco PKG sin conexión de dos particiones | Compatible (`diskpart`) | No disponible; consulta los scripts del sitio de recursos | No disponible; consulta los scripts del sitio de recursos |
| Escritura de DMG | Requiere `dmg2img.exe` (en el directorio del programa o en el PATH) | Usa el `hdiutil` del sistema | No disponible en la aplicación |
| Escritura de ISO / CDR | Compatible | Compatible | No disponible en la aplicación |
| Restauración RDR | Requiere R-Drive Image instalado (`r-driveimagecl.exe`) | No disponible en la aplicación | No disponible en la aplicación |

El parámetro de partición de origen de RDR es `1:1` por defecto; puedes ajustarlo según la imagen real.

## Qué hacer si falla la descarga

- Comprueba la red y si `efires.opkg.cn` o la dirección del índice propio son accesibles;
- en la página de imágenes, pulsa «Actualizar índice» para reintentar; sin conexión se usará el índice integrado;
- si falla la recuperación en línea, confirma que Python está disponible y prueba con otra subversión (los servicios de recuperación de Apple para 10.7–10.12 pueden haber dejado de funcionar);
- si falla la extracción de la versión de recuperación, confirma que 7-Zip / WinRAR están instalados y que todos los volúmenes se han descargado completos;
- si necesitas acelerar GitHub, puedes configurar un prefijo de aceleración en Preferencias (solo afecta a las fuentes de descarga compatibles).
