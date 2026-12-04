# Gestione temi

La gestione temi controlla l'aspetto dell'interfaccia di avvio OpenCore. QuickEFI permette di scegliere temi già scaricati, installarli dal marketplace dei temi e creare un tema partendo dal modello GoldenGate.

## Le tre schede

### Seleziona tema

- gestisci i temi scaricati e il tema integrato GoldenGate;
- dopo l'applicazione il nome del tema viene scritto in `PickerVariant` dentro `config.plist`;
- in fase di esportazione dell'EFI le `Resources` del tema vengono sovrapposte a `EFI/OC/Resources`.

### Marketplace dei temi

L'indice viene ottenuto dall'URL dell'elenco dei temi in Preferenze → «Sorgenti risorse»:

1. sfoglia l'elenco dei temi e consulta anteprima, autore, versione e tag;
2. scarica il pacchetto del tema e verificalo con il valore `sha256` presente nell'indice;
3. se il download fallisce, usa come fallback gli indirizzi mirror indicati in `mirrors`;
4. dopo l'installazione puoi applicare il tema da «Seleziona tema».

Il formato dell'indice dei temi è descritto in [sorgenti delle risorse e formato dell'indice](../reference/index-format.md#indice-dei-temi).

### Crea un tema

Partendo dal modello GoldenGate, sostituisci uno per uno icone, audio e slot dei font:

- le icone si trovano in `Resources/Image/<Vendor>/<Name>/` e supportano `.icns` e `.png`;
- puoi sostituire facoltativamente `Resources/Font`, `Resources/Audio` e `Resources/Label`;
- al termine esporta uno zip, che puoi distribuire autonomamente o inviare all'indice dei temi.

## Struttura del pacchetto del tema

Dopo l'estrazione, lo zip del tema deve contenere almeno:

```text
Resources/
└── Image/
    └── <Vendor>/
        └── <Name>/
            ├── *.icns
            └── *.png
```

Cartelle facoltative:

```text
Resources/
├── Font/
├── Audio/
└── Label/
```

Il valore di `PickerVariant` è `Vendor\Name` e deve essere coerente con la struttura delle cartelle.

## Applicazione ed esportazione

Dopo aver applicato un tema:

- `PickerVariant` in `config.plist` viene impostato al valore corrispondente;
- in fase di esportazione dell'EFI le risorse del tema vengono copiate in `EFI/OC/Resources`;
- se OpenCanopy è abilitato, l'interfaccia di avvio usa il nuovo tema.

::: tip Esegui prima un backup del tema originale
Prima di sovrascrivere `EFI/OC/Resources` ti consigliamo di conservare la cartella originale, così da poter tornare indietro se mancano delle icone o l'interfaccia di avvio si comporta in modo anomalo.
:::

## Domande frequenti

::: details Il tema non ha effetto
Verifica che `PickerVariant` corrisponda al nome della cartella del tema e controlla il driver OpenCanopy e la configurazione `Misc/Boot/PickerMode`. Alcuni temi dipendono anche dai file di font in `Resources/Font`.
:::

::: details Mancano delle icone
Il pacchetto del tema potrebbe fornire solo una parte delle icone. Quando un'icona manca, OpenCore usa quella predefinita; reinstalla il pacchetto completo oppure aggiungi i file mancanti in `Resources/Image`.
:::

::: details Verifica del download non riuscita
Il valore `sha256` nell'indice non corrisponde al file, probabilmente perché il mirror non è sincronizzato. Prova con un altro indirizzo in `mirrors` oppure contatta il manutentore dell'indice per aggiornare il valore di verifica.
:::
