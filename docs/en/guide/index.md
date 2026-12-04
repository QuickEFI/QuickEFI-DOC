# Guide overview

QuickEFI is an OpenCore boot configuration tool aimed at ordinary users: start with hardware detection, pick the platform and kexts in the wizard, customize SSDT, USB and EDID, and finally output the EFI to a folder or write it straight to the ESP partition.

It is a fork of [RapidEFI](https://github.com/JeoJay127/RapidEFI-Tool) and follows its configuration rules and the recommended OpenCore/Dortania workflow, reorganizing the original side-by-side feature pages into three sections.

## Three sections

| Section | Pages | What it solves |
| --- | --- | --- |
| **Hardware info** | Hardware info | What is in this machine? Can it run macOS? Which kexts are needed? |
| **Generate bootloader** | Setup wizard, Custom SSDT, Custom USB, Custom EDID, Generate bootloader, Themes, History | The full flow from platform selection to the final EFI |
| **Utilities** | Installers, OCLP patches, Resource updates, Mount partitions, Boot entries, FAQ | Installation media, resource updates and EFI maintenance |

The pages under "Generate bootloader" share a single configuration: whatever you choose in any step flows into the EFI generated at the end. After you change the platform, base SSDTs are recalculated for the new platform while checkboxes that are still valid are kept.

## Full workflow

1. **Hardware info**: refresh the local hardware; when building for another computer, import its hardware report and ACPI table folder.
2. **Setup wizard**: confirm the CPU platform, platform codename, macOS version and SMBIOS model, then adjust graphics, audio, networking and boot arguments as needed.
3. **Custom SSDT**: confirm the base patches; extract local ACPI tables when needed, or add bundled tables and local AML.
4. **Custom USB**: scan the ports, tick the connectors you actually use and set their types, then generate `UTBMap.kext`.
5. **Custom EDID** (optional): assign display EDIDs to iGPU connectors to fix HDMI/DP black screens.
6. **Themes** (optional): choose or create an OpenCore boot picker theme.
7. **Generate bootloader**: review the summary and output to a folder or write to the ESP; for the first build, output to a folder and verify with a spare USB drive.

See [Full workflow](./workflow.md) for details.

## Choose your path

::: tip Using QuickEFI for the first time
Start with [Quick start](./quick-start.md): confirm your BIOS and installation media first, then configure item by item following the [Full workflow](./workflow.md). For the first generation, output to a folder only; do not write to the ESP directly.
:::

::: tip Building an EFI for another computer
Import the target machine's hardware report and ACPI table folder on the "Hardware info" page, then open the setup wizard. This makes SSDTs and kexts fit the target hardware better. See [Hardware info](./hardware.md) for details.
:::

::: tip Just maintaining an existing EFI
You can go straight to [Mount partitions](./mount.md), [Boot entries](./boot.md), [Resource updates](./resources.md) and [Themes](./theme.md) without running the full wizard again.
:::

## Scope and limits

- QuickEFI cannot guarantee that every build boots macOS on the first try. The generated result is only a checkable starting point; verify it on real hardware.
- Enumerating/mounting the ESP, writing to disks and reading local ACPI tables require administrator rights.
- The desktop app is verified most thoroughly on Windows; building, icons and partition operations on macOS/Linux have not been fully validated on real hardware.
- See [Notes](../reference/notes.md) for detailed limitations.
