# Inicio rápido

Esta página te ayuda a preparar QuickEFI, confirmar los ajustes de la BIOS y generar tu primera EFI en diez minutos.

## Requisitos del sistema

| Plataforma | Compatibilidad | Descripción |
| --- | --- | --- |
| Windows 10/11 x64 | Objetivo principal, la más completa en cuanto a verificación | Compatible con el escaneo de hardware, el montaje de la ESP, la grabación de imágenes y la gestión de entradas de arranque UEFI |
| macOS | Disponible | Algunas operaciones exclusivas de Windows se ocultan o muestran un aviso según la plataforma |
| Linux | Disponible | La aplicación no permite escribir imágenes; las operaciones de particiones no están totalmente verificadas |

Para compilar desde el código fuente necesitas Flutter 3.41.x (la CI fija la 3.41.9); consulta [Compilar desde el código fuente](../reference/build.md).

## Descarga

- [Última versión](https://github.com/QuickEFI/QuickEFI/releases/latest)
- Windows: `QuickEFI-Windows-x64.zip`
- macOS: `QuickEFI-macOS-universal.zip`
- Linux: `QuickEFI-Linux-x64.tar.gz`

En Windows, descomprime el archivo y ejecuta `quickefi.exe` directamente. Si aparece un aviso de que faltan bibliotecas en tiempo de ejecución, puedes colocar el directorio `dll` del paquete de publicación (`msvcp140.dll`, `vcruntime140.dll`, `vcruntime140_1.dll`) en la misma carpeta que el programa, o instalar Microsoft Visual C++ Redistributable.

## Antes del primer arranque

### 1. Revisa la BIOS

Se recomienda confirmar los siguientes ajustes; los nombres pueden variar ligeramente según la placa base:

- **Secure Boot**: desactivado
- **CSM / Módulo de compatibilidad**: desactivado (algunas plataformas antiguas o GPU concretas necesitan activarlo; consulta más abajo)
- **Modo de arranque**: UEFI only
- **Modo SATA**: AHCI
- **Above 4G Decoding**: activado
- **Fast Boot**: desactivado

En plataformas antiguas (4.ª generación y anteriores) o con algunas GPU de la serie RX 400/500 puede ser necesario activar CSM; de lo contrario, la pantalla puede mostrar artefactos o el sistema puede no arrancar. La página de información de hardware muestra avisos para la plataforma y la GPU actuales, que puedes valorar junto con el [asistente de configuración](./wizard.md).

### 2. Prepara el medio de instalación

Descarga una imagen de macOS en «Gestión de imágenes» y grábala en un USB, o usa un medio de instalación que ya tengas. La grabación de la imagen borra el disco completo, así que confirma antes el dispositivo de destino. Consulta [Gestión de imágenes](./images.md).

### 3. Prepara una EFI recuperable

Si este equipo ya tiene una EFI funcional, haz primero una copia de seguridad en un USB u otra partición. Al escribir en la ESP, QuickEFI permite elegir «sobrescribir después de hacer copia de seguridad», pero una copia externa adicional es más segura.

## Ejecución y permisos

- La detección de hardware no requiere permisos de administrador.
- Las siguientes operaciones requieren ejecutar la aplicación como administrador: enumerar y montar la ESP, escribir en el disco y leer las tablas ACPI del equipo.
- Si no se han elevado los permisos, los botones correspondientes muestran un aviso; la operación no falla de forma silenciosa.

## Genera tu primera EFI

1. Abre **Información de hardware** y confirma los resultados de detección de la CPU, la placa base, la GPU y la tarjeta de red. Si preparas la EFI para este equipo, pulsa primero «Actualizar información de hardware».
2. Entra en **Asistente de configuración** y elige sucesivamente la plataforma de CPU, el tipo de plataforma, el nombre en clave de la plataforma, la versión de macOS y el modelo de SMBIOS.
3. Ajusta según necesites la iGPU/dGPU, la tarjeta de sonido, la tarjeta de red, el WiFi/OCLP, los argumentos de arranque y los controladores UEFI.
4. Entra en **SSDT personalizado** y confirma los parches base; si hace falta, extrae o añade SSDT adicionales.
5. Si necesitas personalizar el USB, entra en **USB personalizado**, analiza los puertos y marca los que uses realmente.
6. Entra en **Generar el gestor de arranque**, revisa el resumen y **genera primero en un directorio**.
7. Prueba el arranque con un USB de reserva; cuando confirmes que puedes entrar en el instalador o en el sistema, valora escribir en la ESP.

::: warning Verifica primero y escribe después
En la primera generación no sobrescribas directamente la ESP de este equipo. Genera en un directorio y verifícalo con un USB de reserva o con otro disco; cuando esté correcto, escribe.
:::

## Siguientes pasos

- Conoce la función de cada paso: [Flujo de trabajo completo](./workflow.md)
- Confirma el hardware y la compatibilidad: [Información de hardware](./hardware.md)
- Si tienes problemas: [Preguntas frecuentes](./faq.md)
- Ejecuta desde el código fuente: [Compilar desde el código fuente](../reference/build.md)
