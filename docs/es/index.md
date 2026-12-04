---
layout: home

hero:
  name: QuickEFI
  text: Crear el arranque de Hackintosh, sin complicaciones
  tagline: Crea los archivos de arranque de Hackintosh en unos minutos y ajústalos a tu hardware.
  image:
    src: /logo.svg
    alt: QuickEFI
features:
  - icon:
      src: /icons/cpu.svg
    title: Detección de hardware
    details: Lee la CPU, la placa base, la GPU, la tarjeta de sonido, la tarjeta de red, Bluetooth, los discos y los monitores, ofrece avisos de compatibilidad con macOS y también permite importar informes de hardware de otros equipos.
    link: /es/guide/hardware
    linkText: Ver información de hardware
  - icon:
      src: /icons/sliders.svg
    title: Asistente de configuración
    details: Recomienda modelos y controladores según la plataforma, el nombre en clave y la versión de macOS; el modo simple es suficiente y el modo avanzado permite editar todos los campos.
    link: /es/guide/wizard
    linkText: Abrir el asistente de configuración
  - icon:
      src: /icons/file-code.svg
    title: SSDT personalizado
    details: Los parches base se recalculan automáticamente según la plataforma; permite extraer las tablas ACPI del equipo, importar tablas predefinidas y AML local, y unificarlo todo en la EFI final.
    link: /es/guide/ssdt
    linkText: Conocer los SSDT
  - icon:
      src: /icons/usb.svg
    title: USB y EDID
    details: Marca los puertos USB en la propia página y genera UTBMap.kext; inyecta el EDID del monitor por conector para corregir las pantallas negras en HDMI/DP.
    link: /es/guide/usb
    linkText: Personalizar USB
  - icon:
      src: /icons/display.svg
    title: Gestión de temas
    details: Instala temas verificados con sha256 desde el mercado de temas, o crea tu propia interfaz de arranque de OpenCore usando GoldenGate como plantilla.
    link: /es/guide/theme
    linkText: Gestionar temas
  - icon:
      src: /icons/package.svg
    title: Utilidades
    details: Descarga y grabación de imágenes, fuentes de parches OCLP, actualización de recursos de OpenCore/Kext, montaje de la ESP, copias de seguridad de la EFI y gestión de entradas de arranque UEFI.
    link: /es/guide/images
    linkText: Explorar utilidades
---

## Tres pasos para crear el arranque

<div class="home-steps">
  <a class="home-step" href="./guide/quick-start">
    <strong>1. Prepara</strong>
    <span>Confirma la configuración de la BIOS y la versión de macOS de destino, y descarga el paquete de instalación de tu plataforma.</span>
  </a>
  <a class="home-step" href="./guide/workflow">
    <strong>2. Configura</strong>
    <span>Detecta el hardware y elige plataforma, modelo, controladores, SSDT, USB y EDID con el asistente.</span>
  </a>
  <a class="home-step" href="./guide/generate">
    <strong>3. Genera</strong>
    <span>Primero genera la salida en un directorio para verificarla; cuando esté correcta, haz una copia de seguridad y escribe en la partición ESP.</span>
  </a>
</div>

## Cómo funciona QuickEFI

- **Funciona sin conexión**: la detección de hardware, la generación de la configuración y el procesamiento de SSDT/EDID se realizan en el equipo local; no se sube ninguna información del hardware.
- **Proceso verificable**: en cada paso puedes ver la configuración, los controladores y los parches que se van a escribir, con un resumen completo antes de generar.
- **Resultados reversibles**: antes de escribir en la ESP puedes hacer una copia de seguridad en `EFI-backup-<marca-de-tiempo>`, y el historial conserva una instantánea de la configuración de cada generación.
- **Sigue al proyecto upstream**: mantiene las reglas de configuración de RapidEFI y el flujo recomendado de OpenCore/Dortania, y actualiza continuamente los recursos de OpenCore y Kext.
- **Código abierto y gratuito**: publicado bajo AGPL-3.0, sin publicidad ni compras dentro de la aplicación.

::: warning Haz una copia de seguridad primero
QuickEFI no puede garantizar que todo el hardware arranque macOS a la primera. El resultado generado es solo un punto de partida verificable: conserva una EFI recuperable y el medio de instalación, y haz copia de seguridad de los datos importantes antes de escribir en el disco.
:::
