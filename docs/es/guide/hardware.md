# Información de hardware

La página de información de hardware responde a tres preguntas: qué configuración tiene este equipo, hasta qué punto puede aprovecharse en macOS y qué controladores y parches conviene elegir después.

## Leer el hardware del equipo

Al abrir la página, pulsa **Actualizar información de hardware** y QuickEFI leerá:

- la CPU y el nombre en clave de la plataforma;
- la marca, el modelo y el chipset de la placa base;
- la capacidad y la frecuencia de la memoria;
- la GPU (iGPU y dGPU);
- la tarjeta de sonido y su layout;
- la tarjeta de red Ethernet, el WiFi y el Bluetooth;
- los discos y los controladores USB;
- los monitores y el EDID.

Los resultados de la detección se usan como valores predeterminados del asistente de configuración. Si la plataforma de CPU o la placa base se detectan de forma incorrecta, puedes ajustarlas manualmente en el asistente.

## Avisos de compatibilidad

Cada tipo de hardware muestra un estado de compatibilidad:

| Estado | Significado |
| --- | --- |
| Compatible | Normalmente se puede usar directamente o ya existe un controlador maduro |
| Parcialmente compatible | Requiere Kext o parches adicionales, o algunas funciones están limitadas (por ejemplo, AirDrop o Sidecar) |
| No compatible | Hay que cambiar el hardware, bloquear el dispositivo o no se puede usar en esa plataforma |

::: warning Los avisos no son una garantía
La valoración de compatibilidad se basa en reglas integradas y en casos conocidos, y no implica que el sistema vaya a arrancar con seguridad. El resultado final depende de la versión concreta del hardware, de la BIOS y de la configuración.
:::

## Exportar e importar informes de hardware

La página de información de hardware permite exportar el informe de hardware y las tablas ACPI del equipo, y también importar los datos de otro ordenador:

1. exporta el informe de hardware y el directorio de tablas ACPI en el equipo de destino;
2. importa el informe de hardware en el equipo actual y, si hace falta, selecciona también el directorio de tablas ACPI;
3. el asistente de configuración usará los datos importados como valores predeterminados;
4. al personalizar los SSDT podrás extraer o generar parches a partir de las tablas ACPI importadas.

Si preparas la EFI para otro ordenador, se recomienda proporcionar también el directorio de tablas ACPI de ese equipo; de lo contrario, algunos SSDT solo podrán usar tablas predefinidas genéricas.

## Generar una configuración recomendada con un clic

Cuando hayas confirmado que la detección del hardware es correcta, puedes pulsar para generar una configuración recomendada con un clic:

- selecciona automáticamente la plataforma de CPU, el nombre en clave de la plataforma y el modelo de SMBIOS;
- recomienda los controladores de iGPU/dGPU, tarjeta de red, WiFi y Bluetooth según el hardware;
- marca automáticamente los SSDT base;
- pasa al asistente de configuración para seguir ajustando los detalles.

La configuración automática es un punto de partida. Antes de instalar conviene revisar cada apartado, especialmente las opciones relacionadas con la GPU, la tarjeta de red y el WiFi/OCLP.

## Problemas de detección habituales

::: details La plataforma de CPU se detecta incorrectamente
Selecciona manualmente la plataforma de CPU y el nombre en clave correctos en el asistente de configuración. Las plataformas antiguas o las muestras de ingeniería (ES/QS) pueden no detectarse automáticamente.
:::

::: details La tarjeta inalámbrica no aparece
Algunas tarjetas USB o interfaces poco habituales no aparecen en la lista de hardware. Puedes elegir manualmente el esquema de WiFi/Bluetooth en el asistente de configuración; las tarjetas Intel suelen necesitar OCLP o `itlwm`.
:::

::: details Solo se muestran algunas de las GPU
Las máquinas virtuales, las GPU sin salida de vídeo o los dispositivos sin controlador instalado pueden no leerse por completo. Puedes comprobarlo con la información del sistema o con el Administrador de dispositivos de Windows y seleccionarlas manualmente en el asistente de configuración.
:::

## Siguientes pasos

- [Asistente de configuración](./wizard.md): elige la plataforma, el modelo y los controladores según el hardware.
- [SSDT personalizado](./ssdt.md): gestiona los parches de plataforma y las tablas ACPI.
