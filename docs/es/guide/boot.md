# Gestión de arranque

La gestión de arranque sirve para mantener la EFI de una ESP montada y para ajustar el orden de arranque UEFI.

## Inspeccionar la EFI

Después de montar la ESP, la página muestra la estructura del directorio `EFI`:

- `EFI/BOOT/BOOTx64.efi`: entrada de arranque predeterminada;
- `EFI/OC/`: configuración, controladores, ACPI y recursos de OpenCore;
- `EFI/Microsoft/`: directorio de arranque de Windows (si existe).

Puedes abrir el directorio desde la página o hacer directamente una copia de todo el directorio `EFI`.

## Copia de seguridad y eliminación de EFI/OC

- **Copia de seguridad**: copia el `EFI/OC` actual a una ubicación concreta o genera una copia con marca de tiempo;
- **Eliminar**: elimina `EFI/OC`, para limpiar una configuración dañada.

::: danger Haz copia de seguridad antes de eliminar
Si eliminas `EFI/OC`, OpenCore no podrá arrancar. Asegúrate de tener una copia de seguridad recuperable o un USB de arranque.
:::

## Entradas de arranque UEFI

En Windows, `bcdedit` permite listar las entradas de arranque UEFI y establecer OpenCore como opción preferida:

1. abre **Gestión de arranque**;
2. consulta la lista actual de entradas de arranque;
3. selecciona la entrada que contiene OpenCore y establécela como preferida;
4. reinicia para verificar.

También puedes usar directamente `bcdedit /enum firmware` de Windows para consultar las entradas originales. Los nombres de las entradas pueden variar según la placa base; suelen incluir `OpenCore`, `EFI` o el modelo del disco.

## Notas para sistemas de arranque dual

- Solo se sobrescriben `EFI/BOOT` y `EFI/OC`; no elimines `EFI/Microsoft`;
- si desaparece la entrada de arranque de Windows, puedes ejecutar la reparación de arranque en Windows o volver a crear la entrada de arranque UEFI;
- si después de ajustar el orden de arranque OpenCore no arranca, puedes seleccionar Windows temporalmente desde el menú de arranque de la BIOS.

## Páginas relacionadas

- [Montaje de particiones](./mount.md): monta primero la ESP.
- [Generar el gestor de arranque](./generate.md): vuelve a escribir la EFI.
- [Preguntas frecuentes](./faq.md): diagnóstico de entradas de arranque y del arranque.
