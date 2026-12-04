# Historial

Cada generación correcta de la EFI guarda una instantánea de la configuración. El historial sirve para revisar las opciones de aquel momento, volver a cargarlas y seguir editando, o exportar de nuevo directamente.

## Qué puedes hacer

- **Revisar**: consulta la plataforma, el modelo, los controladores, los SSDT, el USB y el EDID usados en una generación concreta.
- **Volver a cargar**: carga la configuración del historial en la sesión actual y modifícala a partir de ella.
- **Volver a exportar**: sin modificar la configuración, genera de nuevo la EFI con los ajustes de aquel momento.

## Cuándo usarlo

- Cuando después de ajustar un controlador o un SSDT el sistema no arranca y necesitas volver a la última configuración válida;
- cuando un mismo equipo necesita varias EFI para distintas versiones de macOS;
- cuando preparas EFI para varios equipos con hardware similar y quieres reutilizar configuraciones anteriores;
- cuando quieres comparar las diferencias entre dos configuraciones antes de escribir en la ESP.

## Ten en cuenta

- El historial guarda instantáneas de la configuración, no todos los archivos EFI generados en su momento; al volver a exportar se usan las versiones actuales de los recursos.
- Si después actualizas OpenCore o los Kext, al volver a exportar se usarán los recursos nuevos, no las versiones antiguas de entonces.
- Después de cargar una configuración del historial, un cambio de plataforma sigue provocando el recálculo de los SSDT base.

## Siguientes pasos

- [Generar el gestor de arranque](./generate.md): vuelve a generar la EFI.
- [Actualización de recursos](./resources.md): gestiona las versiones de OpenCore y Kext.
