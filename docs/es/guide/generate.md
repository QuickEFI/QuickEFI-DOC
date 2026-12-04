# Generar el gestor de arranque

La generación del arranque es la salida de todo el flujo. Reúne los resultados del asistente de configuración, los SSDT, el USB, el EDID y el tema, y produce una EFI lista para usar.

## Comprobaciones antes de generar

Antes de pulsar generar, se recomienda confirmar cada punto:

- [ ] La plataforma, el nombre en clave de la plataforma y el modelo de SMBIOS coinciden con el macOS de destino;
- [ ] El esquema de iGPU/dGPU y los argumentos de arranque se ajustan al hardware;
- [ ] El layout-id de la tarjeta de sonido corresponde a los conectores de la placa base;
- [ ] Conoces las dependencias de OCLP del WiFi/Bluetooth;
- [ ] Los SSDT base están marcados por completo y los SSDT adicionales no presentan conflictos;
- [ ] La asignación de puertos USB se corresponde con los conectores reales;
- [ ] Si necesitas corregir HDMI/DP, has inyectado el EDID;
- [ ] El tema y `PickerVariant` son los esperados.

La página muestra un resumen de la configuración actual. Durante la generación se muestran el progreso y el registro; si falla, se indica el paso concreto.

## Salida a un directorio

Se recomienda usar este método la primera vez:

1. elige el directorio de salida;
2. pulsa generar y espera a que termine;
3. abre el directorio de salida y confirma que existen `EFI/BOOT`, `EFI/OC`, `EFI/OC/Kexts`, `EFI/OC/ACPI` y `config.plist`;
4. copia la EFI a la ESP de un USB de reserva y prueba el arranque.

Generar en un directorio no requiere permisos de administrador y no modifica los discos del equipo.

## Escritura en la partición ESP

Escribir en la ESP requiere permisos de administrador. El proceso habitual es:

1. elige la partición ESP de destino (puedes confirmarla antes con el [montaje de particiones](./mount.md));
2. elige «sobrescribir después de hacer copia de seguridad» o «combinar y sobrescribir directamente»;
3. confirma la escritura;
4. al terminar la generación, verifica `EFI/OC/config.plist`.

Diferencias entre los dos métodos de sobrescritura:

| Método | Comportamiento |
| --- | --- |
| Sobrescribir después de hacer copia de seguridad | Crea `EFI-backup-<marca-de-tiempo>` en la misma partición y después sobrescribe `EFI/BOOT` y `EFI/OC` |
| Combinar y sobrescribir directamente | No crea copia de seguridad y sobrescribe directamente `EFI/BOOT` y `EFI/OC` |

En ambos casos solo se sobrescriben `EFI/BOOT` y `EFI/OC`, y no se eliminan los directorios de otros fabricantes como Microsoft. Por eso este método también es seguro en equipos con arranque dual.

::: warning La escritura conlleva riesgos
Elegir la partición equivocada puede impedir que el sistema actual arranque. Antes de escribir, confirma el disco y la partición de destino, conserva una copia de seguridad externa y asegúrate de que el equipo dispone de un método de recuperación.
:::

## Verificación y manejo de fallos

Al terminar la generación se verifica `EFI/OC/config.plist`. Causas habituales de fallo:

::: details Permisos insuficientes
Vuelve a ejecutar QuickEFI como administrador. Enumerar y montar la ESP, leer las tablas ACPI y escribir en el disco requieren permisos elevados.
:::

::: details Espacio insuficiente en la ESP
La ESP suele tener solo entre 100 y 300 MB. Elimina directorios `EFI-backup-*` antiguos, o borra los Kext y recursos de temas que no necesites y vuelve a intentarlo.
:::

::: details Falla la verificación de config.plist
Normalmente alguna entrada de Kext, ACPI o controlador apunta a un archivo inexistente. Vuelve al paso correspondiente, revisa las casillas y genera de nuevo; también puedes consultar el registro para localizar el archivo que falta.
:::

::: details El equipo no arranca después de escribir
Arranca primero con un USB de reserva y confirma que la propia EFI funciona; después revisa el orden de arranque de la BIOS y Secure Boot. Conserva `EFI-backup-*` para poder revertir.
:::

## Historial

Cada generación correcta de la EFI guarda una instantánea de la configuración, que puedes revisar, volver a cargar o exportar de nuevo en el [historial](./history.md).

## Siguientes pasos

- Mantenimiento de la ESP después de escribir: [Gestión de arranque](./boot.md)
- Actualizar recursos tras la instalación: [Actualización de recursos](./resources.md)
- Si tienes problemas de arranque: [Preguntas frecuentes](./faq.md)
