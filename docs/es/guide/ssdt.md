# SSDT personalizado

Los SSDT sirven para completar las diferencias de plataforma que OpenCore no puede gestionar automáticamente, como la gestión de energía de la CPU, las propiedades de energía USB, el bloqueo de dispositivos y la suplantación de GPU. QuickEFI organiza los SSDT en tres orígenes que se integran en la EFI final.

## Tres pestañas

### SSDT base

Parches que la plataforma añade automáticamente, más los opcionales agrupados por plataforma:

- parches comunes de plataforma (como `SSDT-PLUG`, `SSDT-EC-USBX`, `SSDT-AWAC`, etc.);
- opcionales agrupados por plataforma de CPU, chipset o tipo de dispositivo;
- cada elemento incluye una descripción de su finalidad y una indicación de las plataformas compatibles.

Al cambiar de plataforma, la lista se recalcula según la nueva plataforma y se conservan las casillas que siguen siendo válidas.

### Extraer SSDT

Se usa para gestionar las tablas ACPI del equipo local o del equipo de destino:

1. exporta las tablas ACPI del equipo o selecciona un directorio ACPI existente;
2. la herramienta lista los `SSDT*.aml` / `.dat`;
3. puedes descompilarlos para revisar su contenido y añadirlos a la EFI cuando los hayas confirmado;
4. permite leer tablas ACPI en Windows, macOS y Linux.

::: warning No cargues directamente las tablas del fabricante
Cargar directamente las tablas OEM del fabricante puede entrar en conflicto con OpenCore u otros parches. Normalmente solo se cargan tablas reescritas o recortadas para corregir un problema concreto.
:::

### SSDT disponibles

Tablas predefinidas integradas y archivos `.aml` / `.dsl` importados localmente:

- las tablas integradas están clasificadas por finalidad y pueden añadirse directamente;
- permite importar archivos locales;
- el resultado de la descompilación puede servir para revisar o modificar de nuevo.

## Dónde se guardan los archivos

Todos los archivos generados, extraídos e importados se guardan en `guide_staging/ACPI`, dentro del directorio de datos de la aplicación. Al generar la EFI, este directorio es la única fuente de ACPI, por lo que:

- los elementos desmarcados en la página de SSDT no entran en la EFI;
- los archivos colocados manualmente en `guide_staging/ACPI` se pueden copiar al generar;
- volver a generar no arrastra archivos de plataformas anteriores a la nueva configuración (se tiene en cuenta la selección actual).

## Proceso de generación

Al generar la EFI se invoca el motor ACPI integrado, que compila los SSDT seleccionados como `.aml`, los copia en `EFI/OC/ACPI` y añade las entradas correspondientes en `ACPI/Add` de `config.plist`.

Si la compilación falla, el flujo de generación muestra un mensaje de error. Las causas habituales son:

- errores de sintaxis DSL o referencias a objetos inexistentes;
- conflictos de nombres o de ámbito con otros SSDT;
- plataforma incorrecta (por ejemplo, usar un parche exclusivo de Intel en una plataforma AMD).

## Recomendaciones de selección

- **Primero pocos, después más**: carga solo las tablas relacionadas con el problema actual y añade el resto una a una cuando el sistema arranque.
- **Cambia solo un tipo cada vez**: añadir varios parches desconocidos a la vez dificulta la resolución de problemas.
- **Conserva los archivos originales**: se recomienda guardar los AML/DSL importados y las tablas ACPI extraídas para poder revertir.
- **Apóyate en la información de hardware**: los resultados de detección de plataforma y dispositivos influyen en las recomendaciones; completa primero la [información de hardware](./hardware.md) y después personaliza los SSDT.

## Siguientes pasos

- [USB personalizado](./usb.md): gestiona la asignación de puertos.
- [Generar el gestor de arranque](./generate.md): integra los SSDT en la EFI final.
