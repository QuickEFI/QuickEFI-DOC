# Montaje de particiones

La página de montaje de particiones sirve para consultar las particiones ESP/EFI del equipo y montarlas en una letra de unidad temporal, para revisar o sustituir la EFI.

## Qué puedes hacer

- Enumera las particiones ESP/EFI de los discos del equipo;
- monta en una letra de unidad temporal;
- abre directamente el directorio montado;
- desmonta al terminar para liberar la letra de unidad.

## Pasos

1. Ejecuta QuickEFI como administrador;
2. abre **Montaje de particiones**;
3. localiza la partición ESP correspondiente al disco de destino y pulsa montar;
4. cuando se monte correctamente, abre el directorio y revisa la carpeta `EFI`;
5. al terminar, pulsa desmontar.

::: warning Requiere permisos de administrador
Enumerar y montar la ESP requiere permisos de administrador. Si no se han elevado los permisos, la lista puede aparecer vacía o los botones pueden estar deshabilitados.
:::

## Qué puedes hacer después de montar

- Consultar `EFI/BOOT` y `EFI/OC` existentes;
- hacer una copia manual de todo el directorio `EFI`;
- escribir en la ESP con [Generar el gestor de arranque](./generate.md);
- hacer copia o eliminar `EFI/OC` con [Gestión de arranque](./boot.md).

## Preguntas frecuentes

::: details No aparece la partición ESP
Confirma que has elevado los permisos y comprueba si el disco usa una tabla de particiones GPT/GUID. Algunos discos externos USB o discos conectados a un controlador RAID pueden no enumerarse.
:::

::: details Falla el montaje
Puede deberse a un conflicto de letras de unidad o a que otro programa está usando la partición. Desmonta los montajes existentes, cierra las ventanas del explorador de archivos y vuelve a intentarlo.
:::

::: details El directorio sigue apareciendo después de desmontar
Desmontar solo elimina la letra de unidad; las ventanas ya abiertas pueden seguir mostrando contenido en caché. Cierra las ventanas.
:::
