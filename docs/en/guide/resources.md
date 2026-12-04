# Resource updates

QuickEFI ships with a set of OpenCore and Kext resources. The Resource updates page fetches newer versions so the next generated EFI uses the updated bootloader and drivers.

## What gets updated

- **OpenCore**: bootloader core, drivers and tools;
- **Kext**: common driver packages;
- **OCLP and runtime resources**: updated separately per feature module.

The page shows the current version, available versions and update time. Once a download finishes, the new version is used automatically the next time an EFI is generated.

## Procedure

1. Open **Resource updates** and review the updatable items;
2. Select the resources to update and start the download;
3. Wait for verification and extraction to finish;
4. Return to Generate bootloader and generate the EFI again.

You can also download mirrors and restore the built-in versions. If an update fails you can roll back to the built-in resources without affecting existing EFIs.

## When to update

- A newer OpenCore release fixes boot problems or adds platform support;
- Newer kexts are needed for a new macOS release;
- Theme or OCLP related resources need to be synced;
- When the current EFI works fine, there is no need to update immediately on every release.

::: warning Back up before updating
An EFI regenerated after upgrading OpenCore or kexts is a new configuration. Keep a backup of the currently bootable EFI before writing to the ESP, and replace it only after confirming the new version boots.
:::

## Versions and compatibility

- OpenCore versions, macOS versions and kext versions have compatibility relationships;
- The setup wizard selects resource versions according to the target macOS;
- If you replaced files in `EFI/OC` manually, resource updates do not merge those changes automatically.

## Next steps

- [Generate bootloader](./generate.md): regenerate the EFI with the new resources.
- [History](./history.md): roll back to a previous configuration.
