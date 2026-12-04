# USB personalizado

macOS impone restricciones estrictas a los puertos USB. El objetivo de personalizar el USB es generar una asignación que incluya solo los puertos realmente disponibles, para que la suspensión, la conexión en caliente y la alimentación USB vuelvan a funcionar con normalidad.

La personalización de USB de QuickEFI se basa en `UTBMap.kext` de USBToolBox; la lista de puertos está integrada directamente en la página, sin ventanas emergentes.

## Procedimiento

1. Entra en **USB personalizado** y pulsa para analizar los controladores y puertos del equipo.
2. El primer análisis tarda aproximadamente **10–30 s**; durante ese tiempo se muestran los controladores XHCI y el dispositivo conectado actualmente a cada puerto.
3. Marca los puertos que uses realmente y elige un tipo para cada uno:

   | Tipo | Cuándo usarlo |
   | --- | --- |
   | USB2 | Conectores que solo admiten USB 2.0, o receptores de teclado y ratón |
   | USB3 | Conectores USB 3.x |
   | Type-C | Conectores que admiten conexión en ambos sentidos y modo alternativo |
   | Interno | Dispositivos internos como Bluetooth, cámara o lector de tarjetas |

4. Puedes escuchar un dispositivo recién conectado para localizar automáticamente su puerto, o añadir puertos vacíos manualmente.
5. Al confirmar se genera `UTBMap.kext` y la herramienta activa automáticamente USBToolBox y UTBMap.

## Número de puertos

En macOS, un mismo controlador suele reconocer como máximo 15 puertos. Un conector USB3 ocupa a la vez un puerto USB2 y un puerto USB3, por lo que el número de conectores utilizables suele ser menor que el de conectores físicos. Se recomienda marcar solo los puertos que realmente necesitas:

- conserva los conectores traseros y frontales que uses habitualmente;
- el Bluetooth y la cámara internos deben conservarse obligatoriamente;
- los conectores que no uses pueden desmarcarse para reducir la ocupación de puertos.

## Diferencias entre plataformas

| Plataforma | Análisis local | Descripción |
| --- | --- | --- |
| Windows | Compatible | Usa las interfaces del sistema para enumerar controladores y puertos |
| macOS | Sin análisis automático | Permite añadir puertos manualmente |
| Linux | Sin análisis automático | Permite añadir puertos manualmente |

:::: tip Personalizar el USB en otro sistema
Si el equipo de destino tiene Windows, lo más preciso es ejecutar QuickEFI directamente en Windows para analizar. Si el equipo de destino solo tiene macOS, puedes añadir los puertos manualmente o realizar primero el análisis en Windows PE o en un Windows instalado en otro disco.
::::

## Después de generar

- `UTBMap.kext` se incluye en `EFI/OC/Kexts` de la EFI final;
- `config.plist` activa automáticamente USBToolBox y UTBMap, y establece los bloqueos del kernel correspondientes;
- al volver a generar la EFI se tiene en cuenta la selección actual; los puertos desmarcados no se conservan.

## Preguntas frecuentes

::: details No se detecta ningún controlador
Confirma que ejecutas la aplicación como administrador y comprueba que la placa base tiene el controlador XHCI activado. Algunas plataformas antiguas tienen a la vez EHCI y XHCI, y hay que gestionarlos por separado.
:::

::: details El Bluetooth o la cámara dejan de funcionar
Los dispositivos internos suelen conectarse al bus USB, por lo que hay que asignar el tipo «Interno» a su puerto y mantenerlo marcado. Si se desmarcan todos los puertos internos, el Bluetooth, la cámara o el lector de tarjetas dejarán de funcionar.
:::

::: details El equipo se despierta inmediatamente al suspenderlo
Normalmente se debe a que algún puerto interno se identifica como dispositivo extraíble. Asigna el tipo «Interno» a los puertos del Bluetooth, la cámara y otros dispositivos internos, y comprueba si algún puerto sin usar está asignado por error.
:::
