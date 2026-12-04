---
title: Registro de cambios
description: Historial de versiones de QuickEFI y de su proyecto upstream RapidEFI.
---

# Registro de cambios

> Esta página conserva el texto original del historial de RapidEFI, el proyecto upstream; para los cambios de QuickEFI desde el fork, consulta [GitHub Releases](https://github.com/QuickEFI/QuickEFI/releases).


## RapidEFI-Pro-v5.0.0 (basado en OpenCore-v1.0.7) -- 2026-6-29

### Nuevas funciones

1. Se añade compatibilidad con plataformas antiguas de 3.ª generación y anteriores, además de la capacidad de configurar la EFI automáticamente.

2. Se añade la importación de datos de hardware de otro equipo: permite arrastrar o seleccionar un informe de hardware y un directorio de tablas ACPI, de modo que puedes importar los datos del equipo de destino en otro ordenador y generar la EFI automáticamente.

3. Se añade la visualización por categorías de las opciones de configuración: los argumentos de arranque, los Kext opcionales y los ajustes opcionales se agrupan por finalidad, con la descripción correspondiente de cada parámetro y función, para encontrarlos y elegirlos rápidamente.

4. Se añade la personalización de la configuración automática de la EFI: antes de generar la salida puedes ajustar la versión de macOS de destino, el SMBIOS, el ID de layout de la tarjeta de sonido, Above 4G Decoding, el tipo de CPU, el tipo de plataforma y el esquema de SSDT. El tipo de CPU, el tipo de plataforma y la información de la plataforma se asignan por defecto según el resultado de la detección del hardware; si la detección no es exacta o el hardware es especial, también puedes ajustarlos manualmente, combinando la eficiencia de la automatización con las necesidades de configuración personalizada.

5. Se añade una función completa de personalización automática de SSDT, con una cadena de herramientas SSDT integrada que permite elegir parches de plataforma según las tablas ACPI, generar SSDT personalizados y fusionarlos y escribirlos automáticamente en la EFI.

6. Se añade el tratamiento automático de dispositivos PCI incompatibles: puede generar SSDT de bloqueo de dispositivos y, para las GPU que necesitan suplantación, generar el parche SSDT de suplantación correspondiente.

7. Se añade la personalización de los conectores de la iGPU Intel: permite configurar el conector, el número de índice, el Bus ID y el tipo de conector por framebuffer, con esquemas de referencia habituales.

8. Se añaden los ajustes de SMBIOS y su descripción detallada: puedes consultar el rango de macOS compatible con cada modelo, las opciones de GPU adecuadas y las advertencias especiales.

9. Se añade la configuración opcional de Booter Quirks, con varias soluciones para los bloqueos en EB y la posibilidad de ajustar manualmente cada Booter Quirk.

10. Se añaden los controladores y SSDT de la serie Microsoft Surface, el ACPI Patch de HP y los parches recomendados SSDT-APIC para plataformas de servidor HEDT.

11. Se añade el parámetro `ctrsmt=full` de planificación de núcleos P/E para CPU de arquitectura híbrida.

12. Se añade una entrada independiente para la herramienta y la guía «SSDT personalizado», con explicaciones y referencias por categorías para parches de plataforma, parches de audio, suplantación de GPU, bloqueo de dispositivos y parches de brillo.

### Mejoras

1. Se mejora la vinculación entre la versión de macOS y el modelo de SMBIOS: los modelos compatibles se filtran y se recomiendan según el macOS de destino, y al cambiar de SMBIOS también se ajusta automáticamente a una versión del sistema compatible.

2. Se amplía el alcance de la configuración automática de la información de hardware, añadiendo la configuración automática de la CPU, la marca, la placa base, la iGPU, la tarjeta de red integrada, el controlador de almacenamiento y los dispositivos Bluetooth.

3. Se mejora el análisis y la presentación de la compatibilidad del hardware, completando los avisos de compatibilidad de GPU, configuraciones multi-GPU, tarjetas de red, WiFi, Bluetooth, discos, NVMe y controladores de almacenamiento.

4. Se mejoran la detección de plataformas AMD y las reglas de configuración, añadiendo el tratamiento de compatibilidad de chipsets de placa base, NVMe, iGPU y plataformas AMD Legacy.

5. Se mejora el flujo de personalización de SSDT: permite leer tablas ACPI en Windows, macOS y Linux, y añade recomendaciones de parches de plataforma, procesamiento por lotes y una guía de personalización.

6. Se mejora la vinculación entre las tarjetas inalámbricas y OCLP: cuando el WiFi Intel, Broadcom o Atheros necesita parches, se gestionan automáticamente los controladores correspondientes, SIP, AMFI, los argumentos de arranque y los bloqueos del kernel; al elegir WiFi Qualcomm se asigna automáticamente el controlador Bluetooth correspondiente.

7. Se mejora la vinculación de dependencias entre controladores Kext: al elegir una combinación de controladores se añaden automáticamente los subcontroladores y las dependencias que deben activarse a la vez, reduciendo omisiones y selecciones duplicadas.

8. Se mejora la configuración avanzada de la iGPU Intel: la personalización de conectores se mantiene vinculada a la inyección de EDID, a la pantalla negra por HDMI y a las opciones de corrección de conectores.

9. Se mejora la configuración de audio y ACPI: permite elegir el ID de layout de la tarjeta de sonido y añade una entrada de configuración para el HPET IRQ Patch.

10. Se mejora el flujo de salida de la configuración automática de la EFI, con progreso y registro de la generación, y al terminar la salida se puede abrir directamente el directorio de la EFI.

11. Se mejoran el historial y el flujo de procesamiento de la EFI, reduciendo la interferencia de datos entre configuraciones distintas para facilitar la edición continua y la nueva exportación.

12. Se mejora la vinculación de los controladores de gestión de energía de la CPU en plataformas Intel de 12.ª generación y posteriores: al elegir el modelo MacPro7,1 se recomiendan automáticamente los controladores CPUFriend y CPUFriendDataProvider.


## RapidEFI-v4.1.0 (basado en OpenCore-v1.0.6) -- 2025-10-19

- 1. Nota importante: por motivos de derechos de autor, se han eliminado los controladores NootedRed.kext y NootRX.kext (los usuarios de iGPU AMD Ryzen deben añadirlos manualmente, ¡muy importante!)
  
    - Si necesitas ayuda al respecto, consulta las [notas de ayuda](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)

- 2. Actualizado a la última versión de desarrollo de OC 1.0.6 (los kexts base de la herramienta también se han actualizado)

- 3. Se añade una sección de configuración de dGPU para encontrar rápidamente los argumentos de arranque y los Kexts opcionales que necesitan algunas GPU

- 4. Se añade una sección de configuración de Bluetooth con los tipos habituales (incluido Bluetooth Qualcomm), para configurar los controladores Bluetooth por separado

- 5. Se añade [Correcciones varias] -> [Configuración UEFI], que corrige el problema de que la interfaz de arranque de OpenCore no se muestre en algunas plataformas

- 6. Se añade [Correcciones varias] -> [Configuración del kernel] -> desactivar la gestión de energía, que corrige los fallos de arranque provocados por la gestión de energía en algunas plataformas

- 7. Se añade [Controlador WiFi] -> controlador WiFi necesario para USB WiFi

- 8. Se ajusta la categoría de controladores [Intel WiFi] y se añade itlwm.kext como opcional (principalmente para macOS Tahoe 26)

- 9. Se ajusta la categoría de controladores [WiFi Broadcom], con compatibilidad para tarjetas inalámbricas Broadcom antiguas como BCM4331 y BCM43224

- 10. Se ajusta el controlador [WiFi Qualcomm]: añade automáticamente el controlador correspondiente según la versión de macOS elegida, con compatibilidad de macOS Mojave 10.14 a macOS Sequoia 15

- 11. Se añade el controlador apfs_aligned.efi (se añade automáticamente al elegir la versión Tahoe 26), que corrige principalmente el problema de contraseña de inicio de sesión incorrecta causado por la activación automática de FileVault tras instalar macOS Tahoe 26 en algunas plataformas

- 12. En la sección de argumentos de arranque se añaden algunos parámetros habituales y se ajusta la interfaz, mostrando a la vez el parámetro y su descripción de ayuda

- 13. En los kexts opcionales se ajusta la interfaz, mostrando a la vez el parámetro y la descripción de ayuda del Kext
    
- 14. En la sección de configuración de la iGPU se mejora el EDID del monitor y se inyecta automáticamente el EDID actual

- 15. En la sección de placas base especiales se añaden las opciones de placas OEM B150 y B250

- 16. Se añade una guía sencilla de «macOS Tahoe 26»

- 17. Otras mejoras y correcciones de problemas conocidos

## RapidEFI-v4.0.0 (basado en OpenCore-v1.0.5) -- 2025-7-19

- 1. Nota importante: por motivos de derechos de autor, se han eliminado los controladores NootedRed.kext y NootRX.kext (deben añadirse manualmente). ¡Muy importante!
  
    - Si necesitas ayuda al respecto, consulta las [notas de ayuda](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)

- 2. Compatible con macOS Tahoe 26; OpenCore se actualiza a la última versión estable 1.0.5 y los Kexts se actualizan en paralelo
  
   - USBInjectAll v1.0, compatible con macOS Tahoe 26

   - USBToolBox 1.2.0, compatible con macOS Tahoe 26

- 3. Actualizado a la base de datos de consulta de layout-id de AppleALC 1.9.5

- 4. Corregido el error de cálculo del ID de la iGPU de 10.ª generación en equipos de sobremesa

- 5. Mejoras en la pequeña herramienta de detección de información de hardware (hdinfo-v0.5.exe)
     - Compatible con la detección de la mayoría de los modelos de tarjeta de sonido de Hackintosh y con la detección de incompatibilidades de algunas SSD NVMe (las incompatibles se marcan en rojo); permite obtener la ruta ACPI y la ruta PCI de los dispositivos PCI, y obtener el EDID del monitor.
     - Detección y recomendaciones de los ajustes básicos de BIOS habituales en Hackintosh (arranque seguro, CSM, Resizable BAR, Above 4G Decoding, AHCI); quien lo necesite por separado puede descargarlo        
- 6. Otras mejoras y correcciones


<img width="899" alt="edid" src="https://github.com/user-attachments/assets/9e2cc47c-b841-4d34-b4b0-bd036e2b418c" />

<img width="941" alt="hardware-1" src="https://github.com/user-attachments/assets/e2b6f730-47c0-403e-8bbe-d98d5a15cf76" />

## RapidEFI-v3.9.0 (basado en OpenCore-v1.0.4) -- 2025-3-30

- 1. Nota importante: por motivos de derechos de autor, se han eliminado los controladores NootedRed.kext y NootRX.kext (deben añadirse manualmente). ¡Muy importante!
  
    - Si necesitas ayuda al respecto, consulta las [notas de ayuda](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
- 2. Se añade una interfaz interactiva para introducir el EDID del monitor: permite escribir o pegar los datos EDID en un campo de texto
- 3. Se añade la sección «Herramientas y guías» - «Parche OCLP-X», con una guía de la versión modificada específica de OCLP (compatible con el parche de Intel WiFi)
    - Haz clic para visitar [OpenCore Legacy Patcher modificado por JeoJay](https://github.com/JeoJay127/OCLP-X/releases) y descargar el OpenCore-Patcher.pkg modificado
    
- 4. Se actualiza y mejora la base de datos de detección de información de hardware, se amplía la capacidad de reconocimiento de distintos hardware y se mejora la precisión de la detección de compatibilidad de dispositivos, incluida la sugerencia de Kext automática para tarjetas de red Ethernet
- 5. Mejoras en la pequeña herramienta de detección de información de hardware (hdinfo-v0.4.exe)
     - Compatible con la detección de la mayoría de los modelos de tarjeta de sonido de Hackintosh y con la detección de incompatibilidades de algunas SSD NVMe (las incompatibles se marcan en rojo); permite obtener la ruta ACPI y la ruta PCI de los dispositivos PCI, y obtener el EDID del monitor.
     -  Detección y recomendaciones de los ajustes básicos de BIOS habituales en Hackintosh (arranque seguro, CSM, Resizable BAR, Above 4G Decoding, AHCI); quien lo necesite por separado puede descargarlo        
- 6. Otras mejoras y correcciones


<img width="899" alt="edid" src="https://github.com/user-attachments/assets/9e2cc47c-b841-4d34-b4b0-bd036e2b418c" />

<img width="941" alt="hardware-1" src="https://github.com/user-attachments/assets/e2b6f730-47c0-403e-8bbe-d98d5a15cf76" />


## RapidEFI-v3.8.0 (basado en OpenCore-v1.0.4) -- 2025-3-9

- 1. Nota importante: por motivos de derechos de autor, se han eliminado los controladores NootedRed.kext y NootRX.kext (deben añadirse manualmente). ¡Muy importante!
  
    - Si necesitas ayuda al respecto, consulta las [notas de ayuda](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
- 2. Actualizado a la versión Release de OpenCore v1.0.4. Los Kexts se actualizan en paralelo y se actualiza la base de datos de layouts de AppleALC
- 3. Mejoras en la pequeña herramienta de detección de información de hardware (hdinfo-v0.3.exe)
     - Compatible con la detección de la mayoría de los modelos de tarjeta de sonido de Hackintosh y con la detección de incompatibilidades de algunas SSD NVMe (las incompatibles se marcan en rojo); permite obtener la ruta ACPI y la ruta PCI de los dispositivos PCI, y obtener el EDID del monitor.
     -  Detección y recomendaciones de los ajustes básicos de BIOS habituales en Hackintosh (arranque seguro, CSM, Resizable BAR, Above 4G Decode, AHCI); quien lo necesite por separado puede descargarlo        
- 4. Otras mejoras y correcciones

<img width="757" alt="hackinfo-1" src="https://github.com/user-attachments/assets/2220a11e-c51d-414d-8f95-8ccc70d2b4a4" />

<img width="796" alt="hackinfo-2" src="https://github.com/user-attachments/assets/ff6b7e68-216b-40ec-9071-7aaaa182790d" />

## RapidEFI-v3.7.0 (basado en OpenCore-v1.0.3) -- 2025-3-2

- 1. Nota importante: por motivos de derechos de autor, se han eliminado los controladores NootedRed.kext y NootRX.kext (deben añadirse manualmente). ¡Muy importante!
  
    - Si necesitas ayuda al respecto, consulta las [notas de ayuda](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)

- 2. Mejoras en la pequeña herramienta de detección de información de hardware (hdinfo-v0.2.exe): permite obtener la ruta ACPI y la ruta PCI de los dispositivos PCI, y obtener el EDID del monitor.
     Detección y recomendaciones de los ajustes básicos de BIOS habituales en Hackintosh (arranque seguro, CSM, Resizable BAR, Above 4G Decode, AHCI); quien lo necesite por separado puede descargarlo
- 3. Compatible con la detección de la mayoría de los modelos de tarjeta de sonido de Hackintosh y con la detección de incompatibilidades de algunas SSD NVMe (las incompatibles se marcan en rojo)          
- 4. La herramienta Rapid integra hdinfo-v0.2.exe como herramienta de detección de información de hardware
- 5. Actualización de algunos kexts y corrección de problemas
- 6. Otras mejoras y correcciones

<img width="757" alt="hackinfo-1" src="https://github.com/user-attachments/assets/2220a11e-c51d-414d-8f95-8ccc70d2b4a4" />

<img width="796" alt="hackinfo-2" src="https://github.com/user-attachments/assets/ff6b7e68-216b-40ec-9071-7aaaa182790d" />


## RapidEFI-v3.6.0 (basado en OpenCore-v1.0.3) -- 2025-1-27

- 1. Nota importante: por motivos de derechos de autor, se han eliminado los controladores NootedRed.kext y NootRX.kext (deben añadirse manualmente). ¡Muy importante!
  
    - Si necesitas ayuda al respecto, consulta las [notas de ayuda](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
  
- 2. Se añade un parche ACPI para corregir conflictos de IRQ de la tarjeta de sonido (no requiere el conjunto SSDT-HPET ni sus parches)

- 3. Se desvincula AMFIPass.kext del argumento de arranque amfi=0x80; AMFIPass.kext ya no se añade por defecto. Puedes consultar la descripción detallada en [Kext opcionales]

- 4. Corregido el problema por el que desmarcar los argumentos de arranque amfi=0x80 e ipc_control_port_options=0 no surtía efecto

- 5. Corregido el error al introducir el platform-id de la suplantación de iGPU HD530 como HD620 en equipos de sobremesa de 6.ª generación

- 6. Se mejora la detección de información de hardware: permite obtener la ruta ACPI y la ruta PCI de los dispositivos PCI y obtener el EDID del monitor (por ahora se ha extraído como una pequeña herramienta independiente de detección de hardware, todavía no integrada en la herramienta RapidEFI)

- 7. Otras mejoras y correcciones

## RapidEFI-v3.5.0 (basado en OpenCore-v1.0.3) -- 2024-12-15

- 1. Nota importante: por motivos de derechos de autor, se han eliminado los controladores NootedRed.kext y NootRX.kext (deben añadirse manualmente). ¡Muy importante!
  
    - Si necesitas ayuda al respecto, consulta las [notas de ayuda](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
  
- 2. Corregido el problema de pérdida del CPU ID suplantado al volver a exportar la EFI en [Procesar EFI]

- 3. Se añade compatibilidad con la plataforma Intel Arrow Lake de 15.ª generación (Ultra)
   
  - Se recomienda encarecidamente usar SSDTTime para extraer y personalizar (RTCAWAC, EC, USBX, PLUG, SBUS) y sustituir todos los SSDT predefinidos del directorio EFI->ACPI generado por la herramienta. ¡Muy importante!

- 4. Otras mejoras y correcciones


## RapidEFI-v3.4.0 (basado en OpenCore-v1.0.3) -- 2024-12-8

- 1. Nota importante: por motivos de derechos de autor, se han eliminado los controladores NootedRed.kext y NootRX.kext (deben añadirse manualmente). ¡Muy importante!
  
    - Si necesitas ayuda al respecto, consulta las [notas de ayuda](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
  
- 2. OpenCore actualizado a la última versión 1.0.3; los Kexts se actualizan en paralelo

- 3. Actualizado a la base de datos de consulta de layout-id de AppleALC 1.9.3

- 4. Otras mejoras y correcciones

## RapidEFI-v3.3.0 (basado en OpenCore-v1.0.2) -- 2024-11-18

- 1. Nota importante: por motivos de derechos de autor, se han eliminado los controladores NootedRed.kext y NootRX.kext (deben añadirse manualmente). ¡Muy importante!
  
    - Si necesitas ayuda al respecto, consulta las [notas de ayuda](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
  
- 2. Corregido el problema de bloqueo o cierre lento al salir del programa en la versión para Windows

- 3. Corregido el problema de binarios faltantes en algunos Kext

 - 4. Otras mejoras y correcciones

## RapidEFI-v3.2.0 (basado en OpenCore-v1.0.2) -- 2024-11-5

- 1. Nota importante: por motivos de derechos de autor, se han eliminado los controladores NootedRed.kext y NootRX.kext (deben añadirse manualmente). ¡Muy importante!

- 2. Actualizado a la base de datos de consulta de layout-id de AppleALC 1.9.2 (AppleALC 1.9.3 específico para AMD Ryzen, que corrige problemas de la tarjeta de sonido)

- 3. Se añade compatibilidad con Intel WiFi en el sistema Sequoia 15 (tras marcarlo, solo hay que entrar en el sistema, aplicar el parche con la versión 2.1.x de OCLP específica para Intel y reiniciar)

- 4. Según la evolución del controlador NootRX de su autor, se mejora la lógica para añadir este controlador: al marcarlo, WhateverGreen.kext ya no se añade por defecto

- 5. Al elegir el modelo MacPro7,1 con una GPU AMD de núcleo Navi compatible sin controladores adicionales, puedes optar por quitar WhateverGreen.kext para reducir los problemas de pantalla negra

- 6. Se reduce el tamaño del paquete de temas (el archivo comprimido de la EFI con el paquete de temas baja a unos 6 MB)

 - 7. Otras mejoras y correcciones


## RapidEFI-v3.1.0 (basado en OpenCore-v1.0.1) -- 2024-9-1

- 1. Nota importante: por motivos de derechos de autor, se han eliminado los controladores NootedRed.kext y NootRX.kext (deben añadirse manualmente). ¡Muy importante!

- 2. Actualizado a la base de datos de consulta de layout-id de AppleALC 1.9.1

- 3. Corrección de problemas conocidos

   - Corregido el problema de configuración del controlador BrcmBluetoothInjector.kext necesario para las tarjetas inalámbricas Broadcom en el sistema Big Sur 11
   - Corregido el problema de configuración de hfs en procesadores Celeron o Pentium
   - Otras mejoras y correcciones

## RapidEFI-v3.0.0 (basado en OpenCore-v1.0.1, la versión más reciente de entonces) -- 2024-8-13

- 1. Nota importante: por motivos de derechos de autor, se han eliminado los controladores NootedRed.kext y NootRX.kext (deben añadirse manualmente). ¡Muy importante!

- 2. Procesar EFI - función para volver a editar la EFI
   
   - Vuelve a editar la EFI con casillas gráficas sencillas

- 3. Historial - al generar la EFI se crea también un registro en el historial

   - Puedes volver a editar desde el historial, renombrarlo como recordatorio o exportarlo, entre otras opciones

- 4. Rediseño completo de la interfaz
  
  - Compatible con el modo oscuro

  - Permite cambiar el color del tema dentro de la aplicación

  - Permite cambiar la fuente dentro de la aplicación

- 5. Corrección de problemas conocidos

## RapidEFI-v2.3.0 (basado en OpenCore-v1.0.0) -- 2024-6-25

- 1. Nota importante: por motivos de derechos de autor, se han eliminado los controladores NootedRed.kext y NootRX.kext, y se han eliminado todas las funciones relacionadas con ellos

- 2. Se añade compatibilidad con la última versión de macOS Sequoia 15

- 3. Actualización de controladores Kext

   - Lilu.kext versión 1.6.8, compatible con macOS Sequoia 15 (no es necesario añadir el argumento -lilubetaall)

   - Intel WiFi actualizado a la versión estable 2.3
   
   - AppleIGC actualizado, compatible con macOS Sequoia 15

- 4. Parche Vanilla de AMD actualizado, ya compatible con la última versión de macOS Sequoia 15

- 5. Corrección de problemas conocidos


## RapidEFI-v2.2.0 (basado en OpenCore-v1.0.0) -- 2024-5-17

- 1. OpenCore actualizado a la versión estable 1.0.0

- 2. Ajuste de los controladores Intel WiFi: se añaden marcándolos según la versión de macOS (ya no se incluyen varios controladores WiFi por defecto, lo que reduce el tamaño)

- 3. En la sección de marcas se añade Chrome (presta especial atención a los Chromebook: se recomienda encarecidamente marcarlo)

- 4. Se actualiza la última tabla de layout-id de AppleALC (2024-05-10 v1.9.0)


## RapidEFI-v2.1.0 (basado en OpenCore-v0.9.9) -- 2024-5-5

- 1. Se genera directamente la carpeta EFI, sin comprimir en ZIP por defecto (la generación de la EFI es más de un 100 % más rápida, normalmente unos 3 s, con una mejora muy notable en equipos antiguos)

- 2. Se actualiza la última tabla de layout-id de AppleALC

- 3. Se añaden argumentos de arranque de framebuffer que la iGPU Ice Lake de 10.ª generación puede necesitar

- 4. Se añaden conectores avanzados de iGPU

    - Ofrece más parámetros necesarios u opcionales para las iGPU de 6.ª a 10.ª generación

    - Para placas base de 8.ª a 10.ª generación con chipsets de la serie 400 o inferiores, ofrece parámetros para evitar la pantalla negra en el conector HDMI de la iGPU

    - Para placas base de 10.ª generación con chipsets de la serie 500, ofrece parámetros adicionales de inyección de EDID (es necesario inyectar el EDID de tu propio monitor para corregir la pantalla negra en el conector HDMI)

- 5. Corrección de problemas conocidos

     - Corregida la suplantación de CPU en Pentium y Celeron de 4.ª generación

     - Se añade el ID de suplantación necesario para la CPU U62 de arquitectura Comet Lake de 10.ª generación

     - Corregido el problema de controladores duplicados del mismo tipo en [Controladores para portátiles]



## RapidEFI-v2.0.0 (basado en OpenCore-v0.9.9)  -- 2024-3-16

- 1. Actualizado a la versión OpenCore 0.9.9

- 2. Se añade la detección de información de hardware como referencia

- 3. El controlador Intel WiFi se actualiza a la última versión 14.4 y es compatible con sistemas anteriores. Como también se añaden los controladores para sistemas anteriores, ¡el tamaño de la EFI aumenta mucho al añadir el controlador Intel!

- 4. El controlador Broadcom WiFi se actualiza y es compatible con la última versión 14.4 (ten en cuenta que, en cualquier sistema 14.x, el WiFi Broadcom necesita el parche de OCLP para funcionar correctamente)

## RapidEFI-v1.3.0 (basado en OpenCore-v0.9.8)  -- 2024-2-6

- 1. Basado en OpenCore 0.9.8
