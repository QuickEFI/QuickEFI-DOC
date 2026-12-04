# Mount partitions

The Mount partitions page lists the local ESP/EFI partitions and mounts them to temporary drive letters so you can inspect or replace an EFI.

## What you can do

- List the ESP/EFI partitions on local disks;
- Mount them to temporary drive letters;
- Open the mounted directory directly;
- Unmount when done to release the drive letter.

## Steps

1. Run QuickEFI as administrator;
2. Open **Mount partitions**;
3. Find the ESP partition that belongs to the target disk and click mount;
4. Once mounted, open the directory and check the `EFI` folder;
5. Click unmount when you are done.

::: warning Administrator rights required
Enumerating and mounting the ESP requires administrator rights. Without elevation the list may be empty or the buttons unavailable.
:::

## What you can do after mounting

- Inspect the existing `EFI/BOOT` and `EFI/OC`;
- Back up the whole `EFI` directory manually;
- Write to the ESP with [Generate bootloader](./generate.md);
- Back up or delete `EFI/OC` with [Boot entries](./boot.md).

## FAQ

::: details The ESP partition is not listed
Make sure the app is elevated and check whether the disk uses a GPT/GUID partition table. Some USB drives or disks behind RAID controllers may not be enumerable.
:::

::: details Mounting fails
This may be a drive letter conflict or the partition being used by another program. Unmount existing mounts, close Explorer windows and retry.
:::

::: details The directory remains after unmounting
Unmounting only removes the drive letter; windows that are already open may still show cached contents. Close them.
:::
