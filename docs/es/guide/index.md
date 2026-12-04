# Descripción general de la guía

QuickEFI es una herramienta de configuración del arranque de OpenCore pensada para usuarios generales: empieza por la detección del hardware, sigue con la elección de plataforma y controladores mediante el asistente, personaliza SSDT, USB y EDID, y por último genera la EFI en un directorio o la escribe directamente en la partición ESP.

Es un fork de [RapidEFI](https://github.com/JeoJay127/RapidEFI-Tool): mantiene sus reglas de configuración y el flujo recomendado de OpenCore/Dortania, y reorganiza las páginas de funciones que antes estaban al mismo nivel en tres secciones.

## Tres secciones

| Sección | Páginas incluidas | Qué problema resuelve |
| --- | --- | --- |
| **Información de hardware** | Información de hardware | ¿Qué configuración tiene este equipo? ¿Puede instalar macOS? ¿Qué controladores necesita? |
| **Generar el gestor de arranque** | Asistente de configuración, SSDT personalizado, USB personalizado, EDID personalizado, Generar el gestor de arranque, Gestión de temas, Historial | Flujo completo de generación, desde la elección de plataforma hasta la EFI final |
| **Utilidades** | Gestión de imágenes, Parches OCLP, Actualización de recursos, Montaje de particiones, Gestión de arranque, Preguntas frecuentes | Medio de instalación, actualización de recursos y mantenimiento de la EFI |

Las páginas de «Generar el gestor de arranque» comparten una misma configuración: las decisiones que tomes en cualquier paso se integran en la EFI que se genera al final. Si cambias la plataforma, los SSDT base se recalculan según la nueva plataforma y se conservan las casillas que siguen siendo válidas.

## Flujo de trabajo completo

1. **Información de hardware**: actualiza el hardware del equipo; si preparas la EFI para otro ordenador, importa el informe de hardware y el directorio de tablas ACPI.
2. **Asistente de configuración**: confirma la plataforma de CPU, el nombre en clave de la plataforma, la versión de macOS y el modelo, y ajusta según necesites la GPU, la tarjeta de sonido, la red y los argumentos de arranque.
3. **SSDT personalizado**: confirma los parches base; si hace falta, extrae las tablas ACPI del equipo o añade tablas predefinidas integradas y AML local.
4. **USB personalizado**: analiza los puertos, marca los conectores que uses realmente, asigna su tipo y genera `UTBMap.kext`.
5. **EDID personalizado** (opcional): asigna el EDID del monitor a los conectores de la iGPU para corregir las pantallas negras en HDMI/DP.
6. **Gestión de temas** (opcional): elige o crea un tema de arranque de OpenCore.
7. **Generar el gestor de arranque**: revisa el resumen y genera la salida en un directorio o escribe en la ESP; la primera vez se recomienda generar en un directorio y verificarlo con un USB de reserva.

Para más detalles, consulta el [flujo de trabajo completo](./workflow.md).

## Elige tu ruta

::: tip Si usas QuickEFI por primera vez
Empieza por el [inicio rápido](./quick-start.md): confirma primero la BIOS y el medio de instalación, y después configura cada apartado siguiendo el [flujo de trabajo completo](./workflow.md). En la primera generación se recomienda generar solo en un directorio, sin escribir directamente en la ESP.
:::

::: tip Si preparas la EFI para otro ordenador
Importa el informe de hardware y el directorio de tablas ACPI del equipo de destino en la página «Información de hardware» y luego entra en el asistente de configuración. Así los SSDT y los controladores se ajustarán mejor al hardware de destino. Consulta [Información de hardware](./hardware.md).
:::

::: tip Si solo vas a mantener una EFI existente
Puedes usar directamente el [montaje de particiones](./mount.md), la [gestión de arranque](./boot.md), la [actualización de recursos](./resources.md) y la [gestión de temas](./theme.md), sin necesidad de repetir todo el asistente.
:::

## Límites de la herramienta

- QuickEFI no garantiza que todo el hardware arranque macOS a la primera. El resultado generado es solo un punto de partida verificable: pruébalo en el equipo real.
- Enumerar y montar la ESP, escribir en el disco y leer las tablas ACPI del equipo requieren permisos de administrador.
- La versión de escritorio es la más completa en Windows; las compilaciones, los iconos y las operaciones de particiones en macOS/Linux aún no se han verificado por completo en equipos reales.
- Consulta las limitaciones detalladas en [Notas](../reference/notes.md).
