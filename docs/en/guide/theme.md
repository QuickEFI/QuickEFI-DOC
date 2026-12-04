# Themes

Themes control the appearance of the OpenCore boot picker. QuickEFI can select downloaded themes, install themes from the theme market, and create themes from the GoldenGate template.

## Three tabs

### Select theme

- Manage downloaded themes and the built-in GoldenGate theme;
- Applying a theme writes its name to `PickerVariant` in `config.plist`;
- When exporting an EFI, the theme's `Resources` are layered into `EFI/OC/Resources`.

### Theme market

The index is fetched from the theme list URL configured under Preferences > "Feeds":

1. Browse the theme list with previews, authors, versions and tags;
2. Download a theme package and verify it against the `sha256` in the index;
3. Fall back to the mirror addresses in `mirrors` when a download fails;
4. After installation, apply the theme under "Select theme".

See [Feeds & index format](../reference/index-format.md#theme-index) for the theme index format.

### Create a theme

Starting from the GoldenGate template, replace icons, audio and font slots one by one:

- Icons live in `Resources/Image/<Vendor>/<Name>/` and can be `.icns` or `.png`;
- `Resources/Font`, `Resources/Audio` and `Resources/Label` can optionally be replaced;
- When finished, export a zip to distribute yourself or submit to the theme index.

## Theme package structure

An extracted theme zip must contain at least:

```text
Resources/
└── Image/
    └── <Vendor>/
        └── <Name>/
            ├── *.icns
            └── *.png
```

Optional directories:

```text
Resources/
├── Font/
├── Audio/
└── Label/
```

The value of `PickerVariant` is `Vendor\Name`, which must match the directory structure.

## Applying and exporting

After applying a theme:

- `PickerVariant` in `config.plist` is set to the corresponding value;
- Theme resources are copied to `EFI/OC/Resources` when exporting the EFI;
- If OpenCanopy is enabled, the boot picker uses the new theme.

::: tip Back up the original theme first
Before overwriting `EFI/OC/Resources`, keep the original directory so you can roll back if icons are missing or the boot picker misbehaves.
:::

## FAQ

::: details Theme has no effect
Make sure `PickerVariant` matches the theme directory name, and check the OpenCanopy driver and the `Misc/Boot/PickerMode` setting. Some themes also rely on the font files in `Resources/Font`.
:::

::: details Missing icons
A theme package may only provide some of the icons. OpenCore falls back to the default icons when images are missing; reinstall the complete theme package, or fill in the missing files under `Resources/Image`.
:::

::: details Download verification fails
The `sha256` in the index does not match the file, possibly because a mirror is out of sync. Retry with another `mirrors` address, or ask the index maintainer to update the checksum.
:::
