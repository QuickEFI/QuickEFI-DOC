# Full workflow

QuickEFI splits EFI generation into seven steps. Except for EDID and themes, every step directly affects the final result. This page explains the input, output and dependencies of each step.

## Flow at a glance

| Step | Required | Main output |
| --- | --- | --- |
| [Hardware info](./hardware.md) | Recommended | Platform detection, compatibility hints, hardware report and ACPI tables |
| [Setup wizard](./wizard.md) | Yes | Configuration model: platform, model, kexts, boot arguments, etc. |
| [Custom SSDT](./ssdt.md) | Yes | AML files under `guide_staging/ACPI` |
| [Custom USB](./usb.md) | As needed | `UTBMap.kext` and the USBToolBox/UTBMap configuration |
| [Custom EDID](./edid.md) | Optional | `AAPL0x,override-no-connect` in `DeviceProperties` |
| [Themes](./theme.md) | Optional | `PickerVariant` and `EFI/OC/Resources` |
| [Generate bootloader](./generate.md) | Yes | A complete EFI in a folder, or an EFI written to the ESP |

## 1. Hardware info

Open the Hardware info page and refresh the local hardware first. Check that the CPU platform, motherboard chipset, graphics, network adapter, WiFi, Bluetooth, disks and displays are detected correctly.

- Compatibility hints help you judge: green usually means usable, yellow means extra patches are needed or some features are limited, red means incompatible or the hardware must be replaced.
- When building an EFI for another computer, import the target machine's hardware report and ACPI table folder.
- Once everything looks right, generate the recommended configuration in one click and jump to the setup wizard.

## 2. Setup wizard

The setup wizard decides most of the configuration:

- CPU platform, platform type (desktop/laptop/mini PC/server), platform codename;
- Target macOS version and SMBIOS model;
- iGPU, dGPU, audio layout, network adapter, WiFi/OCLP, Bluetooth;
- Boot arguments, UEFI drivers and Booter Quirks.

Simple mode organizes options around recommended values for the platform; advanced mode lets you edit every field. Base SSDTs are recalculated automatically when the platform or macOS version changes.

## 3. Custom SSDT

Three tabs handle SSDTs from different sources:

1. **Base SSDT**: patches attached automatically per platform, plus optional items grouped by platform.
2. **Extract SSDT**: export ACPI tables from the local machine, or select an existing ACPI folder.
3. **Available SSDT**: bundled tables and locally imported `.aml` / `.dsl` files.

Added files are all placed in `guide_staging/ACPI` in the application data directory, which is the single ACPI source directory when generating an EFI.

## 4. Custom USB

Scan controllers and ports in the page, tick the connectors you actually use and set their type (USB2 / USB3 / Type-C / internal). Generating `UTBMap.kext` enables USBToolBox + UTBMap at the same time.

Local port scanning is currently only available on Windows; on macOS/Linux you can add ports manually.

## 5. Custom EDID (optional)

Injects display EDID into the three Intel iGPU connectors (`AAPL00` / `AAPL01` / `AAPL02`) to fix HDMI/DP black screens, wrong resolutions and similar problems.

- Read the local display's EDID, or import `.bin` files and paste hexadecimal data;
- Assign a display to each connector, or let the tool match them by connection type;
- Values are written to `DeviceProperties` and take effect automatically when the EFI is generated.

Platforms without an iGPU have injection disabled.

## 6. Themes (optional)

Choose a downloaded theme or install one from the theme market, then apply it to write `PickerVariant`; when exporting an EFI the theme's `Resources` are layered into `EFI/OC/Resources`. You can also create themes from the GoldenGate template.

## 7. Generate bootloader

Finally review the summary and choose the output target:

- **Folder**: generate a complete EFI folder, suitable for verifying first.
- **ESP partition**: mount and write directly, overwriting only `EFI/BOOT` and `EFI/OC`.

If an EFI already exists, choose "back up, then overwrite" or "merge and overwrite directly". After writing, `EFI/OC/config.plist` is verified.

## Coupling rules

These rules explain why you should work through the flow in order:

- After the platform, platform codename or macOS version changes, base SSDTs are recalculated automatically, keeping checkboxes that still apply and adding the platform's new defaults.
- SSDTs that are generated, extracted or imported all land in `guide_staging/ACPI` and are copied together when generating the EFI.
- Ticking USB ports generates `UTBMap.kext` and writes the configuration, enabling USBToolBox + UTBMap automatically.
- EDID is written to `AAPL0x,override-no-connect` in `DeviceProperties`, matching the connectors selected for the EFI.
- Themes write `PickerVariant` into `config.plist` and layer `Resources` in on export.
- "Generate EFI" in the wizard and the Generate bootloader page share the same exit, so the two paths cannot produce different results.

## After generation

1. Boot from a spare USB drive and confirm you can reach the OpenCore menu and the installer.
2. Once installation is done, copy the EFI to the ESP of the system disk; on Windows + macOS dual-boot setups, be careful not to overwrite the Microsoft directory.
3. Keep a bootable EFI backup; back up the current EFI before upgrading OpenCore or kexts.
4. When you need to make adjustments, reload the configuration from [History](./generate.md#history) instead of starting from scratch.
