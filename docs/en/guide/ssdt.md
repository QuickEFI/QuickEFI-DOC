# Custom SSDT

SSDTs fill in platform differences that OpenCore cannot handle automatically, such as CPU power management, USB power properties, device blocking and graphics spoofing. QuickEFI groups SSDTs into three sources that all feed into the final EFI.

## Three tabs

### Base SSDT

Patches attached automatically per platform, plus optional items grouped by platform:

- Common platform patches (such as `SSDT-PLUG`, `SSDT-EC-USBX`, `SSDT-AWAC`);
- Optional items grouped by CPU platform, chipset or device type;
- Each item comes with a description of its purpose and the platforms it applies to.

After switching platforms, the list is recalculated for the new platform and checkboxes that still apply are kept.

### Extract SSDT

Used to work with ACPI tables from the local or target machine:

1. Export ACPI tables from the local machine, or select an existing ACPI folder;
2. The tool lists `SSDT*.aml` / `.dat` files;
3. You can decompile them to inspect the contents before adding them to the EFI;
4. ACPI tables can be read on Windows, macOS and Linux.

::: warning Do not load OEM tables directly
Loading original OEM tables directly easily conflicts with OpenCore or other patches. Usually you should only load tables that were rewritten or trimmed to fix a specific problem.
:::

### Available SSDT

Bundled tables and locally imported `.aml` / `.dsl` files:

- Bundled tables are grouped by purpose and can be added directly;
- Local files can be imported;
- Decompiled output can be used for inspection or further editing.

## Where files go

All generated, extracted and imported files are placed in `guide_staging/ACPI` in the application data directory. When generating an EFI, this directory is the only ACPI source, so:

- Items unchecked on the SSDT page do not enter the EFI;
- Files you place in `guide_staging/ACPI` manually are copied during generation;
- Regenerating does not carry files from an old platform into the new configuration (the current checkboxes are authoritative).

## Generation process

When generating an EFI, the built-in ACPI engine compiles the selected SSDTs to `.aml`, copies them to `EFI/OC/ACPI` and adds the corresponding entries to `ACPI/Add` in `config.plist`.

If compilation fails, the generation flow reports an error. Common causes include:

- DSL syntax errors or references to objects that do not exist;
- Name or scope conflicts with other SSDTs;
- A platform mismatch (for example, using an Intel-only patch on an AMD platform).

## Recommendations

- **Start small**: load only the tables related to the current problem, then add items one by one once the system boots.
- **Change one category at a time**: adding several unknown patches at once makes troubleshooting much harder.
- **Keep the originals**: archive imported AML/DSL files and extracted ACPI tables so you can roll back.
- **Use the hardware info**: platform and device detection affect the recommendations, so finish [Hardware info](./hardware.md) before customizing SSDTs.

## Next steps

- [Custom USB](./usb.md): handle port mapping.
- [Generate bootloader](./generate.md): merge the SSDTs into the final EFI.
