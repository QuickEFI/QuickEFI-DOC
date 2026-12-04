---
title: Descargar QuickEFI
description: Descarga QuickEFI para Windows, macOS y Linux, con requisitos del sistema y pasos de instalación.
---

# Descargar QuickEFI

QuickEFI es una herramienta gratuita y sin conexión para configurar el gestor de arranque OpenCore. Los paquetes de escritorio se compilan desde el código fuente con GitHub Actions y no incluyen imágenes de instalación de macOS.

## Versión estable

Las versiones oficiales se publican en GitHub Releases. Elige el archivo de tu plataforma:

| Plataforma | Arquitectura | Archivo | Descarga |
| --- | --- | --- | --- |
| Windows | x64 | `QuickEFI-Windows-x64.zip` | [Descargar](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-Windows-x64.zip) |
| macOS | Universal (Intel / Apple Silicon) | `QuickEFI-macOS-universal.zip` | [Descargar](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-macOS-universal.zip) |
| Linux | x64 | `QuickEFI-Linux-x64.tar.gz` | [Descargar](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-Linux-x64.tar.gz) |

> Los enlaces directos apuntan a la última versión estable. Si devuelven 404, elige la compilación manualmente en [Releases](https://github.com/QuickEFI/QuickEFI/releases).

## Versiones beta

Cada envío a la rama main reconstruye la versión `beta`. Incluye los cambios más recientes y puede ser inestable; vuelve a la versión estable antes de informar de un problema.

[Descargar la versión beta](https://github.com/QuickEFI/QuickEFI/releases/tag/beta)

## Requisitos del sistema

- **Windows**: Windows 10 1809 o posterior, o Windows 11, x64.
- **macOS**: macOS 10.15 Catalina o posterior, Intel y Apple Silicon.
- **Linux**: escritorio x64 con GTK 3 (preinstalado en la mayoría de las distribuciones).
- Se necesita espacio adicional en disco para generar las carpetas EFI, descargar imágenes y escribir unidades USB.

::: info Diferencias entre plataformas
Windows es la plataforma más probada. macOS y Linux permiten configurar y generar EFI, pero las operaciones de particiones y el escaneo de puertos USB no se han validado por completo en hardware real. Para trabajar con la ESP, escribir USB o escanear puertos locales, usa Windows.
:::

## Instalación

### Windows

1. Descomprime `QuickEFI-Windows-x64.zip`.
2. Ejecuta `quickefi.exe`. Si SmartScreen aparece en el primer inicio, elige «Más información → Ejecutar de todas formas».

### macOS

1. Descomprime `QuickEFI-macOS-universal.zip` y arrastra `QuickEFI.app` a Aplicaciones.
2. Si Gatekeeper bloquea el primer inicio, haz clic derecho en la app y elige «Abrir», o permítela en «Ajustes del Sistema → Privacidad y seguridad».

### Linux

```bash
mkdir QuickEFI
tar -xzf QuickEFI-Linux-x64.tar.gz -C QuickEFI
cd QuickEFI
./quickefi
```

## Después de descargar

- Los nombres de archivo deben coincidir con la tabla; el archivo no debe contener ejecutables adicionales.
- La página de la versión indica el commit y el número de compilación, que puedes comparar con la versión que muestra «Acerca de» en la aplicación.
- Si descargaste desde un espejo de terceros, toma como referencia el artefacto de GitHub Releases.

## ¿También necesitas una imagen de instalación de macOS?

QuickEFI solo genera carpetas EFI y no proporciona instaladores de macOS. Los enlaces directos, las guías de grabación y la conversión DMG/ISO/CDR están en [Imágenes](https://efires.opkg.cn/downloads).

Para compilar o auditar el código, consulta [Compilar desde el código](/es/reference/build).
