# Quick start

This page helps you get QuickEFI ready, confirm BIOS settings and generate your first EFI within ten minutes.

## System requirements

| Platform | Support | Notes |
| --- | --- | --- |
| Windows 10/11 x64 | Primary target, most thoroughly verified | Supports hardware scanning, ESP mounting, installer writing and UEFI boot entry management |
| macOS | Available | Some Windows-only operations are hidden or flagged on this platform |
| Linux | Available | No in-app installer writing; partition operations are not fully verified |

Building from source requires Flutter 3.41.x (CI pins 3.41.9); see [Build from source](../reference/build.md).

## Download

- [Latest release](https://github.com/QuickEFI/QuickEFI/releases/latest)
- Windows: `QuickEFI-Windows-x64.zip`
- macOS: `QuickEFI-macOS-universal.zip`
- Linux: `QuickEFI-Linux-x64.tar.gz`

On Windows, extract the archive and run `quickefi.exe` directly. If it reports missing runtime libraries, put the `dll` folder from the release package (`msvcp140.dll`, `vcruntime140.dll`, `vcruntime140_1.dll`) in the same directory as the program, or install the Microsoft Visual C++ Redistributable.

## Before the first launch

### 1. Check the BIOS

It is best to confirm the following settings first; names vary slightly between motherboards:

- **Secure Boot**: disabled
- **CSM / Compatibility Support Module**: disabled (some older platforms or specific graphics cards need it enabled; see below)
- **Boot mode**: UEFI only
- **SATA mode**: AHCI
- **Above 4G Decoding**: enabled
- **Fast Boot**: disabled

Older platforms (4th generation and below) or some RX 400/500 series graphics cards may need CSM enabled, otherwise you may see graphical corruption or fail to boot. The Hardware info page shows hints for the current platform and graphics card, which you can weigh together with the [Setup wizard](./wizard.md).

### 2. Prepare the installation media

In "Installers", download a macOS installer and write it to a USB drive, or use existing installation media. Writing an installer erases the whole drive, so confirm the target device first. See [Installers](./images.md) for details.

### 3. Prepare a recoverable EFI

If this machine already has a working EFI, back it up to a USB drive or another partition first. QuickEFI offers "back up, then overwrite" when writing to the ESP, but an extra external backup is safer.

## Running and permissions

- Hardware detection does not require administrator rights.
- The following operations require running as administrator: enumerating/mounting the ESP, writing to disks, reading local ACPI tables.
- Without elevation the relevant buttons show a prompt instead of failing silently.

## Generate your first EFI

1. Open **Hardware info** and confirm the detected CPU, motherboard, graphics, network adapter and so on. When building an EFI for this machine, click "Refresh hardware info" first.
2. Open the **Setup wizard** and choose the CPU platform, platform type, platform codename, macOS version and SMBIOS model in order.
3. Adjust the iGPU/dGPU, audio, network adapter, WiFi/OCLP, boot arguments and UEFI drivers as needed.
4. Open **Custom SSDT** and confirm the base patches; extract or add extra SSDTs if needed.
5. If you need USB customization, open **Custom USB**, scan and tick the ports you actually use.
6. Open **Generate bootloader**, review the summary and **output to a folder first**.
7. Boot-test with a spare USB drive; once you can reach the installer or the system, consider writing to the ESP.

::: warning Verify before writing
Do not overwrite the local ESP on the first generation. Output to a folder, verify with a spare USB drive or another disk, and write only after everything checks out.
:::

## Next steps

- Understand what each step does: [Full workflow](./workflow.md)
- Confirm hardware and compatibility: [Hardware info](./hardware.md)
- Running into problems: [FAQ](./faq.md)
- Run from source: [Build from source](../reference/build.md)
