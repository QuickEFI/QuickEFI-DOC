# Notas

QuickEFI opera directamente sobre particiones, discos y EFI. Antes de usarlo, conoce las siguientes limitaciones y riesgos.

## Permisos

Las siguientes operaciones requieren permisos de administrador:

- enumerar y montar particiones ESP;
- escribir en la ESP o en un disco;
- leer las tablas ACPI del equipo.

Si no se han elevado los permisos, los botones correspondientes muestran un aviso; la operación no falla de forma silenciosa. Si preparas la EFI para otro ordenador, exportar el informe de hardware y las tablas ACPI también requiere los permisos correspondientes.

## Riesgos de escritura

- **Escribir en un USB borra el disco completo**, incluidas todas sus particiones;
- **Escribir en la ESP solo sobrescribe `EFI/BOOT` y `EFI/OC`**, y conserva los directorios de otros fabricantes como Microsoft;
- antes de escribir, confirma el dispositivo de destino y conserva una copia de la EFI que arranca y un medio de recuperación;
- en la primera generación se recomienda generar en un directorio y escribir solo después de verificarlo con un USB de reserva.

## Diferencias entre plataformas

| Función | Windows | macOS | Linux |
| --- | --- | --- | --- |
| Escaneo de hardware | Completo | Parcial | Parcial |
| Escaneo de puertos USB del equipo | Compatible | Adición manual | Adición manual |
| Montaje y escritura de la ESP | Compatible | Compatible | Compatible (no verificado por completo) |
| Escritura de imágenes | Compatible | Compatible | No disponible |
| Gestión de entradas de arranque UEFI | `bcdedit` | No disponible | No disponible |

La versión de escritorio es la más completa en Windows; las compilaciones, los iconos y las operaciones de particiones en macOS/Linux aún no se han verificado por completo en equipos reales.

## Herramientas externas

- **DMG**: en Windows se necesita `dmg2img.exe`, en el directorio del programa o en el PATH; en macOS se usa el `hdiutil` del sistema.
- **RDR**: requiere R-Drive Image instalado en el equipo, con la entrada de línea de comandos `r-driveimagecl.exe`; el parámetro de partición de origen es `1:1` por defecto.
- **OCLP**: el parche debe aplicarse ejecutando OCLP en macOS; QuickEFI solo prepara la configuración y los recursos relacionados.
- **Red**: los índices de temas, imágenes y OCLP se obtienen por HTTPS; las fuentes propias deben ser accesibles y tener un formato JSON correcto.

## No se garantiza el éxito

Un Hackintosh depende en gran medida de la versión del hardware, la BIOS, el firmware, la versión de macOS y la combinación de controladores. Lo que genera QuickEFI es un punto de partida de configuración verificable y reversible:

- los avisos de compatibilidad no equivalen a una garantía de arranque;
- la configuración automática sigue necesitando una revisión punto por punto;
- ante un problema, recurre primero al historial y a la copia de seguridad de la EFI;
- conserva un USB de arranque para no quedarte sin medio de recuperación cuando el sistema no arranque.

## Licencia y proyecto upstream

QuickEFI es un fork de [JeoJay127/RapidEFI-Tool](https://github.com/JeoJay127/RapidEFI-Tool); los derechos de autor del proyecto original pertenecen a © 2024 JeoJay. Este proyecto se publica bajo [AGPL-3.0](https://github.com/QuickEFI/QuickEFI-DOC/blob/main/LICENSE) y es obligatorio conservar los avisos originales de derechos de autor y de licencia.
