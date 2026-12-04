---
layout: home

hero:
  name: QuickEFI
  text: A simple Hackintosh boot builder
  tagline: Create Hackintosh boot files in minutes, with settings tailored to your hardware.
  image:
    src: /logo.svg
    alt: QuickEFI
features:
  - icon:
      src: /icons/cpu.svg
    title: Hardware detection
    details: Reads the CPU, motherboard, graphics, audio, network adapter, Bluetooth, disks and displays, gives macOS compatibility hints, and can also import hardware reports from other machines.
    link: /en/guide/hardware
    linkText: View hardware info
  - icon:
      src: /icons/sliders.svg
    title: Setup wizard
    details: Recommends SMBIOS models and kexts by platform, platform codename and macOS version; simple mode is enough for most builds, advanced mode lets you edit every field.
    link: /en/guide/wizard
    linkText: Open the setup wizard
  - icon:
      src: /icons/file-code.svg
    title: Custom SSDT
    details: Base patches are recalculated automatically per platform; extract local ACPI tables, import bundled tables and local AML, and merge everything into the final EFI.
    link: /en/guide/ssdt
    linkText: Learn about SSDT
  - icon:
      src: /icons/usb.svg
    title: USB and EDID
    details: Tick USB ports directly in the page to generate UTBMap.kext; inject display EDID per connector to fix HDMI/DP black screens.
    link: /en/guide/usb
    linkText: Customize USB
  - icon:
      src: /icons/display.svg
    title: Themes
    details: Install sha256-verified themes from the theme market, or build your own OpenCore boot picker from the GoldenGate template.
    link: /en/guide/theme
    linkText: Manage themes
  - icon:
      src: /icons/package.svg
    title: Utilities
    details: Installer download and writing, OCLP patch feeds, OpenCore/Kext resource updates, ESP mounting, EFI backups and UEFI boot entry management.
    link: /en/guide/images
    linkText: Browse utilities
---

## Three steps to a bootable EFI

<div class="home-steps">
  <a class="home-step" href="./guide/quick-start">
    <strong>1. Prepare</strong>
    <span>Confirm BIOS settings and the target macOS version, then download the installer for your platform.</span>
  </a>
  <a class="home-step" href="./guide/workflow">
    <strong>2. Configure</strong>
    <span>Detect hardware, then pick platform, SMBIOS model, kexts, SSDT, USB and EDID in the wizard.</span>
  </a>
  <a class="home-step" href="./guide/generate">
    <strong>3. Generate</strong>
    <span>Output to a folder first for verification, then back up and write to the ESP partition.</span>
  </a>
</div>

## How QuickEFI works

- **Offline first**: hardware detection, config generation and SSDT/EDID processing all run locally; no hardware information is uploaded.
- **Checkable process**: every step shows the configuration, kexts and patches that will be written, with a full summary before generation.
- **Reversible results**: before writing to the ESP you can back up to `EFI-backup-<timestamp>`, and history keeps a configuration snapshot of every generation.
- **Tracks upstream**: follows RapidEFI's configuration rules and the recommended OpenCore/Dortania workflow, and keeps OpenCore and Kext resources up to date.
- **Open source and free**: released under AGPL-3.0, with no ads and no paid features.

::: warning Back up first
QuickEFI cannot guarantee that every build boots macOS on the first try. The generated result is only a checkable starting point: keep a recoverable EFI and installation media, and back up important data before writing to disk.
:::
