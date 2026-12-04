# History

Every successful generation saves a configuration snapshot. History lets you review the options used at the time, reload them to keep editing, or export the same configuration again.

## What you can do

- **Review**: see the platform, model, kexts, SSDT, USB and EDID configuration used by a generation.
- **Reload**: load a historical configuration into the current session and modify it from there.
- **Export again**: regenerate the EFI from the settings of that time without changing anything.

## When to use it

- A driver or SSDT change prevents booting and you need the last working configuration;
- One machine needs several EFIs for different macOS versions;
- You build EFIs for several similar machines and want to reuse a previous configuration;
- You want to compare two configurations before writing to the ESP.

## Caveats

- History stores a configuration snapshot, not all the EFI files generated at the time; exporting again uses the current resource versions.
- If you later update OpenCore or kexts, exporting again uses the new resources rather than the old versions.
- After loading a historical configuration, platform changes still trigger recalculation of the base SSDTs.

## Next steps

- [Generate bootloader](./generate.md): output the EFI again.
- [Resource updates](./resources.md): manage OpenCore and Kext versions.
