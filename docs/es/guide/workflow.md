# Flujo de trabajo completo

QuickEFI divide la generación de la EFI en siete pasos. Salvo el EDID y los temas, el resto de pasos influyen directamente en el resultado final. Esta página describe la entrada, la salida y las dependencias de cada paso.

## Resumen del flujo

| Paso | Obligatorio | Salida principal |
| --- | --- | --- |
| [Información de hardware](./hardware.md) | Recomendado | Detección de plataforma, avisos de compatibilidad, informe de hardware y tablas ACPI |
| [Asistente de configuración](./wizard.md) | Sí | Modelo de configuración: plataforma, modelo, controladores, argumentos de arranque, etc. |
| [SSDT personalizado](./ssdt.md) | Sí | Archivos AML en `guide_staging/ACPI` |
| [USB personalizado](./usb.md) | Según necesidad | `UTBMap.kext` y configuración de USBToolBox/UTBMap |
| [EDID personalizado](./edid.md) | Opcional | `AAPL0x,override-no-connect` en `DeviceProperties` |
| [Gestión de temas](./theme.md) | Opcional | `PickerVariant` y `EFI/OC/Resources` |
| [Generar el gestor de arranque](./generate.md) | Sí | La EFI completa en un directorio o la EFI escrita en la ESP |

## 1. Información de hardware

Abre la página de información de hardware y actualiza primero el hardware del equipo. Confirma que se detectan correctamente la plataforma de CPU, el chipset de la placa base, la GPU, la tarjeta de red, el WiFi, el Bluetooth, los discos y los monitores.

- Los avisos de compatibilidad son una ayuda para decidir: el verde suele indicar que funciona, el amarillo que se necesitan parches adicionales o que algunas funciones están limitadas, y el rojo que no es compatible o que hay que cambiar el hardware.
- Si preparas la EFI para otro ordenador, importa el informe de hardware y el directorio de tablas ACPI del equipo de destino.
- Cuando todo esté correcto, puedes generar una configuración recomendada con un clic y pasar al asistente de configuración.

## 2. Asistente de configuración

El asistente de configuración determina la mayor parte de la configuración:

- plataforma de CPU, tipo de plataforma (sobremesa/portátil/mini PC/servidor) y nombre en clave de la plataforma;
- versión de macOS de destino y modelo de SMBIOS;
- iGPU, dGPU, layout de la tarjeta de sonido, tarjeta de red, WiFi/OCLP y Bluetooth;
- argumentos de arranque, controladores UEFI y Booter Quirks.

El modo simple organiza las opciones según los valores recomendados para la plataforma; el modo avanzado permite editar todos los campos. Si cambias la plataforma o la versión de macOS, los SSDT base se recalculan automáticamente.

## 3. SSDT personalizado

Las tres pestañas gestionan SSDT de distinto origen:

1. **SSDT base**: parches que la plataforma añade automáticamente y opcionales agrupados por plataforma.
2. **Extraer SSDT**: exporta las tablas ACPI del equipo o selecciona un directorio ACPI existente.
3. **SSDT disponibles**: tablas predefinidas integradas y archivos `.aml` / `.dsl` importados localmente.

Los archivos añadidos se guardan en `guide_staging/ACPI`, dentro del directorio de datos de la aplicación, y al generar la EFI ese directorio es la única fuente de ACPI.

## 4. USB personalizado

Analiza en la propia página los controladores y los puertos, marca los conectores que uses realmente y asigna su tipo (USB2 / USB3 / Type-C / interno). Al generar `UTBMap.kext` se activan a la vez USBToolBox y UTBMap.

Actualmente el análisis de puertos del equipo solo está disponible en Windows; en macOS/Linux puedes añadir puertos manualmente.

## 5. EDID personalizado (opcional)

Inyecta el EDID del monitor en los tres conectores de la iGPU Intel (`AAPL00` / `AAPL01` / `AAPL02`) para corregir pantallas negras en HDMI/DP, resoluciones anómalas y otros problemas.

- Lee el EDID del monitor del equipo, importa un `.bin` o pega el valor hexadecimal;
- asigna un monitor a cada conector o deja que se reparta automáticamente según el tipo de conexión;
- se escribe en `DeviceProperties` y se aplica automáticamente al generar la EFI.

En plataformas sin iGPU la inyección queda desactivada.

## 6. Gestión de temas (opcional)

Elige un tema ya descargado o instálalo desde el mercado de temas; al aplicarlo se escribe `PickerVariant`, y al exportar la EFI los `Resources` del tema se superponen en `EFI/OC/Resources`. También puedes crear un tema usando GoldenGate como plantilla.

## 7. Generar el gestor de arranque

Por último, revisa el resumen y elige el destino de la salida:

- **Directorio**: genera una carpeta EFI completa, ideal para verificar primero.
- **Partición ESP**: monta la partición y escribe directamente, sobrescribiendo solo `EFI/BOOT` y `EFI/OC`.

Si ya existe una EFI, elige «sobrescribir después de hacer copia de seguridad» o «combinar y sobrescribir directamente». Al terminar la escritura se verifica `EFI/OC/config.plist`.

## Reglas de acoplamiento

Estas reglas explican por qué se recomienda seguir el flujo en orden:

- Si cambias la plataforma, el nombre en clave de la plataforma o la versión de macOS, los SSDT base se recalculan automáticamente, se conservan las casillas que siguen siendo válidas y se añaden los nuevos valores predeterminados de esa plataforma.
- Los archivos generados, extraídos o importados de SSDT se guardan siempre en `guide_staging/ACPI` y se copian al generar la EFI.
- Al marcar el USB se genera `UTBMap.kext` y se escribe en la configuración, activando automáticamente USBToolBox y UTBMap.
- El EDID se escribe en `AAPL0x,override-no-connect` dentro de `DeviceProperties`, coherente con los conectores seleccionados al configurar la EFI.
- El tema escribe `PickerVariant` en `config.plist` y superpone `Resources` al exportar.
- «Generar EFI» del asistente y la página de generación del arranque comparten la misma salida, para evitar que dos flujos produzcan resultados distintos.

## Después de generar

1. Arranca con un USB de reserva y confirma que puedes entrar en el menú de OpenCore y en el instalador.
2. Cuando termine la instalación, copia la EFI a la ESP del disco del sistema; si tienes Windows y macOS en el mismo equipo, procura no sobrescribir el directorio de Microsoft.
3. Conserva una copia de la EFI que arranca; antes de actualizar OpenCore o los Kext, haz copia de la EFI actual.
4. Si necesitas ajustar algo, puedes volver a cargar la configuración desde el [historial](./generate.md#historial) en lugar de empezar de cero.
