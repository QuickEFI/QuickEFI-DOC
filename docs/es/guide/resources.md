# Actualización de recursos

QuickEFI incluye un conjunto de recursos de OpenCore y Kext. La página de actualización de recursos sirve para obtener versiones nuevas, de modo que la próxima EFI generada use un gestor de arranque y unos controladores actualizados.

## Qué se actualiza

- **OpenCore**: núcleo de arranque, controladores y herramientas;
- **Kext**: paquetes de controladores habituales;
- **OCLP y recursos de tiempo de ejecución**: se actualizan por separado según el módulo funcional.

La página muestra la versión actual, las versiones disponibles y la fecha de actualización. Una vez completada la descarga, la nueva versión se usará automáticamente la próxima vez que se genere una EFI.

## Operaciones

1. Abre **Actualización de recursos** y consulta los elementos actualizables;
2. selecciona el recurso que quieres actualizar e inicia la descarga;
3. espera a que termine la verificación y la extracción;
4. vuelve a la generación del arranque y genera de nuevo la EFI.

Permite descargar desde espejos y restaurar la versión integrada. Si la actualización falla, puedes volver a los recursos integrados sin afectar a las EFI existentes.

## Cuándo actualizar

- Cuando una nueva versión de OpenCore corrige problemas de arranque o añade compatibilidad con nuevas plataformas;
- cuando necesitas Kext nuevos para adaptarte a un macOS nuevo;
- cuando hay que actualizar los recursos de temas u OCLP;
- cuando la EFI actual funciona correctamente, no es necesario actualizar de inmediato con cada publicación.

::: warning Haz copia de seguridad antes de actualizar
La EFI que se genera de nuevo después de actualizar OpenCore o los Kext es una configuración nueva. Antes de escribir en la ESP, conserva una copia de la EFI que arranca actualmente y sustituye cuando hayas confirmado que la nueva versión arranca.
:::

## Versiones y compatibilidad

- Existe una relación de compatibilidad entre la versión de OpenCore, la versión de macOS y la versión de los Kext;
- el asistente de configuración elige la versión de los recursos según el macOS de destino;
- si has sustituido manualmente archivos de `EFI/OC`, la actualización de recursos no fusionará automáticamente esos cambios.

## Siguientes pasos

- [Generar el gestor de arranque](./generate.md): genera de nuevo la EFI con los recursos nuevos.
- [Historial](./history.md): vuelve a una configuración anterior.
