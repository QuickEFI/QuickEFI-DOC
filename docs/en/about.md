# About QuickEFI

QuickEFI is a free, offline OpenCore boot configuration tool whose goal is to let ordinary users complete the whole flow from hardware detection to EFI generation.

It is a fork of [RapidEFI](https://github.com/JeoJay127/RapidEFI-Tool) and follows its configuration rules and the recommended OpenCore/Dortania workflow, reorganizing the features into three sections:

- **Hardware info**: CPU, motherboard, graphics, audio, network adapter, WiFi, Bluetooth, disks, USB controllers and displays;
- **Generate bootloader**: setup wizard, custom SSDT, custom USB, custom EDID, generate bootloader, themes, history;
- **Utilities**: installer management, OCLP patches, resource updates, partition mounting, boot entries, FAQ.

## Project links

- [QuickEFI main repository](https://github.com/QuickEFI/QuickEFI)
- [Latest release](https://github.com/QuickEFI/QuickEFI/releases/latest)
- [Issue tracker](https://github.com/QuickEFI/QuickEFI/issues)
- [Documentation repository](https://github.com/QuickEFI/QuickEFI-DOC)

## Upstream and license

QuickEFI's configuration rules and historical versions come from [JeoJay127/RapidEFI-Tool](https://github.com/JeoJay127/RapidEFI-Tool); copyright of the original project belongs to © 2024 JeoJay.

This project is released under the [GNU Affero General Public License v3.0 (AGPL-3.0)](https://github.com/QuickEFI/QuickEFI-DOC/blob/main/LICENSE):

- You may use, modify and redistribute it freely;
- You must keep the original copyright and license notices;
- Modified versions must provide source code under the same license.

If you only want to use the upstream version, visit [RapidEFI](https://github.com/JeoJay127/RapidEFI-Tool).

## Related projects

- [OpenCorePkg](https://github.com/acidanthera/OpenCorePkg): bootloader and configuration reference
- [Dortania OpenCore Install Guide](https://dortania.github.io/OpenCore-Install-Guide/): installation and troubleshooting guide
- [USBToolBox](https://github.com/USBToolBox/tool): USB port mapping and UTBMap
- [WhateverGreen](https://github.com/acidanthera/WhateverGreen): iGPU connectors and EDID injection
- [OpenCore-Legacy-Patcher](https://github.com/dortania/OpenCore-Legacy-Patcher): patches for older models

## Documentation site

This site is built with [VitePress](https://vitepress.dev/); the source lives in [QuickEFI-DOC](https://github.com/QuickEFI/QuickEFI-DOC) and is deployed automatically by GitHub Actions after pushing to `main`.

If you find documentation errors or want to add a case, feel free to open an Issue or Pull Request in the documentation repository.

::: warning Disclaimer
Installing a Hackintosh carries risk and may cause data loss or leave the system unable to boot. Back up your data and accept the risk yourself. QuickEFI does not guarantee that any hardware combination will boot macOS.
:::
