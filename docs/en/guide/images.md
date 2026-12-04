# Installers

Installer management handles downloading and writing macOS installation media, split into two pages: "Download installers" and "Write installers".

## Downloading installers

The installer page lists macOS major versions from Lion to Tahoe. Click a major version to expand its minor versions; the one marked "latest" is selected by default. Each minor version offers three kinds of source:

| Source | Content | Notes |
| --- | --- | --- |
| Online recovery (REC) | `com.apple.recovery.boot` | Downloads via macrecovery from Apple; the rest is fetched online during installation |
| Offline installer (PKG / DMG) | Apple's official installer | Downloaded as-is, without any format conversion |
| Restore image (RDR) | RAR volumes | Download all volumes and extract the `.rdr` |

The index is fetched from `https://efires.opkg.cn/data/releases.json` by default; on failure it falls back to GitHub raw, the local cache and the built-in index in that order. Preferences > "Feeds" accepts a self-hosted index; leave it empty to use the defaults. See [Feeds & index format](../reference/index-format.md#installer-index) for the index format.

::: tip Dependencies
Online recovery requires Python on the local machine (it runs the `macrecovery.py` shipped with OpenCore); extracting restore images requires 7-Zip, WinRAR or `unar`.
:::

## Writing installers

The three kinds of media reach a USB drive in different ways:

- **Online recovery**: when the download finishes the app switches to "Write installers" automatically; under "REC recovery" choose the USB drive's ESP or any FAT32 partition (no formatting). Write the EFI to the same USB drive from the "Generate bootloader" page.
- **Offline PKG**: when the download finishes, choose the USB drive and the generated OpenCore EFI under "Offline installer (write the PKG as-is)" and click "Create dual-partition installer". The app rebuilds a two-partition GPT layout (2 GB FAT32 + the rest ExFAT), writes the EFI and Recovery, and copies the PKG as-is to the ExFAT partition. Windows does not convert PKG to DMG. Sonoma and later automatically switch to Monterey Recovery for booting.
- **Restore image**: after downloading and extracting the `.rdr`, switch to "Write installers", select the USB drive and confirm the source partition (commonly `1:1`); R-Drive then restores the whole disk.
- **Local file**: drag and drop `.dmg / .iso / .img / .cdr / .rdr` files to write them.

You must type a confirmation phrase before writing. Safety limits:

- The system disk is excluded and cannot be the write target;
- Writing or rebuilding partitions erases the entire drive, including all partitions;
- Do not unplug the USB drive while an operation is running.

::: danger Writing erases the entire USB drive
Make sure the target device holds no important data. Picking the wrong disk can also wipe an external or backup drive.
:::

## Platform differences

| Operation | Windows | macOS | Linux |
| --- | --- | --- | --- |
| Write online recovery to a partition | Supported | Supported | Not available in the app |
| Offline PKG dual-partition drive | Supported (`diskpart`) | Not available; see the resource site scripts | Not available; see the resource site scripts |
| Write DMG | Requires `dmg2img.exe` (app directory or PATH) | Uses the system `hdiutil` | Not available in the app |
| Write ISO / CDR | Supported | Supported | Not available in the app |
| RDR restore | Requires R-Drive Image (`r-driveimagecl.exe`) | Not available in the app | Not available in the app |

The RDR source partition defaults to `1:1` and can be adjusted to match the image.

## What to do when downloads fail

- Check the network and whether `efires.opkg.cn` or your custom index address is reachable;
- Click "Refresh index" on the installer page to retry; offline the app uses the built-in index;
- When online recovery fails, confirm Python is available and try another minor version (Apple's recovery service for 10.7-10.12 may no longer work);
- When a restore image fails to extract, confirm that 7-Zip / WinRAR is installed and that all volumes downloaded completely;
- If you need a GitHub accelerator, configure an accelerator prefix in the preferences (it only affects supported download sources).
