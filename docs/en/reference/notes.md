# Notes

QuickEFI operates directly on partitions, disks and EFIs. Understand the following limitations and risks before use.

## Permissions

The following operations require administrator rights:

- Enumerating/mounting ESP partitions;
- Writing to the ESP or a disk;
- Reading local ACPI tables.

Without elevation the relevant buttons show a prompt instead of failing silently. When building an EFI for another computer, exporting the hardware report and ACPI tables also requires the corresponding permissions.

## Write risks

- **Writing to a USB drive erases the whole drive**, including all partitions;
- **Writing to the ESP only overwrites `EFI/BOOT` and `EFI/OC`**, preserving directories from other vendors such as Microsoft;
- Confirm the target device before writing, and keep a bootable EFI backup and recovery media;
- For the first generation, output to a folder and verify with a spare USB drive before writing.

## Platform differences

| Feature | Windows | macOS | Linux |
| --- | --- | --- | --- |
| Hardware scanning | Full | Partial | Partial |
| Local USB port scanning | Supported | Manual | Manual |
| ESP mounting/writing | Supported | Supported | Supported (not fully verified) |
| Installer writing | Supported | Supported | Not available |
| UEFI boot entry management | `bcdedit` | Unavailable | Unavailable |

The desktop app is verified most thoroughly on Windows; building, icons and partition operations on macOS/Linux have not been fully validated on real hardware.

## External tools

- **DMG**: on Windows, `dmg2img.exe` is required in the app directory or on PATH; macOS uses the built-in `hdiutil`.
- **RDR**: requires R-Drive Image installed locally, with `r-driveimagecl.exe` as the command-line entry point; the source partition defaults to `1:1`.
- **OCLP**: patches must be applied by running OCLP in macOS; QuickEFI only prepares the related configuration and resources.
- **Network**: themes, installers and OCLP indexes are fetched over HTTPS; self-hosted feeds must be reachable and contain valid JSON.

## No guarantee of success

Hackintosh builds are heavily influenced by the hardware revision, BIOS, firmware, macOS version and driver combination. What QuickEFI generates is a checkable, reversible configuration starting point:

- Compatibility hints are not a guarantee that the system will boot;
- Automatic configuration still needs to be checked item by item;
- When problems appear, prefer rolling back with history and EFI backups;
- Keep a bootable USB drive so you do not lose your recovery option when the system will not boot.

## License and upstream

QuickEFI is forked from [JeoJay127/RapidEFI-Tool](https://github.com/JeoJay127/RapidEFI-Tool); copyright of the original project belongs to © 2024 JeoJay. This project is released under [AGPL-3.0](https://github.com/QuickEFI/QuickEFI-DOC/blob/main/LICENSE), and the original copyright and license notices must be preserved.
