# Custom USB

macOS imposes strict limits on USB ports. The goal of USB customization is to generate a map that contains only the ports that actually work, restoring sleep, hot-plug and USB power delivery.

QuickEFI's USB customization is based on the USBToolBox `UTBMap.kext`. The port list is embedded directly in the page rather than shown in a dialog.

## Procedure

1. Open **Custom USB** and click to scan the local controllers and ports.
2. The first scan takes roughly **10–30 seconds**, during which XHCI controllers and the device currently attached to each port are listed.
3. Tick the ports you actually use and choose a type for each port:

   | Type | Typical use |
   | --- | --- |
   | USB2 | Ports that only support USB 2.0, or keyboard/mouse receivers |
   | USB3 | USB 3.x ports |
   | Type-C | Ports that support reversible plugging and alternate modes |
   | Internal | Internal devices such as Bluetooth, cameras and card readers |

4. You can listen for a newly plugged device to locate its port automatically, or add empty ports manually.
5. Confirm to generate `UTBMap.kext`; the tool enables USBToolBox + UTBMap automatically.

## Port count

macOS usually recognizes at most 15 ports per controller. A USB3 port occupies one USB2 port and one USB3 port at the same time, so the number of usable connectors is often lower than the number of physical ports. Tick only the ports you really need:

- Keep the rear and front ports you use regularly;
- Internal Bluetooth and cameras must be kept;
- You can untick ports you do not use to reduce port usage.

## Platform differences

| Platform | Local scanning | Notes |
| --- | --- | --- |
| Windows | Supported | Uses system interfaces to enumerate controllers and ports |
| macOS | No automatic scanning | Ports can be added manually |
| Linux | No automatic scanning | Ports can be added manually |

:::: tip Doing USB customization on another OS
If the target machine runs Windows, scanning directly in QuickEFI on Windows is the most accurate. If the target machine only has macOS, add ports manually, or run the scan first in Windows PE or on a Windows install on another disk.
::::

## After generation

- `UTBMap.kext` goes into `EFI/OC/Kexts` in the final EFI;
- `config.plist` enables USBToolBox and UTBMap automatically and sets the corresponding kernel blocks;
- Regenerating the EFI follows the current checkboxes and does not keep ports you unticked.

## FAQ

::: details No controllers found by the scan
Make sure you are running as administrator and check that the motherboard has XHCI controllers enabled. Some older platforms have both EHCI and XHCI, which must be handled separately.
:::

::: details Bluetooth or camera stops working
Internal devices usually sit on the USB bus, so their ports must be set to "Internal" and kept ticked. Unticking all internal ports disables Bluetooth, the camera or the card reader.
:::

::: details Sleep wakes up immediately
This usually means an internal port is treated as removable. Set internal ports such as Bluetooth and the camera to "Internal", and check whether unused ports are mapped incorrectly.
:::
