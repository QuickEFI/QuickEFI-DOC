# EDID personalizado

La inyección de EDID sirve para corregir la pantalla negra, las resoluciones anómalas o la limitación de la frecuencia de refresco de la iGPU Intel en los conectores HDMI/DP. QuickEFI escribe el EDID del monitor en `DeviceProperties` de la iGPU y se aplica junto con la EFI.

::: info Ámbito de aplicación
La personalización de EDID afecta a los tres conectores de la iGPU Intel: `AAPL00`, `AAPL01` y `AAPL02`, que corresponden a `override-no-connect` de WhateverGreen. En plataformas sin iGPU esta función está desactivada.
:::

## Obtener el EDID

Hay tres formas:

1. **Leer el monitor del equipo**: la herramienta lista los monitores conectados actualmente y su EDID;
2. **Importar un archivo**: selecciona un EDID en formato `.bin`;
3. **Pegar el valor hexadecimal**: copia el contenido EDID de 128/256 bytes desde otra herramienta.

## Asignar conectores

Cada conector de la iGPU puede tener asignado un monitor, o bien repartirse automáticamente según el tipo de conexión:

- **HDMI**: habitual en televisores y algunos monitores;
- **DP**: conector DisplayPort;
- **VGA**: monitores antiguos o escenarios con adaptador.

La asignación automática empareja los monitores según el tipo de conexión actual del conector. Si el número de conector no coincide con el puerto físico, puedes ajustarlo manualmente.

## Dónde se escribe

Al generar la EFI, el EDID se escribe en `DeviceProperties` de `config.plist`:

```text
PciRoot(0x0)/Pci(0x2,0x0)
└── AAPL00,override-no-connect = <EDID 数据>
```

Los conectores se mantienen coherentes con los de la iGPU seleccionados al generar la EFI. Volver a generar la EFI sobrescribe los valores inyectados anteriormente.

## Consideraciones

- La correspondencia entre el número de conector y los puertos del framebuffer varía según la plataforma; no te guíes solo por el serigrafiado de la placa base.
- Inyectar el EDID de un monitor equivocado puede provocar pantalla negra o resoluciones anómalas; se recomienda cambiar solo un conector cada vez.
- Si usas la salida de una dGPU, normalmente no necesitas inyectar EDID en la iGPU.
- Después de modificar, verifica primero con un USB de reserva y escribe en la ESP cuando la pantalla funcione correctamente.

## Preguntas frecuentes

::: details Sigue habiendo pantalla negra después de la inyección
Confirma que el monitor está conectado al conector correspondiente de la iGPU y comprueba si la configuración del framebuffer tiene ese puerto activado. Algunas plataformas necesitan configurar a la vez `framebuffer-conX-enable` y el tipo de conector.
:::

::: details Cómo revertir
Elimina la entrada `AAPL0x,override-no-connect` correspondiente en `DeviceProperties`, o vuelve a generar desde el historial una configuración sin inyección de EDID.
:::

## Siguientes pasos

- [Generar el gestor de arranque](./generate.md): integra la inyección de EDID en la EFI final.
- [Preguntas frecuentes](./faq.md): diagnóstico relacionado con pantalla y conectores.
