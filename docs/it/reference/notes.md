# Note

QuickEFI opera direttamente su partizioni, dischi ed EFI. Prima dell'uso è importante conoscere i limiti e i rischi seguenti.

## Permessi

Le operazioni seguenti richiedono i privilegi di amministratore:

- enumerazione/montaggio delle partizioni ESP;
- scrittura sull'ESP o su disco;
- lettura delle tabelle ACPI della macchina.

Se i privilegi non sono elevati i pulsanti interessati mostrano un avviso e non falliscono in modo silenzioso. Anche quando prepari l'EFI per un altro computer, l'esportazione del report hardware e delle tabelle ACPI richiede i permessi corrispondenti.

## Rischi di scrittura

- **La scrittura su una chiavetta USB cancella l'intero disco**, comprese tutte le partizioni;
- **la scrittura sull'ESP sovrascrive solo `EFI/BOOT` ed `EFI/OC`**, conservando le cartelle di altri produttori come Microsoft;
- prima di scrivere verifica il dispositivo di destinazione e conserva un backup avviabile dell'EFI e un supporto di ripristino;
- alla prima generazione è consigliabile produrre l'output in una cartella e scrivere solo dopo aver verificato con una chiavetta USB di riserva.

## Differenze tra piattaforme

| Funzionalità | Windows | macOS | Linux |
| --- | --- | --- | --- |
| Scansione hardware | Completa | Parziale | Parziale |
| Scansione delle porte USB locali | Supportata | Aggiunta manuale | Aggiunta manuale |
| Montaggio/scrittura ESP | Supportata | Supportata | Supportata (non verificata integralmente) |
| Scrittura immagini | Supportata | Supportata | Non disponibile |
| Gestione voci di avvio UEFI | `bcdedit` | Non disponibile | Non disponibile |

L'applicazione desktop è verificata in modo più completo su Windows; su macOS/Linux la compilazione, le icone e le operazioni sulle partizioni non sono ancora state verificate integralmente su hardware reale.

## Strumenti esterni

- **DMG**: su Windows serve `dmg2img.exe`, nella cartella del programma o nel PATH; su macOS si usa `hdiutil` di sistema.
- **RDR**: richiede R-Drive Image installato sulla macchina, con punto di ingresso da riga di comando `r-driveimagecl.exe`; il parametro della partizione di origine è `1:1` per impostazione predefinita.
- **OCLP**: la patch va applicata eseguendo OCLP in macOS; QuickEFI prepara solo la configurazione e le risorse correlate.
- **Rete**: temi, immagini e indice OCLP vengono recuperati via HTTPS; le sorgenti auto-ospitate devono essere raggiungibili e avere un JSON in formato corretto.

## Nessuna garanzia di successo

L'Hackintosh è fortemente influenzato dalla versione dell'hardware, dal BIOS, dal firmware, dalla versione di macOS e dalla combinazione di driver. Quello che QuickEFI genera è un punto di partenza verificabile e reversibile:

- le indicazioni di compatibilità non equivalgono a una garanzia di avvio;
- la configurazione automatica va comunque controllata voce per voce;
- in caso di problemi usa prima la cronologia e i backup dell'EFI per tornare indietro;
- tieni sempre a disposizione una chiavetta USB avviabile, per non perdere i mezzi di ripristino quando il sistema non parte.

## Licenza e upstream

QuickEFI è un fork di [JeoJay127/RapidEFI-Tool](https://github.com/JeoJay127/RapidEFI-Tool); il copyright del progetto originale è di © 2024 JeoJay. Questo progetto è distribuito con licenza [AGPL-3.0](https://github.com/QuickEFI/QuickEFI-DOC/blob/main/LICENSE) e le dichiarazioni originali di copyright e di licenza devono essere conservate.
