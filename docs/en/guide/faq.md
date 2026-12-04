# FAQ

The app ships with **44 Q&A entries in 9 categories** covering installation, BIOS, graphics/EDID, networking, USB, SSDT, OCLP, installers and this tool's own flow, with search and expand-all support. This page lists the most common groups; see "FAQ" in the app for the full set.

## Before installation

::: details What BIOS settings are needed?
Secure Boot off, CSM off, UEFI only, SATA = AHCI, Above 4G Decoding on, Fast Boot off. Older platforms or some AMD graphics cards may need CSM enabled; follow the hints on the Hardware info page.
:::

::: details Can my hardware run macOS?
Check the compatibility hints on the [Hardware info](./hardware.md) page first. Green usually works, yellow needs extra drivers or patches, red means incompatible. The hints are only a guide and cannot guarantee a successful boot.
:::

::: details Which macOS version should I choose?
Prefer a version for which your hardware has a proven setup. Newer systems may support old graphics cards and network adapters less well, and older platforms do not need to chase the newest release. The setup wizard filters available versions by platform and model.
:::

## Booting and OpenCore

::: details No OpenCore menu at startup
Make sure the disk containing OpenCore is first in the BIOS boot order, Secure Boot is disabled, and `EFI/BOOT/BOOTx64.efi` exists on the ESP. You can also select the disk manually from the BIOS boot menu.
:::

::: details Stuck at EB or a prohibited sign
Check the boot arguments and Booter Quirks first. The setup wizard offers fixes for common EB hangs; also confirm that the kext versions match the target macOS. Change only one variable at a time.
:::

::: details Cannot boot after changing the configuration
Load the last working configuration from [History](./history.md), or boot from the spare USB drive and restore `EFI-backup-*`. Do not keep overwriting the ESP on a machine that cannot boot.
:::

## Graphics and displays

::: details HDMI/DP black screen
This is common when Intel iGPU connectors are not mapped correctly. Inject the display EDID in [Custom EDID](./edid.md) and check the framebuffer connector configuration. dGPU output usually does not need iGPU EDID injection.
:::

::: details No hardware acceleration on the iGPU
Confirm that the platform codename, iGPU model and framebuffer scheme match; some newer systems need OCLP root patches to restore acceleration on older iGPUs. Platforms without an iGPU have these options disabled.
:::

## Networking

::: details WiFi does not work
Intel, Broadcom, Atheros and Qualcomm are supported in different ways. When patches are needed, the setup wizard adjusts OCLP, SIP, AMFI and boot arguments; the patch itself has to be applied by running OCLP in macOS. See [OCLP patches](./oclp.md) for details.
:::

::: details Bluetooth does not work
Bluetooth usually sits on an internal USB port. Confirm that the corresponding port is set to "Internal" and kept ticked in [Custom USB](./usb.md), and check that the Bluetooth kext matches the USB port map.
:::

## USB and peripherals

::: details Some USB ports do not work
Rescan and tick the ports you actually use, remembering that a USB3 port occupies both a USB2 and a USB3 port. macOS usually recognizes at most 15 ports per controller, so trim the list when there are too many.
:::

::: details Sleep wakes up immediately
Set internal ports such as Bluetooth and the camera to "Internal" and remove mappings for unused ports. You can also check sleep-related settings such as `USBWakeFixup`.
:::

## Installers and disks

::: details Writing to the USB drive fails
Make sure the USB drive is not in use by another program, the target drive has enough capacity, and the app runs as administrator. Writing DMG on Windows requires `dmg2img.exe`; RDR requires R-Drive Image. See [Installers](./images.md) for details.
:::

::: details Windows disappeared after writing to the ESP
QuickEFI only overwrites `EFI/BOOT` and `EFI/OC` and never deletes `EFI/Microsoft`. If the Windows boot entry disappears, select Windows manually from the BIOS boot menu or rebuild the entry with Windows startup repair. See [Boot entries](./boot.md) for details.
:::

## Other

::: details Does generating an EFI require administrator rights?
Output to a folder does not; writing to the ESP, enumerating/mounting partitions and reading local ACPI tables do. Without elevation the relevant buttons show a prompt.
:::

::: details Why can't a first-time success be guaranteed?
Hackintosh builds are heavily affected by the specific hardware revision, BIOS, firmware and system version. QuickEFI provides a checkable, reversible configuration starting point that still has to be verified and tuned on real hardware.
:::
