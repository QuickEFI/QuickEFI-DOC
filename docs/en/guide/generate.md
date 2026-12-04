# Generate bootloader

Generate bootloader is the exit of the whole flow. It combines the results of the setup wizard, SSDT, USB, EDID and themes into an EFI that is ready to use.

## Pre-generation checklist

Before clicking generate, confirm each item:

- [ ] Platform, platform codename and SMBIOS model match the target macOS;
- [ ] The iGPU/dGPU option and boot arguments fit the hardware;
- [ ] The audio layout-id matches the motherboard connectors;
- [ ] You understand the OCLP dependencies of WiFi/Bluetooth;
- [ ] Base SSDTs are fully ticked and extra SSDTs do not conflict;
- [ ] The USB port map matches the actual connectors;
- [ ] EDID has been injected if HDMI/DP needs fixing;
- [ ] The theme and `PickerVariant` are as expected.

The page shows a summary of the current configuration. Generation displays progress and logs, and failures point to the specific step.

## Output to a folder

This is the recommended approach for a first run:

1. Choose the output folder;
2. Click generate and wait for it to finish;
3. Open the output folder and confirm that `EFI/BOOT`, `EFI/OC`, `EFI/OC/Kexts`, `EFI/OC/ACPI` and `config.plist` all exist;
4. Copy the EFI to the ESP of a spare USB drive and boot-test it.

Output to a folder requires no administrator rights and does not touch local disks.

## Writing to the ESP partition

Writing to the ESP requires administrator rights. The usual flow is:

1. Select the target ESP partition (you can confirm it first with [Mount partitions](./mount.md));
2. Choose "back up, then overwrite" or "merge and overwrite directly";
3. Confirm the write;
4. After generation, verify `EFI/OC/config.plist`.

The difference between the two overwrite methods:

| Method | Behavior |
| --- | --- |
| Back up, then overwrite | Creates `EFI-backup-<timestamp>` on the same partition, then overwrites `EFI/BOOT` and `EFI/OC` |
| Merge and overwrite directly | Overwrites `EFI/BOOT` and `EFI/OC` without creating a backup |

Either way, only `EFI/BOOT` and `EFI/OC` are overwritten; directories from other vendors such as Microsoft are never deleted. This is also why the tool is safe to use on dual-boot machines.

::: warning Writing carries risk
Writing to the wrong partition can leave the existing system unable to boot. Confirm the target disk and partition before writing, keep an external backup, and make sure the machine has a working recovery option.
:::

## Verification and failure handling

After generation, `EFI/OC/config.plist` is verified. Common failure causes:

::: details Insufficient permissions
Run QuickEFI again as administrator. Enumerating/mounting the ESP, reading ACPI tables and writing to disks all require elevation.
:::

::: details Not enough ESP space
The ESP is usually only 100–300 MB. Remove old `EFI-backup-*` directories, or delete unneeded kext and theme resources and retry.
:::

::: details config.plist verification fails
This usually means a kext, ACPI or driver entry points to a file that does not exist. Go back to the relevant step, check the ticked items and regenerate; the log can also help locate the missing file.
:::

::: details Cannot boot after writing
Boot from the spare USB drive first to confirm the EFI itself works, then check the BIOS boot order and Secure Boot. Keep the `EFI-backup-*` directory so you can roll back.
:::

## History

Every successful generation saves a configuration snapshot; you can review, reload or export it again from [History](./history.md).

## Next steps

- Maintain the ESP after writing: [Boot entries](./boot.md)
- Update resources after installation: [Resource updates](./resources.md)
- Running into boot problems: [FAQ](./faq.md)
