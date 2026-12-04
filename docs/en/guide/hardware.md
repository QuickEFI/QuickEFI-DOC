# Hardware info

The Hardware info page answers three questions: what is in this machine, roughly how far it can go under macOS, and which kexts and patches to pick next.

## Reading local hardware

Open the page and click **Refresh hardware info**; QuickEFI reads:

- CPU and platform codename;
- Motherboard brand, model and chipset;
- Memory size and speed;
- Graphics (iGPU and dGPU);
- Audio codec and layout;
- Wired network adapter, WiFi and Bluetooth;
- Disks and USB controllers;
- Displays and EDID.

The results become the defaults in the setup wizard. If the CPU platform or motherboard is detected incorrectly, you can adjust it manually in the setup wizard.

## Compatibility hints

Each hardware category shows a compatibility status:

| Status | Meaning |
| --- | --- |
| Compatible | Usually works out of the box, or has a mature driver |
| Partially compatible | Needs extra kexts or patches, or has limited features (for example AirDrop or Sidecar) |
| Not compatible | Requires different hardware, device blocking, or cannot be used on this platform |

::: warning Hints are not guarantees
Compatibility judgments are based on built-in rules and known cases and do not mean the machine will definitely boot. The final result depends on the specific hardware revision, BIOS and configuration.
:::

## Exporting and importing hardware reports

The Hardware info page can export the local hardware report and ACPI tables, and can also import data from another computer:

1. On the target machine, export the hardware report and ACPI table folder;
2. On the current machine, import the hardware report and, if needed, select the ACPI table folder as well;
3. The setup wizard uses the imported data as its defaults;
4. When customizing SSDTs, you can extract tables or generate patches from the imported ACPI data.

When building an EFI for another computer, it is best to provide that machine's ACPI table folder as well; otherwise some SSDTs can only use generic bundled tables.

## Generate the recommended configuration in one click

Once the hardware detection looks right, click to generate the recommended configuration:

- Automatically select the CPU platform, platform codename and SMBIOS model;
- Recommend iGPU/dGPU, network adapter, WiFi and Bluetooth kexts based on the hardware;
- Tick the base SSDTs automatically;
- Jump to the setup wizard so you can keep fine-tuning.

Automatic configuration is a starting point. Before installing, still check every item, especially graphics, network adapter and WiFi/OCLP related options.

## Common detection problems

::: details Wrong CPU platform detected
Select the correct CPU platform and platform codename manually in the setup wizard. Older platforms and engineering samples (ES/QS) may not be detected automatically.
:::

::: details Wireless card not listed
Some USB network adapters or unusual interfaces do not appear in the hardware list. Select the WiFi/Bluetooth option manually in the setup wizard; Intel cards usually need OCLP or `itlwm`.
:::

::: details Only some of the graphics cards are listed
Virtual machines, headless graphics cards or devices without drivers may not be read completely. Cross-check with System Information or Windows Device Manager, then select them manually in the setup wizard.
:::

## Next steps

- [Setup wizard](./wizard.md): choose the platform, model and kexts based on the hardware.
- [Custom SSDT](./ssdt.md): handle platform patches and ACPI tables.
