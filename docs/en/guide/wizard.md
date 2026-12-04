# Setup wizard

The setup wizard is the main entry point for generating an EFI. It turns platform, SMBIOS model, kexts and boot arguments into one configuration model, and the later SSDT, USB, EDID and theme steps all feed into the same exit.

## Simple mode and advanced mode

| Mode | Best for | Characteristics |
| --- | --- | --- |
| Simple | First-time users, common hardware | Options organized around recommended values for the platform, showing only common fields |
| Advanced | Users who need fine control | Every field is editable, including boot arguments, UEFI drivers and Booter Quirks |

Both modes write the same configuration. Switching modes does not lose what you have already entered.

## Basic choices

1. **CPU platform**: Intel or AMD; older Intel platforms also require the correct platform codename.
2. **Platform type**: desktop, laptop, mini PC or server.
3. **Platform codename**: for example Ivy Bridge, Haswell, Skylake, Alder Lake.
4. **Target macOS version**: determines the range of available models and some kexts.
5. **SMBIOS model**: the tool filters compatible models by macOS version, and switching the model may also adjust the system version.

::: tip Platform and SSDT linkage
After you change the CPU platform, platform codename or macOS version, base SSDTs are recalculated automatically: checkboxes that still apply are kept and the platform's new defaults are added. Extracted tables and local AML you added manually are not removed.
:::

## Graphics

- **iGPU**: choose the iGPU model and framebuffer scheme; some platforms also need EDID injection to fix connectors.
- **dGPU**: choose the required boot arguments or optional kexts by graphics brand and model.
- **Incompatible devices**: generate a device-blocking SSDT so incompatible PCI devices do not affect booting.

Platforms without an iGPU have iGPU related options and EDID injection disabled.

## Audio and networking

- **Audio**: choose the layout ID (layout-id), which uses AppleALC by default; the connector layout of different motherboards may require trying several IDs.
- **Wired network adapter**: choose the driver by chip.
- **WiFi / Bluetooth**: Intel, Broadcom, Atheros and Qualcomm are supported in different ways; when patches are needed, OCLP, SIP, AMFI, boot arguments and kernel blocks are adjusted together.
- **USB WiFi**: choose the matching third-party driver.

::: warning WiFi and OCLP
Some Intel/Broadcom cards need patching with OpenCore Legacy Patcher on newer systems. The wizard flags the related dependencies, but the patch itself has to be applied by running OCLP in macOS.
:::

## Boot arguments and UEFI drivers

- **Boot arguments**: grouped by purpose (debugging, graphics, networking, power management and so on), each with a description.
- **UEFI drivers**: OpenRuntime, OpenCanopy, audio, file systems and more; themes require the matching OpenCanopy configuration.
- **Booter Quirks**: provide fixes for common EB hangs and can also be adjusted item by item.
- **Kernel configuration**: includes fixes such as disabling power management.

## Pre-generation checklist

At the bottom of the wizard you can click "Generate EFI" directly or continue with "Next: Custom SSDT". Either way, generation goes through the same output flow.

Before generating, confirm:

- [ ] The platform codename and SMBIOS model match the target macOS;
- [ ] The iGPU/dGPU option matches the actual hardware;
- [ ] The audio layout-id matches the motherboard connectors;
- [ ] WiFi/Bluetooth patches via OCLP are or are not needed;
- [ ] Only the boot arguments you need are kept;
- [ ] USB and EDID have been handled.

## Next steps

- [Custom SSDT](./ssdt.md): confirm platform patches and extra ACPI tables.
- [Generate bootloader](./generate.md): review the summary and output the EFI.
