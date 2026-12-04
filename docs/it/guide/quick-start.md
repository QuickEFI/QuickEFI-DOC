# Avvio rapido

Questa pagina ti aiuta a preparare QuickEFI, verificare le impostazioni del BIOS e generare il primo EFI in dieci minuti.

## Requisiti di sistema

| Piattaforma | Supporto | Note |
| --- | --- | --- |
| Windows 10/11 x64 | Obiettivo principale, verifica più completa | Supporta la scansione dell'hardware, il montaggio dell'ESP, la masterizzazione delle immagini e la gestione delle voci di avvio UEFI |
| macOS | Disponibile | Alcune operazioni esclusive di Windows vengono nascoste o segnalate in base alla piattaforma |
| Linux | Disponibile | L'applicazione non offre la scrittura delle immagini; le operazioni sulle partizioni non sono state verificate integralmente |

Per compilare dai sorgenti serve Flutter 3.41.x (la CI usa la 3.41.9); per i dettagli vedi la [compilazione dai sorgenti](../reference/build.md).

## Download

- [Ultima release](https://github.com/QuickEFI/QuickEFI/releases/latest)
- Windows: `QuickEFI-Windows-x64.zip`
- macOS: `QuickEFI-macOS-universal.zip`
- Linux: `QuickEFI-Linux-x64.tar.gz`

Su Windows, dopo aver estratto l'archivio, avvia direttamente `quickefi.exe`. Se viene segnalata la mancanza delle librerie di runtime, copia la cartella `dll` del pacchetto (`msvcp140.dll`, `vcruntime140.dll`, `vcruntime140_1.dll`) nella stessa cartella del programma, oppure installa Microsoft Visual C++ Redistributable.

## Prima del primo avvio

### 1. Controlla il BIOS

Ti consigliamo di verificare le impostazioni seguenti; i nomi possono variare leggermente da una scheda madre all'altra:

- **Secure Boot**: disattivato
- **CSM / Compatibility Support Module**: disattivato (su alcune piattaforme datate o con determinate GPU può essere necessario attivarlo, vedi sotto)
- **Modalità di avvio**: solo UEFI (UEFI only)
- **Modalità SATA**: AHCI
- **Above 4G Decoding**: attivato
- **Fast Boot**: disattivato

Le piattaforme datate (dalla quarta generazione in giù) o alcune GPU della serie RX 400/500 possono richiedere l'attivazione del CSM, altrimenti si possono verificare artefatti grafici o mancato avvio. La pagina delle informazioni hardware mostra le indicazioni relative alla piattaforma e alla GPU attuali: puoi usarle insieme all'[assistente di configurazione](./wizard.md) per decidere.

### 2. Prepara il supporto di installazione

In «Gestione immagini» scarica l'immagine di macOS e scrivila su una chiavetta USB, oppure usa un supporto di installazione già disponibile. La scrittura dell'immagine cancella l'intero disco: verifica prima il dispositivo di destinazione. Per i dettagli vedi la [gestione immagini](./images.md).

### 3. Prepara un EFI recuperabile

Se questa macchina dispone già di un EFI funzionante, eseguine prima il backup su una chiavetta USB o su un'altra partizione. Quando scrive sull'ESP, QuickEFI può scegliere «backup e sovrascrittura», ma un ulteriore backup esterno è più sicuro.

## Esecuzione e privilegi

- L'identificazione dell'hardware non richiede i privilegi di amministratore.
- Le operazioni seguenti richiedono l'esecuzione come amministratore: enumerazione/montaggio dell'ESP, scrittura su disco, lettura delle tabelle ACPI della macchina.
- Se i privilegi non sono elevati, i pulsanti interessati mostrano un avviso e non falliscono in modo silenzioso.

## Genera il primo EFI

1. Apri **Informazioni hardware** e verifica i risultati relativi a CPU, scheda madre, GPU e scheda di rete. Se stai preparando l'EFI per la macchina locale, clicca prima su «Aggiorna informazioni hardware».
2. Entra nell'**Assistente di configurazione** e seleziona in ordine piattaforma CPU, tipo di piattaforma, nome in codice della piattaforma, versione di macOS e modello SMBIOS.
3. Regola secondo necessità iGPU/dGPU, scheda audio, scheda di rete, WiFi/OCLP, argomenti di avvio e driver UEFI.
4. Entra in **SSDT personalizzati** e conferma le patch di base; se serve, estrai o aggiungi SSDT aggiuntivi.
5. Se ti serve la personalizzazione USB, entra in **USB personalizzati**, esegui la scansione e seleziona le porte realmente usate.
6. Entra in **Generazione avvio**, controlla il riepilogo e **genera prima l'output in una cartella**.
7. Esegui un test di avvio con una chiavetta USB di riserva; solo dopo aver verificato che sia possibile raggiungere l'installer o il sistema, valuta la scrittura sull'ESP.

::: warning Prima verifica, poi scrivi
Alla prima generazione non sovrascrivere direttamente l'ESP della macchina. Dopo aver generato l'output in una cartella, verificalo con una chiavetta USB di riserva o un altro disco e scrivi solo quando tutto è confermato.
:::

## Passi successivi

- Scopri a cosa serve ogni passaggio: [flusso di lavoro completo](./workflow.md)
- Verifica hardware e compatibilità: [informazioni hardware](./hardware.md)
- In caso di problemi: [domande frequenti](./faq.md)
- Esegui dai sorgenti: [compilazione dai sorgenti](../reference/build.md)
