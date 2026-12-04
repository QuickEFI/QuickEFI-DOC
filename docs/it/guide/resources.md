# Aggiornamento risorse

QuickEFI include una serie di risorse OpenCore e Kext. La pagina di aggiornamento risorse serve a ottenere le nuove versioni, così che la successiva generazione dell'EFI usi un bootloader e driver aggiornati.

## Cosa viene aggiornato

- **OpenCore**: core di avvio, driver e strumenti;
- **Kext**: pacchetti di driver di uso comune;
- **OCLP e risorse di runtime**: aggiornati separatamente per modulo funzionale.

La pagina mostra la versione corrente, le versioni disponibili e la data di aggiornamento. Al termine del download la nuova versione viene usata automaticamente alla successiva generazione dell'EFI.

## Operazioni

1. apri **Aggiornamento risorse** e controlla le voci aggiornabili;
2. seleziona le risorse da aggiornare e avvia il download;
3. attendi il completamento di verifica ed estrazione;
4. torna a generazione avvio e rigenera l'EFI.

Sono supportati il download dei mirror e il ripristino della versione integrata. Se l'aggiornamento fallisce puoi tornare alle risorse integrate senza compromettere l'EFI esistente.

## Quando aggiornare

- una nuova versione di OpenCore corregge problemi di avvio o aggiunge il supporto a nuove piattaforme;
- servono nuovi Kext per adattarsi a una nuova versione di macOS;
- le risorse relative a tema o OCLP richiedono un aggiornamento sincronizzato;
- se l'EFI attuale funziona correttamente, non è necessario aggiornare subito a ogni release.

::: warning Backup prima dell'aggiornamento
L'EFI rigenerato dopo l'aggiornamento di OpenCore o dei Kext è una nuova configurazione. Prima di scrivere sull'ESP conserva un backup dell'EFI attualmente avviabile e sostituiscilo solo dopo aver verificato che la nuova versione si avvii.
:::

## Versioni e compatibilità

- esiste una relazione di compatibilità tra versione di OpenCore, versione di macOS e versione dei Kext;
- l'assistente di configurazione sceglie la versione delle risorse in base al macOS di destinazione;
- se hai sostituito manualmente i file in `EFI/OC`, l'aggiornamento delle risorse non unisce automaticamente queste modifiche.

## Passi successivi

- [Generazione avvio](./generate.md): rigenera l'EFI con le nuove risorse.
- [Cronologia](./history.md): torna a una configurazione precedente.
