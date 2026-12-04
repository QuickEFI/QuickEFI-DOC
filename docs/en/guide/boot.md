# Boot entries

Boot entries maintains the EFI on a mounted ESP and adjusts the UEFI boot order.

## Inspecting the EFI

After mounting the ESP, the page lists the `EFI` directory structure:

- `EFI/BOOT/BOOTx64.efi`: the default boot entry;
- `EFI/OC/`: OpenCore configuration, drivers, ACPI and resources;
- `EFI/Microsoft/`: the Windows boot directory (if present).

You can open the directory from the page, or back up the whole `EFI` directory directly.

## Backing up and deleting EFI/OC

- **Back up**: copy the current `EFI/OC` to a chosen location, or create a timestamped backup;
- **Delete**: remove `EFI/OC`, used to clean up a broken configuration.

::: danger Back up before deleting
Once `EFI/OC` is deleted, OpenCore cannot boot. Make sure you have a recoverable backup or a bootable USB drive.
:::

## UEFI boot entries

On Windows, UEFI boot entries are listed through `bcdedit`, and OpenCore can be set as the first entry:

1. Open **Boot entries**;
2. Review the current boot entry list;
3. Select the entry that contains OpenCore and set it as the first entry;
4. Reboot to verify.

You can also inspect the raw entries directly with Windows `bcdedit /enum firmware`. Boot entry names differ between motherboards and usually contain `OpenCore`, `EFI` or the disk model.

## Dual-boot notes

- Only `EFI/BOOT` and `EFI/OC` are overwritten; never delete `EFI/Microsoft`;
- If the Windows boot entry disappears, run startup repair in Windows or recreate the UEFI boot entry;
- If OpenCore does not boot after changing the boot order, you can temporarily select Windows from the BIOS boot menu.

## Related pages

- [Mount partitions](./mount.md): mount the ESP first.
- [Generate bootloader](./generate.md): write the EFI again.
- [FAQ](./faq.md): troubleshooting for boot entries and booting.
