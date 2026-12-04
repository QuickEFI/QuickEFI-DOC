# SSDT personalizzati

Gli SSDT servono a colmare le differenze di piattaforma che OpenCore non è in grado di gestire automaticamente, ad esempio la gestione energetica della CPU, le proprietà di alimentazione USB, il mascheramento dei dispositivi e lo spoofing della GPU. QuickEFI suddivide gli SSDT in tre origini, che confluiscono tutte nell'EFI finale.

## Le tre schede

### SSDT di base

Patch aggiunte automaticamente dalla piattaforma, più le opzioni raggruppate per piattaforma:

- patch comuni della piattaforma (come `SSDT-PLUG`, `SSDT-EC-USBX`, `SSDT-AWAC` e altre);
- opzioni raggruppate per piattaforma CPU, chipset o tipo di dispositivo;
- ogni voce è accompagnata da una descrizione dell'uso e dalle piattaforme a cui è destinata.

Dopo aver cambiato piattaforma, l'elenco viene ricalcolato per la nuova piattaforma mantenendo le selezioni ancora valide.

### Estrazione SSDT

Serve a gestire le tabelle ACPI della macchina locale o di quella di destinazione:

1. esporta le tabelle ACPI dalla macchina locale oppure seleziona una cartella ACPI esistente;
2. lo strumento elenca i file `SSDT*.aml` / `.dat`;
3. puoi decompilare per esaminare il contenuto e aggiungerlo all'EFI solo dopo averlo verificato;
4. la lettura delle tabelle ACPI è supportata su Windows, macOS e Linux.

::: warning Non caricare direttamente le tabelle originali
Caricare direttamente le tabelle OEM originali può facilmente entrare in conflitto con OpenCore o con altre patch. In genere si caricano solo tabelle riscritte o ridotte per correggere problemi specifici.
:::

### SSDT disponibili

Tabelle predefinite integrate e file `.aml` / `.dsl` importati localmente:

- le tabelle integrate sono classificate per utilizzo e possono essere aggiunte direttamente;
- è supportata l'importazione di file locali;
- il risultato della decompilazione può essere usato per controllare o modificare ulteriormente.

## Dove vengono salvati i file

Tutti i file generati, estratti e importati vengono raccolti nella cartella `guide_staging/ACPI` della directory dati dell'applicazione. In fase di generazione dell'EFI questa cartella è l'unica directory sorgente ACPI, quindi:

- le voci deselezionate nella pagina SSDT non entrano nell'EFI;
- i file inseriti manualmente in `guide_staging/ACPI` possono essere copiati durante la generazione;
- una nuova generazione non porta nella nuova configurazione i file della piattaforma precedente (fa fede la selezione corrente).

## Processo di generazione

Durante la generazione dell'EFI viene richiamato il motore ACPI integrato, che compila gli SSDT selezionati in `.aml`, li copia in `EFI/OC/ACPI` e aggiunge le voci corrispondenti in `ACPI/Add` di `config.plist`.

Se la compilazione fallisce, il flusso di generazione mostra un messaggio di errore. Le cause più comuni sono:

- errori di sintassi DSL o riferimenti a oggetti inesistenti;
- conflitti di denominazione o di ambito con altri SSDT;
- piattaforma non corrispondente (ad esempio una patch specifica per Intel usata su una piattaforma AMD).

## Consigli per la selezione

- **Prima poche, poi molte**: carica solo le tabelle correlate al problema attuale e aggiungi le altre una per volta dopo che il sistema si avvia.
- **Una modifica alla volta**: aggiungere contemporaneamente più patch sconosciute rende difficile la diagnosi.
- **Conserva i file originali**: per gli AML/DSL importati e le tabelle ACPI estratte è consigliabile conservare una copia, per poter tornare indietro.
- **Usa le informazioni hardware**: i risultati dell'identificazione di piattaforma e dispositivi influenzano le voci consigliate; completa prima le [informazioni hardware](./hardware.md) e poi personalizza gli SSDT.

## Passi successivi

- [USB personalizzati](./usb.md): gestisci la mappatura delle porte.
- [Generazione avvio](./generate.md): fai confluire gli SSDT nell'EFI finale.
