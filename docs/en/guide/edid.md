# Custom EDID

EDID injection fixes black screens, wrong resolutions and limited refresh rates on Intel iGPU HDMI/DP outputs. QuickEFI writes display EDID into the iGPU's `DeviceProperties` so it takes effect along with the EFI.

::: info Scope
EDID customization targets the three Intel iGPU connectors `AAPL00`, `AAPL01` and `AAPL02`, which correspond to WhateverGreen's `override-no-connect`. Platforms without an iGPU have this feature disabled.
:::

## Obtaining EDID

There are three ways:

1. **Read the local display**: the tool lists currently connected displays and their EDID;
2. **Import a file**: select an EDID in `.bin` format;
3. **Paste hexadecimal**: copy 128/256 bytes of EDID data from another tool.

## Assigning connectors

Each iGPU connector can be assigned a display, or matched automatically by connection type:

- **HDMI**: common on TVs and some monitors;
- **DP**: DisplayPort connectors;
- **VGA**: older displays or adapter scenarios.

Automatic assignment matches displays by the current connector's connection type. If connector numbers do not match the physical ports, adjust them manually.

## Where it is written

When generating an EFI, EDID is written to `DeviceProperties` in `config.plist`:

```text
PciRoot(0x0)/Pci(0x2,0x0)
└── AAPL00,override-no-connect = <EDID 数据>
```

Connectors stay consistent with the iGPU connectors selected when generating the EFI. Regenerating the EFI overwrites previously injected values.

## Notes

- The mapping between connector numbers and framebuffer ports differs by platform; do not rely on motherboard silkscreen labels alone.
- Injecting the EDID of the wrong display can cause black screens or wrong resolutions; change only one connector at a time.
- If you use dGPU output, iGPU EDID injection is usually unnecessary.
- After making changes, verify with a spare USB drive before writing to the ESP.

## FAQ

::: details Still a black screen after injection
Confirm the display is connected to the connector that belongs to the iGPU, and check whether the framebuffer configuration enables that port. Some platforms require both `framebuffer-conX-enable` and the connector type to be set.
:::

::: details How do I revert
Delete the corresponding `AAPL0x,override-no-connect` entry from `DeviceProperties`, or regenerate a configuration without EDID injection from history.
:::

## Next steps

- [Generate bootloader](./generate.md): merge the EDID injection into the final EFI.
- [FAQ](./faq.md): troubleshooting for displays and connectors.
