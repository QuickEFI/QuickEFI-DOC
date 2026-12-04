# Preguntas frecuentes

La aplicación incluye **9 categorías y 44 preguntas y respuestas** con búsqueda y expansión completa, que cubren instalación, BIOS, GPU/EDID, tarjetas de red, USB, SSDT, OCLP, imágenes y el flujo de la propia aplicación. Esta página recoge las preguntas más habituales; para el contenido completo, consulta «Preguntas frecuentes» dentro de la aplicación.

## Antes de la instalación

::: details ¿Qué ajustes de BIOS necesito?
Secure Boot desactivado, CSM desactivado, UEFI only, SATA=AHCI, Above 4G Decoding activado y Fast Boot desactivado. En plataformas antiguas o con algunas GPU AMD puede ser necesario activar CSM; guíate por los avisos de la página de información de hardware.
:::

::: details ¿Puedo instalar macOS con mi hardware?
Consulta primero los avisos de compatibilidad en la página de [información de hardware](./hardware.md). El verde suele indicar que funciona, el amarillo que se necesitan controladores o parches adicionales y el rojo que no es compatible. Los avisos son solo una ayuda para decidir y no garantizan que el sistema arranque.
:::

::: details ¿Qué versión de macOS debería elegir?
Prioriza una versión para la que tu hardware tenga una solución consolidada. Los sistemas nuevos pueden ofrecer peor compatibilidad con GPU y tarjetas de red antiguas; en plataformas antiguas tampoco conviene perseguir siempre lo más nuevo. El asistente de configuración filtra las versiones disponibles según la plataforma y el modelo.
:::

## Arranque y OpenCore

::: details No aparece el menú de OpenCore al encender
Comprueba que el disco con OpenCore es el primero en el orden de arranque de la BIOS, que Secure Boot está desactivado y que existe `EFI/BOOT/BOOTx64.efi` en la ESP. También puedes seleccionar ese disco manualmente desde el menú de arranque de la BIOS.
:::

::: details Se queda bloqueado en EB o muestra el símbolo de prohibido
Revisa primero los argumentos de arranque y los Booter Quirks. El asistente de configuración ofrece soluciones habituales para los bloqueos en EB; comprueba también que la versión de los Kext coincide con el macOS de destino. Se recomienda cambiar solo una variable cada vez.
:::

::: details No arranca después de modificar la configuración
Carga la última configuración válida con el [historial](./history.md), o arranca con un USB de reserva y restaura `EFI-backup-*`. No sigas sobrescribiendo la ESP una y otra vez en un equipo que no arranca.
:::

## GPU y pantalla

::: details Pantalla negra en HDMI/DP
Es habitual cuando los conectores de la iGPU Intel no están bien asignados. Puedes inyectar el EDID del monitor en [EDID personalizado](./edid.md) y revisar la configuración de los conectores del framebuffer. La salida de una dGPU normalmente no necesita inyección de EDID en la iGPU.
:::

::: details La iGPU no tiene aceleración por hardware
Confirma que el nombre en clave de la plataforma, el modelo de iGPU y el esquema de framebuffer coinciden; algunos sistemas nuevos necesitan el parche raíz de OCLP para recuperar la aceleración de iGPU antiguas. En plataformas sin iGPU las opciones relacionadas están desactivadas.
:::

## Red

::: details El WiFi no funciona
Intel, Broadcom, Atheros y Qualcomm se admiten de forma distinta. Cuando se necesitan parches, el asistente de configuración vincula OCLP, SIP, AMFI y los argumentos de arranque; el parche en sí debe aplicarse ejecutando OCLP en macOS. Consulta [Parches OCLP](./oclp.md).
:::

::: details El Bluetooth no está disponible
El Bluetooth suele conectarse a un puerto USB interno. Confirma que el puerto correspondiente está configurado como «Interno» y sigue marcado en [USB personalizado](./usb.md), y comprueba que el Kext de Bluetooth y la asignación de puertos USB coinciden.
:::

## USB y periféricos

::: details Algunos puertos USB no funcionan
Vuelve a analizar los puertos y marca los que uses realmente; ten en cuenta que un conector USB3 ocupa a la vez un puerto USB2 y un puerto USB3. En macOS, un mismo controlador suele reconocer como máximo 15 puertos, por lo que hay que reducir la selección cuando hay demasiados.
:::

::: details El equipo se despierta inmediatamente al suspenderlo
Asigna el tipo «Interno» a los puertos internos como el Bluetooth o la cámara, y elimina la asignación de los puertos que no uses. También puedes revisar configuraciones relacionadas con la suspensión, como `USBWakeFixup`.
:::

## Imágenes y discos

::: details Falla la escritura en el USB
Confirma que ningún otro programa está usando el USB, que el disco de destino tiene capacidad suficiente y que ejecutas la aplicación como administrador. Para escribir DMG en Windows se necesita `dmg2img.exe`; para RDR hay que instalar R-Drive Image. Consulta [Gestión de imágenes](./images.md).
:::

::: details Windows ha desaparecido después de escribir en la ESP
QuickEFI solo sobrescribe `EFI/BOOT` y `EFI/OC` y no elimina `EFI/Microsoft`. Si ha desaparecido la entrada de arranque de Windows, puedes seleccionar Windows manualmente desde el menú de arranque de la BIOS o reconstruir la entrada con la reparación de arranque de Windows. Consulta [Gestión de arranque](./boot.md).
:::

## Otros

::: details ¿Se necesitan permisos de administrador para generar la EFI?
Para generar en un directorio, no; para escribir en la ESP, enumerar y montar particiones o leer las tablas ACPI del equipo, sí. Si no se han elevado los permisos, los botones correspondientes muestran un aviso.
:::

::: details ¿Por qué no se puede garantizar que funcione a la primera?
Un Hackintosh depende en gran medida de la versión concreta del hardware, la BIOS, el firmware y la versión del sistema. QuickEFI ofrece un punto de partida de configuración verificable y reversible, pero sigue siendo necesario probarlo y ajustarlo en el equipo real.
:::
