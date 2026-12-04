# Asistente de configuración

El asistente de configuración es la entrada principal para generar la EFI. Reúne la plataforma, el modelo, los controladores y los argumentos de arranque en un único modelo de configuración; después, los SSDT, el USB, el EDID y el tema se integran en la misma salida.

## Modo simple y modo avanzado

| Modo | Para quién | Características |
| --- | --- | --- |
| Simple | Primer uso, hardware habitual | Organiza las opciones según los valores recomendados para la plataforma y solo muestra los campos de uso frecuente |
| Avanzado | Cuando se necesita control detallado | Permite editar todos los campos, incluidos argumentos de arranque, controladores UEFI, Booter Quirks, etc. |

Los dos modos escriben la misma configuración. Cambiar de modo no pierde el contenido ya rellenado.

## Selecciones básicas

1. **Plataforma de CPU**: Intel o AMD; en plataformas Intel antiguas también hay que elegir el nombre en clave correcto.
2. **Tipo de plataforma**: sobremesa, portátil, mini PC o servidor.
3. **Nombre en clave de la plataforma**: por ejemplo, Ivy Bridge, Haswell, Skylake, Alder Lake, etc.
4. **Versión de macOS de destino**: determina el rango de modelos disponibles y parte de los controladores.
5. **Modelo de SMBIOS**: la herramienta filtra los modelos compatibles según la versión de macOS y, al cambiar de modelo, también puede ajustar la versión del sistema.

::: tip Vinculación entre plataforma y SSDT
Si modificas la plataforma de CPU, el nombre en clave de la plataforma o la versión de macOS, los SSDT base se recalculan automáticamente: se conservan las casillas que siguen siendo válidas y se añaden los nuevos valores predeterminados de esa plataforma. Las tablas extraídas y el AML local que hayas añadido manualmente no se eliminan.
:::

## Gráficos

- **iGPU**: elige el modelo de iGPU y el esquema de framebuffer; algunas plataformas necesitan inyección de EDID para corregir los conectores.
- **dGPU**: elige los argumentos de arranque o los Kext opcionales necesarios según la marca y el modelo de la GPU.
- **Dispositivos incompatibles**: permite generar un SSDT de bloqueo de dispositivos para evitar que un dispositivo PCI incompatible afecte al arranque.

En plataformas sin iGPU se desactivan las opciones relacionadas con la iGPU y la inyección de EDID.

## Audio y red

- **Tarjeta de sonido**: elige el ID de layout (layout-id); por defecto se usa el controlador AppleALC. El layout de conectores de distintas placas base puede requerir probar varios ID.
- **Tarjeta de red Ethernet**: elige el controlador según el chip.
- **WiFi / Bluetooth**: Intel, Broadcom, Atheros y Qualcomm se admiten de forma distinta; cuando se necesitan parches, se vinculan OCLP, SIP, AMFI, los argumentos de arranque y los bloqueos del kernel.
- **USB WiFi**: elige el controlador de terceros correspondiente.

::: warning WiFi y OCLP
Algunas tarjetas Intel/Broadcom necesitan el parche de OpenCore Legacy Patcher en los sistemas nuevos. El asistente avisa de las dependencias, pero el parche en sí debe aplicarse ejecutando OCLP en macOS.
:::

## Argumentos de arranque y controladores UEFI

- **Argumentos de arranque**: agrupados por finalidad (depuración, gráficos, red, gestión de energía, etc.), cada uno con su descripción.
- **Controladores UEFI**: OpenRuntime, OpenCanopy, audio, sistemas de archivos, etc.; la función de temas necesita la configuración correspondiente de OpenCanopy.
- **Booter Quirks**: ofrece soluciones habituales para los bloqueos en EB y también permite ajustar cada valor manualmente.
- **Configuración del kernel**: incluye correcciones como la desactivación de la gestión de energía.

## Comprobaciones antes de generar

En la parte inferior del asistente puedes pulsar «Generar EFI» directamente, o pulsar «Siguiente: SSDT personalizado» para continuar. Independientemente de la entrada desde la que generes, el resultado pasa siempre por el mismo flujo de salida.

Antes de generar, se recomienda confirmar:

- [ ] ¿El nombre en clave de la plataforma y el modelo de SMBIOS coinciden con el macOS de destino?
- [ ] ¿El esquema de iGPU/dGPU se corresponde con el hardware real?
- [ ] ¿El layout-id de la tarjeta de sonido corresponde a los conectores de la placa base?
- [ ] ¿El WiFi/Bluetooth necesita parches de OCLP?
- [ ] ¿Se han conservado solo los argumentos de arranque necesarios?
- [ ] ¿Se han gestionado ya el USB y el EDID?

## Siguientes pasos

- [SSDT personalizado](./ssdt.md): confirma los parches de plataforma y las tablas ACPI adicionales.
- [Generar el gestor de arranque](./generate.md): revisa el resumen y genera la EFI.
