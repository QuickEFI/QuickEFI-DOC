---
title: Download QuickEFI
description: Download the QuickEFI desktop app for Windows, macOS and Linux, including requirements and installation steps.
---

# Download QuickEFI

QuickEFI is a free, offline OpenCore bootloader configuration tool. Desktop packages are built from source by GitHub Actions and never bundle macOS installation images.

## Stable release

Official builds are published on GitHub Releases. Pick the archive for your platform:

| Platform | Architecture | File | Download |
| --- | --- | --- | --- |
| Windows | x64 | `QuickEFI-Windows-x64.zip` | [Download](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-Windows-x64.zip) |
| macOS | Universal (Intel / Apple Silicon) | `QuickEFI-macOS-universal.zip` | [Download](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-macOS-universal.zip) |
| Linux | x64 | `QuickEFI-Linux-x64.tar.gz` | [Download](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-Linux-x64.tar.gz) |

> Direct links point to the latest stable release. If a link returns 404, choose the build manually on [Releases](https://github.com/QuickEFI/QuickEFI/releases).

## Beta builds

Every push to the main branch rebuilds the `beta` release. It contains the newest changes and may be unstable; switch back to the stable build when reporting a problem.

[Download the beta build](https://github.com/QuickEFI/QuickEFI/releases/tag/beta)

## Requirements

- **Windows**: Windows 10 1809 or later, or Windows 11, x64.
- **macOS**: macOS 10.15 Catalina or later, Intel or Apple Silicon.
- **Linux**: x64 desktop with GTK 3 (preinstalled on most distributions).
- Extra disk space is needed to generate EFI folders, download images and write USB drives.

::: info Platform support
Windows is the most thoroughly tested platform. macOS and Linux can configure and generate EFI, but partition operations and USB port scanning have not been fully validated on real hardware. Use Windows for ESP work, USB writing or local USB scanning.
:::

## Installation

### Windows

1. Unzip `QuickEFI-Windows-x64.zip`.
2. Run `quickefi.exe`. If SmartScreen appears on first launch, choose “More info → Run anyway”.

### macOS

1. Unzip `QuickEFI-macOS-universal.zip` and drag `QuickEFI.app` into Applications.
2. If Gatekeeper blocks the first launch, right-click the app and choose “Open”, or allow it under “System Settings → Privacy & Security”.

### Linux

```bash
mkdir QuickEFI
tar -xzf QuickEFI-Linux-x64.tar.gz -C QuickEFI
cd QuickEFI
./quickefi
```

## After downloading

- File names should match the table above; the archive should not contain unrelated executables.
- The release page lists the commit and build number, which you can compare with the version shown on the app’s About screen.
- If you downloaded from a third-party mirror, treat the GitHub Releases artifact as authoritative.

## Need a macOS installation image?

QuickEFI generates EFI folders only and does not provide macOS installers. See [image resources](https://efires.opkg.cn/downloads) for direct links, USB writing guides and DMG/ISO/CDR conversion.

To compile or audit the code yourself, see [Build from source](/en/reference/build).
