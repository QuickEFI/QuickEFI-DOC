# OCLP patches

OpenCore Legacy Patcher (OCLP) restores functionality on older models or unsupported newer hardware under a more recent macOS. QuickEFI prepares the related OCLP resources and configuration, but the patch itself has to be applied by running OCLP in macOS.

## What the page does

- Lists OCLP branches and the matching KDK versions;
- Configures a custom OCLP index;
- Configures a GitHub accelerator prefix;
- Shows release notes and download entries.

## When OCLP is needed

- An older Intel iGPU loses hardware acceleration on a newer system;
- Some Broadcom/Intel wireless cards need root patches to work again;
- An older model needs to bypass the model check or get graphics drivers back;
- The OCLP KDK approach is used to handle Metal-related capabilities.

Selecting a WiFi option that needs OCLP in the setup wizard adjusts the related kexts, SIP, AMFI, boot arguments and kernel blocks. These settings only prepare for patching; they do not replace OCLP itself.

## Recommended flow

1. Finish the platform and WiFi/graphics configuration in QuickEFI and generate the EFI;
2. Install macOS and confirm the system boots;
3. Download and run the matching OCLP version in macOS;
4. Apply the root patches following OCLP's instructions;
5. After rebooting, verify graphics acceleration, WiFi, Bluetooth and other features.

::: warning Boot first, patch later
Do not apply OCLP patches without a bootable EFI. Patches modify the system volume, and you need a way to roll back or reinstall if something goes wrong.
:::

## Custom index

Under Preferences > "Feeds" you can configure an OCLP index URL in JSON format (`schema = 1`):

```json
{
  "schema": 1,
  "tools": [
    {
      "name": "OpenCore-Legacy-Patcher",
      "version": "2.4.1",
      "download": "https://example.com/oclp.zip",
      "notes": "自建镜像"
    }
  ]
}
```

Arrays named `oclp` / `items` and fields named `url` / `downloadUrl` are also accepted. Entries are shown together with the GitHub release list.

## Related links

- [OpenCore-Legacy-Patcher](https://github.com/dortania/OpenCore-Legacy-Patcher)
- [OCLP documentation](https://dortania.github.io/OpenCore-Legacy-Patcher/)
