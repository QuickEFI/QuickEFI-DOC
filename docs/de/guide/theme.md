# Designs

Die Designverwaltung steuert das Erscheinungsbild der OpenCore-Bootoberfläche. QuickEFI unterstützt heruntergeladene Designs, die Installation aus dem Design-Markt sowie das Erstellen eigener Designs mit GoldenGate als Vorlage.

## Drei Tabs

### Design auswählen

- heruntergeladene Designs und das integrierte GoldenGate verwalten;
- nach dem Anwenden wird der Designname in `PickerVariant` in `config.plist` geschrieben;
- beim Export der EFI werden die `Resources` des Designs über `EFI/OC/Resources` gelegt.

### Design-Markt

Der Index wird über die Designlisten-URL unter Einstellungen → „Ressourcenquellen“ geladen:

1. Designliste durchsuchen und Vorschau, Autor, Version und Schlagwörter ansehen;
2. Designpaket herunterladen und anhand des `sha256` aus dem Index prüfen;
3. bei fehlgeschlagenem Download auf die Adressen unter `mirrors` ausweichen;
4. nach der Installation unter „Design auswählen“ anwenden.

Das Format des Design-Index finden Sie unter [Quellen & Indexformat](../reference/index-format.md#theme-index).

### Design erstellen

Mit GoldenGate als Vorlage Symbole, Audio- und Schriftplätze einzeln ersetzen:

- Symbole liegen unter `Resources/Image/<Vendor>/<Name>/` und unterstützen `.icns` und `.png`;
- optional lassen sich `Resources/Font`, `Resources/Audio` und `Resources/Label` ersetzen;
- abschließend ein ZIP exportieren, das selbst verteilt oder in den Design-Index eingereicht werden kann.

## Aufbau eines Designpakets

Das entpackte Design-ZIP muss mindestens enthalten:

```text
Resources/
└── Image/
    └── <Vendor>/
        └── <Name>/
            ├── *.icns
            └── *.png
```

Optionale Verzeichnisse:

```text
Resources/
├── Font/
├── Audio/
└── Label/
```

Der Wert von `PickerVariant` ist `Vendor\Name` und muss der Verzeichnisstruktur entsprechen.

## Anwenden und exportieren

Nach dem Anwenden eines Designs:

- wird `PickerVariant` in `config.plist` auf den entsprechenden Wert gesetzt;
- werden beim Export der EFI die Designressourcen nach `EFI/OC/Resources` kopiert;
- verwendet die Bootoberfläche das neue Design, sofern OpenCanopy aktiviert ist.

::: tip Ursprüngliches Design zuerst sichern
Bewahren Sie das ursprüngliche Verzeichnis auf, bevor Sie `EFI/OC/Resources` überschreiben; bei fehlenden Symbolen oder einer fehlerhaften Bootoberfläche können Sie so direkt zurückgehen.
:::

## Häufige Fragen

::: details Design wird nicht wirksam
Prüfen Sie, ob `PickerVariant` mit dem Verzeichnisnamen des Designs übereinstimmt, und kontrollieren Sie den OpenCanopy-Treiber sowie `Misc/Boot/PickerMode`. Einige Designs benötigen zusätzlich Schriftdateien unter `Resources/Font`.
:::

::: details Symbole fehlen
Das Designpaket enthält möglicherweise nur einen Teil der Symbole. Fehlen Bilder, greift OpenCore auf die Standardsymbole zurück; installieren Sie das vollständige Paket neu oder ergänzen Sie die Dateien unter `Resources/Image`.
:::

::: details Download-Prüfung fehlgeschlagen
Der `sha256` im Index stimmt nicht mit der Datei überein, möglicherweise ist ein Mirror nicht synchron. Versuchen Sie eine andere Adresse aus `mirrors` oder wenden Sie sich an den Maintainer des Index, damit der Prüfwert aktualisiert wird.
:::
