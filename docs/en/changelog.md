---
title: Changelog
description: Release history of QuickEFI and its upstream project RapidEFI.
---

# Changelog

> This page keeps the historical release notes of upstream RapidEFI unchanged; for changes made in QuickEFI since the fork, see [GitHub Releases](https://github.com/QuickEFI/QuickEFI/releases).


## RapidEFI-Pro-v5.0.0 (based on OpenCore-v1.0.7) -- 2026-6-29

### New features

1. Added support for 3rd-generation and older legacy platforms, along with the ability to configure EFI automatically.

2. Added importing hardware data from a different machine: drag or select a hardware report and ACPI table folder, then generate an EFI for the target machine on another computer.

3. Added categorized display of configuration items: boot arguments, optional kexts and optional settings are grouped by purpose, with matching descriptions of each option, so they are easier to find and pick.

4. Added personalized settings for automatic EFI configuration: before output you can adjust the target macOS version, SMBIOS, audio layout ID, Above 4G Decoding, CPU type, platform type and SSDT scheme. CPU type, platform type and platform information default to the hardware detection result; if detection is off or the hardware is unusual you can adjust them manually, balancing automation with per-build control.

5. Added full automatic SSDT customization with a built-in SSDT toolchain: choose platform patches based on the ACPI tables, generate custom SSDTs and merge them into the EFI automatically.

6. Added automatic handling of incompatible PCI devices: generate device-blocking SSDTs, and generate the matching spoofing SSDT for graphics cards that need it.

7. Added Intel iGPU connector customization: configure connectors, index, Bus ID and connector type per framebuffer, with common reference schemes.

8. Added SMBIOS settings with detailed descriptions: see the macOS range supported by each model, suitable graphics options and special notes.

9. Added optional Booter Quirks: several fixes for common EB hangs, plus manual adjustment of individual Booter Quirks.

10. Added drivers and SSDTs for the Microsoft Surface series, HP ACPI patches, and recommended SSDT-APIC patches for HEDT server platforms.

11. Added the `ctrsmt=full` P-core/E-core scheduling argument for hybrid-architecture CPUs.

12. Added a standalone "Custom SSDT" tool and guide entry, with categorized explanations and procedures for platform patches, audio patches, graphics spoofing, device blocking and brightness patches.

### Improvements

1. Improved the link between macOS version and SMBIOS model: compatible models are filtered and recommended based on the target macOS, and switching SMBIOS adjusts to a supported system version.

2. Expanded the scope of automatic hardware configuration, adding automatic configuration for the CPU, brand, motherboard, iGPU, onboard network adapter, storage controller and Bluetooth devices.

3. Improved hardware compatibility analysis and display for graphics, multi-GPU setups, network adapters, WiFi, Bluetooth, disks, NVMe and storage controllers.

4. Improved AMD platform detection and configuration rules, adding compatibility handling for motherboard chipsets, NVMe, iGPU and AMD legacy platforms.

5. Improved the SSDT customization flow: ACPI tables can be read on Windows, macOS and Linux, with platform patch recommendations, batch processing and a customization guide.

6. Improved the link between wireless cards and OCLP: when Intel, Broadcom or Atheros WiFi needs patches, the related kexts, SIP, AMFI, boot arguments and kernel blocks are handled automatically; selecting Qualcomm WiFi automatically matches the corresponding Bluetooth kext.

7. Improved kext dependency linking: selecting a driver combination automatically adds the sub-drivers and companion dependencies that must be enabled together, reducing missed and duplicate selections.

8. Improved advanced Intel iGPU configuration: connector customization stays linked with EDID injection, HDMI black screen and connector fix options.

9. Improved audio and ACPI configuration: select the audio layout ID, and added an entry for HPET IRQ patches.

10. Improved the automatic EFI output flow with generation progress and logs, and the EFI folder can be opened directly when output finishes.

11. Improved history and the process-EFI flow so data from different configurations interferes less, making it easier to keep editing and export again.

12. Improved CPU power management kext linking for Intel 12th-generation and newer platforms: selecting MacPro7,1 automatically recommends the CPUFriend and CPUFriendDataProvider pair.


## RapidEFI-v4.1.0 (based on OpenCore-v1.0.6) -- 2025-10-19

- 1. Important note: for copyright reasons, NootedRed.kext and NootRX.kext have been removed (AMD Ryzen iGPU users must add them manually; this is very important!!!)
  
    - If you need help with this, see the [help notes](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)

- 2. Updated to the latest OpenCore 1.0.6 development build (the tool's base kexts are updated as well)

- 3. Added a discrete GPU section to quickly find the boot arguments and optional kexts some cards need

- 4. Added a Bluetooth section with common Bluetooth types (including Qualcomm Bluetooth), so Bluetooth kexts can be configured separately

- 5. Added [Misc fixes] -> [UEFI configuration] to fix the OpenCore boot UI not showing on some platforms

- 6. Added [Misc fixes] -> [Kernel configuration] -> disable power management, fixing boot crashes caused by power management on some platforms

- 7. Added [WiFi drivers] -> WiFi kexts required by USB WiFi

- 8. Adjusted the [Intel WiFi] driver category and added the optional itlwm.kext (mainly for macOS Tahoe 26)

- 9. Adjusted the [Broadcom WiFi] driver category to support older Broadcom wireless cards such as BCM4331 and BCM43224

- 10. Adjusted the [Qualcomm WiFi] driver to add the matching driver automatically based on the selected macOS version, supporting macOS Mojave 10.14 to macOS Sequoia 15

- 11. Added the apfs_aligned.efi driver (added automatically when Tahoe 26 is selected), mainly fixing wrong login passwords on some platforms caused by FileVault being enabled automatically after installing macOS Tahoe 26

- 12. Boot arguments section: added common arguments and adjusted the UI to show arguments and help text together

- 13. Optional kexts section: adjusted the UI to show options and kext help text together
    
- 14. iGPU section: improved display EDID handling by injecting the current EDID automatically

- 15. Special motherboard section: added B150 and B250 OEM motherboard options

- 16. Added a short guide for "macOS Tahoe 26"

- 17. Other known issues improved and fixed

## RapidEFI-v4.0.0 (based on OpenCore-v1.0.5) -- 2025-7-19

- 1. Important note: for copyright reasons, NootedRed.kext and NootRX.kext have been removed (you must add them manually)!!!
  
    - If you need help with this, see the [help notes](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)

- 2. Support for macOS Tahoe 26, OpenCore updated to the latest 1.0.5 release, kexts updated as well
  
   - USBInjectAll-v1.0, with macOS Tahoe 26 support

   - USBToolBox to 1.2.0, with macOS Tahoe 26 support

- 3. Updated to the AppleALC 1.9.5 layout-id database

- 4. Fixed wrong iGPU platform ID calculation for 10th-generation desktop chips

- 5. Enhanced the hardware detection utility (hdinfo-v0.5.exe)
     - Supports detecting most Hackintosh-compatible audio codecs and flagging incompatible NVMe SSDs (marked in red); can retrieve the ACPI path and PCI path of PCI devices, and read display EDID.
     - Detects common Hackintosh BIOS settings and suggests values (Secure Boot, CSM, Resizable BAR, Above 4G Decoding, AHCI); download it separately if you only need this.
- 6. Other improvements and fixes


<img width="899" alt="edid" src="https://github.com/user-attachments/assets/9e2cc47c-b841-4d34-b4b0-bd036e2b418c" />

<img width="941" alt="hardware-1" src="https://github.com/user-attachments/assets/e2b6f730-47c0-403e-8bbe-d98d5a15cf76" />

## RapidEFI-v3.9.0 (based on OpenCore-v1.0.4) -- 2025-3-30

- 1. Important note: for copyright reasons, NootedRed.kext and NootRX.kext have been removed (you must add them manually)!!!
  
    - If you need help with this, see the [help notes](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
- 2. Added a display EDID input UI, so EDID data can be typed or pasted into a text field
- 3. Added a "Tools and guides" - "OCLP-X patches" section with a dedicated guide for a modified OCLP build (with Intel WiFi patch support)
    - Click to open [OpenCore Legacy Patcher modified build by JeoJay](https://github.com/JeoJay127/OCLP-X/releases) and download the modified OpenCore-Patcher.pkg
    
- 4. Hardware detection database updated and improved, with better recognition of different hardware, more accurate compatibility checks, and automatic kext suggestions for wired network adapters
- 5. Enhanced the hardware detection utility (hdinfo-v0.4.exe)
     - Supports detecting most Hackintosh-compatible audio codecs and flagging incompatible NVMe SSDs (marked in red); can retrieve the ACPI path and PCI path of PCI devices, and read display EDID.
     - Detects common Hackintosh BIOS settings and suggests values (Secure Boot, CSM, Resizable BAR, Above 4G Decoding, AHCI); download it separately if you only need this.
- 6. Other improvements and fixes


<img width="899" alt="edid" src="https://github.com/user-attachments/assets/9e2cc47c-b841-4d34-b4b0-bd036e2b418c" />

<img width="941" alt="hardware-1" src="https://github.com/user-attachments/assets/e2b6f730-47c0-403e-8bbe-d98d5a15cf76" />


## RapidEFI-v3.8.0 (based on OpenCore-v1.0.4) -- 2025-3-9

- 1. Important note: for copyright reasons, NootedRed.kext and NootRX.kext have been removed (you must add them manually)!!!
  
    - If you need help with this, see the [help notes](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
- 2. Updated to the OpenCore-v1.0.4 release. Kexts updated as well, AppleALC layout database updated
- 3. Enhanced the hardware detection utility (hdinfo-v0.3.exe)
     - Supports detecting most Hackintosh-compatible audio codecs and flagging incompatible NVMe SSDs (marked in red); can retrieve the ACPI path and PCI path of PCI devices, and read display EDID.
     - Detects common Hackintosh BIOS settings and suggests values (Secure Boot, CSM, Resizable BAR, Above 4G Decode, AHCI); download it separately if you only need this.
- 4. Other improvements and fixes

<img width="757" alt="hackinfo-1" src="https://github.com/user-attachments/assets/2220a11e-c51d-414d-8f95-8ccc70d2b4a4" />

<img width="796" alt="hackinfo-2" src="https://github.com/user-attachments/assets/ff6b7e68-216b-40ec-9071-7aaaa182790d" />

## RapidEFI-v3.7.0 (based on OpenCore-v1.0.3) -- 2025-3-2

- 1. Important note: for copyright reasons, NootedRed.kext and NootRX.kext have been removed (you must add them manually)!!!
  
    - If you need help with this, see the [help notes](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)

- 2. Enhanced the hardware detection utility (hdinfo-v0.2.exe): can retrieve the ACPI path and PCI path of PCI devices, and read display EDID.
     It also detects common Hackintosh BIOS settings and suggests values (Secure Boot, CSM, Resizable BAR, Above 4G Decode, AHCI); download it separately if you only need this.
- 3. Supports detecting most Hackintosh-compatible audio codecs and flags incompatible NVMe SSDs (marked in red)
- 4. The Rapid tool bundles the hdinfo-v0.2.exe hardware detection utility
- 5. Some kexts updated and issues fixed
- 6. Other improvements and fixes

<img width="757" alt="hackinfo-1" src="https://github.com/user-attachments/assets/2220a11e-c51d-414d-8f95-8ccc70d2b4a4" />

<img width="796" alt="hackinfo-2" src="https://github.com/user-attachments/assets/ff6b7e68-216b-40ec-9071-7aaaa182790d" />


## RapidEFI-v3.6.0 (based on OpenCore-v1.0.3) -- 2025-1-27

- 1. Important note: for copyright reasons, NootedRed.kext and NootRX.kext have been removed (you must add them manually)!!!
  
    - If you need help with this, see the [help notes](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
  
- 2. Added an ACPI patch that fixes audio IRQ conflicts (no need for the whole SSDT-HPET set of patches)

- 3. AMFIPass.kext is no longer tied to the amfi=0x80 boot argument and is not added by default; see the [Optional kexts] notes for details

- 4. Fixed the amfi=0x80 and ipc_control_port_options=0 boot arguments not taking effect when their checkboxes were cleared

- 5. Fixed a wrong platform ID when spoofing a 6th-generation desktop HD530 iGPU as HD620

- 6. Enhanced hardware information: can retrieve the ACPI path and PCI path of PCI devices and read display EDID (currently a separate hardware detection utility, not yet integrated into the RapidEFI tool)

- 7. Other improvements and fixes

## RapidEFI-v3.5.0 (based on OpenCore-v1.0.3) -- 2024-12-15

- 1. Important note: for copyright reasons, NootedRed.kext and NootRX.kext have been removed (you must add them manually)!!!
  
    - If you need help with this, see the [help notes](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
  
- 2. Fixed the spoofed CPU ID being lost when re-exporting an EFI from [Process EFI]

- 3. Added support for Intel 15th-generation Arrow Lake platforms
   
  - It is strongly recommended to extract custom tables with SSDTTime (RTCAWAC, EC, USBX, PLUG, SBUS) and replace all prebuilt SSDTs in the EFI's ACPI directory generated by the tool!!!

- 4. Other improvements and fixes


## RapidEFI-v3.4.0 (based on OpenCore-v1.0.3) -- 2024-12-8

- 1. Important note: for copyright reasons, NootedRed.kext and NootRX.kext have been removed (you must add them manually)!!!
  
    - If you need help with this, see the [help notes](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
  
- 2. Updated OpenCore to the latest 1.0.3 release, kexts updated as well

- 3. Updated to the AppleALC 1.9.3 layout-id database

- 4. Other improvements and fixes

## RapidEFI-v3.3.0 (based on OpenCore-v1.0.2) -- 2024-11-18

- 1. Important note: for copyright reasons, NootedRed.kext and NootRX.kext have been removed (you must add them manually)!!!
  
    - If you need help with this, see the [help notes](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
  
- 2. Fixed the Windows build hanging or quitting slowly when exiting

- 3. Fixed missing binaries in a few kexts

 - 4. Other improvements and fixes

## RapidEFI-v3.2.0 (based on OpenCore-v1.0.2) -- 2024-11-5

- 1. Important note: for copyright reasons, NootedRed.kext and NootRX.kext have been removed (you must add them manually)!!!

- 2. Updated to the AppleALC 1.9.2 layout-id database (AppleALC 1.9.3 for AMD Ryzen, fixing audio issues)

- 3. Added Intel WiFi support for Sequoia 15 (once enabled, you only need to boot the system, apply the patch with the Intel-specific OCLP 2.1.x and reboot)

- 4. Improved the logic for adding the NootRX driver based on the author's updates: enabling it no longer adds WhateverGreen.kext by default

- 5. When MacPro7,1 is selected with a natively supported Navi-based AMD card, WhateverGreen.kext can be removed to reduce black screens

- 6. Reduced theme package size (the compressed EFI archive with themes is down to about 6 MB)

 - 7. Other improvements and fixes


## RapidEFI-v3.1.0 (based on OpenCore-v1.0.1) -- 2024-9-1

- 1. Important note: for copyright reasons, NootedRed.kext and NootRX.kext have been removed (you must add them manually)!!!

- 2. Updated to the AppleALC 1.9.1 layout-id database

- 3. Known issues fixed

   - Fixed the BrcmBluetoothInjector.kext configuration required by Broadcom wireless cards on Big Sur 11
   - Fixed the hfs configuration for Celeron and Pentium processors
   - Other improvements and fixes

## RapidEFI-v3.0.0 (based on OpenCore-v1.0.1, the current release) -- 2024-8-13

- 1. Important note: for copyright reasons, NootedRed.kext and NootRX.kext have been removed (you must add them manually)!!!

- 2. Process EFI - edit an EFI again
   
   - Edit an EFI again with simple graphical checkboxes

- 3. History - a history entry is created whenever an EFI is generated

   - Re-edit, rename for reference or export from a history entry

- 4. Brand-new UI
  
  - Dark mode support

  - In-app theme color switching

  - In-app font switching

- 5. Known issues fixed

## RapidEFI-v2.3.0 (based on OpenCore-v1.0.0) -- 2024-6-25

- 1. Important note: for copyright reasons, NootedRed.kext and NootRX.kext have been removed, along with all related features

- 2. Added support for the latest macOS Sequoia 15

- 3. Kext updates

   - Lilu.kext 1.6.8, with macOS Sequoia 15 support (no need to add the -lilubetaall argument)

   - Intel WiFi updated to the 2.3 stable release
   
   - AppleIGC updated, with macOS Sequoia 15 support

- 4. AMD vanilla patches updated with support for the latest macOS Sequoia 15

- 5. Known issues fixed


## RapidEFI-v2.2.0 (based on OpenCore-v1.0.0) -- 2024-5-17

- 1. OpenCore updated to the 1.0.0 release

- 2. Intel WiFi drivers adjusted: drivers are added according to the macOS version you select (no longer bundling several WiFi drivers by default, which reduces size)

- 3. Brand section: added Chrome (especially important for Chromebooks; enabling it is strongly recommended)

- 4. Updated to the latest AppleALC layout-id table (2024-05-10 v1.9.0)


## RapidEFI-v2.1.0 (based on OpenCore-v0.9.9) -- 2024-5-5

- 1. Outputs the EFI folder directly instead of zipping it by default (output is more than 100% faster, usually around 3 s, which is especially noticeable on older computers)

- 2. Updated to the latest AppleALC layout-id table

- 3. Added framebuffer boot arguments that 10th-generation Ice Lake iGPUs may need

- 4. Added advanced iGPU connectors

    - Provides more required or optional settings for 6th- to 10th-generation iGPUs

    - Provides iGPU HDMI anti-black-screen settings for 8th- to 10th-generation 400-series and older motherboards

    - Provides extra EDID injection settings for 10th-generation 500-series motherboards (inject your display's EDID to fix HDMI black screens)

- 5. Known issues fixed

     - Corrected CPU spoofing for 4th-generation Pentium and Celeron chips

     - Added the spoofed ID required by the 10th-generation Comet Lake U62 CPU

     - Fixed duplicate drivers of the same type in [Laptop kexts]



## RapidEFI-v2.0.0 (based on OpenCore-v0.9.9)  -- 2024-3-16

- 1. Updated to OpenCore 0.9.9

- 2. Added hardware detection for reference

- 3. Intel WiFi drivers updated to the latest 14.4 and made compatible with older systems. Because drivers for older systems are bundled too, the EFI grows considerably once Intel WiFi is added!

- 4. Broadcom WiFi drivers updated with support for the latest 14.4 (note that on any 14.x system Broadcom WiFi only works after patching with OCLP)

## RapidEFI-v1.3.0 (based on OpenCore-v0.9.8)  -- 2024-2-6

- 1. Based on OpenCore 0.9.8
