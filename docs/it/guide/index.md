# Panoramica della guida

QuickEFI è uno strumento di configurazione dell'avvio OpenCore pensato per gli utenti comuni: parte dall'identificazione dell'hardware, scegli piattaforma e driver tramite l'assistente, personalizza SSDT, USB ed EDID e infine genera l'EFI in una cartella oppure la scrive direttamente sulla partizione ESP.

È un fork di [RapidEFI](https://github.com/JeoJay127/RapidEFI-Tool): ne riprende le regole di configurazione e il flusso consigliato da OpenCore/Dortania, riorganizzando in tre sezioni le pagine che in origine erano sullo stesso livello.

## Le tre sezioni

| Sezione | Pagine incluse | Quale problema risolve |
| --- | --- | --- |
| **Informazioni hardware** | Informazioni hardware | Che configurazione ha questa macchina? È possibile installare macOS? Quali driver servono? |
| **Generazione avvio** | Assistente di configurazione, SSDT personalizzati, USB personalizzati, EDID personalizzato, generazione avvio, gestione temi, cronologia | L'intero flusso di generazione, dalla scelta della piattaforma all'EFI finale |
| **Strumenti** | Gestione immagini, patch OCLP, aggiornamento risorse, montaggio partizioni, gestione avvio, domande frequenti | Supporto di installazione, aggiornamento delle risorse e manutenzione dell'EFI |

Le pagine della sezione «Generazione avvio» condividono la stessa configurazione: le scelte fatte in qualsiasi passaggio confluiscono nell'EFI generato alla fine. Dopo aver cambiato piattaforma, gli SSDT di base vengono ricalcolati per la nuova piattaforma e le selezioni ancora valide vengono mantenute.

## Flusso di lavoro completo

1. **Informazioni hardware**: aggiorna l'hardware della macchina locale; per preparare l'EFI di un altro computer, importa il report hardware e la cartella delle tabelle ACPI.
2. **Assistente di configurazione**: conferma piattaforma CPU, nome in codice della piattaforma, versione di macOS e modello, quindi regola secondo necessità GPU, scheda audio, rete e argomenti di avvio.
3. **SSDT personalizzati**: conferma le patch di base; se serve, estrai le tabelle ACPI della macchina oppure aggiungi tabelle predefinite e AML locali.
4. **USB personalizzati**: esegui la scansione delle porte, seleziona le interfacce realmente usate e impostane il tipo, quindi genera `UTBMap.kext`.
5. **EDID personalizzato** (facoltativo): assegna l'EDID del monitor ai connettori dell'iGPU per correggere gli schermi neri su HDMI/DP.
6. **Gestione temi** (facoltativo): scegli o crea un tema di avvio OpenCore.
7. **Generazione avvio**: controlla il riepilogo, genera l'output in una cartella o scrivilo sull'ESP; la prima volta è consigliabile generare in una cartella e verificare con una chiavetta USB di riserva.

Per i dettagli, vedi il [flusso di lavoro completo](./workflow.md).

## Scegli il tuo percorso

::: tip Primo utilizzo di QuickEFI
Inizia dalla [guida rapida](./quick-start.md): verifica prima BIOS e supporto di installazione, poi configura voce per voce seguendo il [flusso di lavoro completo](./workflow.md). Alla prima generazione è consigliabile produrre solo l'output in una cartella, senza scrivere direttamente sull'ESP.
:::

::: tip Preparare l'EFI per un altro computer
Nella pagina «Informazioni hardware» importa il report hardware della macchina di destinazione e la cartella delle tabelle ACPI, poi passa all'assistente di configurazione. In questo modo SSDT e driver saranno più aderenti all'hardware di destinazione. Vedi [Informazioni hardware](./hardware.md).
:::

::: tip Solo manutenzione di un EFI esistente
Puoi usare direttamente [Montaggio partizioni](./mount.md), [Gestione avvio](./boot.md), [Aggiornamento risorse](./resources.md) e [Gestione temi](./theme.md), senza ripetere l'intero assistente.
:::

## Limiti delle funzionalità

- QuickEFI non garantisce che qualsiasi hardware avvii macOS al primo tentativo. Il risultato generato è solo un punto di partenza verificabile: verificalo su una macchina reale.
- L'enumerazione e il montaggio dell'ESP, la scrittura su disco e la lettura delle tabelle ACPI della macchina richiedono i privilegi di amministratore.
- L'applicazione desktop è verificata in modo più completo su Windows; su macOS/Linux la compilazione, le icone e le operazioni sulle partizioni non sono ancora state verificate integralmente su hardware reale.
- Per i limiti dettagliati vedi le [note](../reference/notes.md).
