# Acerca de QuickEFI

QuickEFI es una herramienta gratuita y sin conexión para configurar el arranque de OpenCore, cuyo objetivo es que cualquier usuario pueda completar todo el flujo, desde la detección del hardware hasta la generación de la EFI.

Es un fork de [RapidEFI](https://github.com/JeoJay127/RapidEFI-Tool): mantiene sus reglas de configuración y el flujo recomendado de OpenCore/Dortania, y reorganiza las funciones en tres secciones:

- **Información de hardware**: CPU, placa base, GPU, tarjeta de sonido, tarjeta de red, WiFi, Bluetooth, discos, controladores USB y monitores;
- **Generar el gestor de arranque**: asistente de configuración, SSDT personalizado, USB personalizado, EDID personalizado, generación del arranque, gestión de temas e historial;
- **Utilidades**: gestión de imágenes, parches OCLP, actualización de recursos, montaje de particiones, gestión de arranque y preguntas frecuentes.

## Enlaces del proyecto

- [Repositorio principal de QuickEFI](https://github.com/QuickEFI/QuickEFI)
- [Última versión](https://github.com/QuickEFI/QuickEFI/releases/latest)
- [Informar de un problema](https://github.com/QuickEFI/QuickEFI/issues)
- [Repositorio de documentación](https://github.com/QuickEFI/QuickEFI-DOC)

## Proyecto upstream y licencia

Las reglas de configuración y las versiones anteriores de QuickEFI provienen de [JeoJay127/RapidEFI-Tool](https://github.com/JeoJay127/RapidEFI-Tool); los derechos de autor del proyecto original pertenecen a © 2024 JeoJay.

Este proyecto se publica bajo la [Licencia Pública General Affero de GNU, versión 3 (AGPL-3.0)](https://github.com/QuickEFI/QuickEFI-DOC/blob/main/LICENSE):

- puedes usarlo, modificarlo y redistribuirlo libremente;
- debes conservar los avisos originales de derechos de autor y de licencia;
- las versiones modificadas deben distribuir su código fuente con la misma licencia.

Si solo quieres usar la versión upstream, visita [RapidEFI](https://github.com/JeoJay127/RapidEFI-Tool).

## Proyectos relacionados

- [OpenCorePkg](https://github.com/acidanthera/OpenCorePkg): guía de arranque y especificación de configuración
- [Dortania OpenCore Install Guide](https://dortania.github.io/OpenCore-Install-Guide/): guía de instalación y solución de problemas
- [USBToolBox](https://github.com/USBToolBox/tool): asignación de puertos USB y UTBMap
- [WhateverGreen](https://github.com/acidanthera/WhateverGreen): conectores de la iGPU e inyección de EDID
- [OpenCore-Legacy-Patcher](https://github.com/dortania/OpenCore-Legacy-Patcher): parches para modelos antiguos

## Sitio de documentación

Este sitio está construido con [VitePress](https://vitepress.dev/) y su código fuente está en [QuickEFI-DOC](https://github.com/QuickEFI/QuickEFI-DOC); tras enviar cambios a `main`, GitHub Actions lo despliega automáticamente.

Si encuentras errores en la documentación o quieres aportar casos, puedes abrir un Issue o un Pull Request en el repositorio de documentación.

::: warning Aviso legal
La instalación de un Hackintosh implica riesgos y puede provocar pérdida de datos o que el sistema no arranque. Haz copia de seguridad de tus datos y asume el riesgo correspondiente. QuickEFI no garantiza que cualquier combinación de hardware pueda arrancar macOS.
:::
