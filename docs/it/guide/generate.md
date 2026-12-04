# Generazione avvio

La generazione avvio è l'uscita dell'intero flusso. Raccoglie i risultati di assistente di configurazione, SSDT, USB, EDID e tema e produce un EFI pronto all'uso.

## Controlli prima della generazione

Prima di cliccare su genera, ti consigliamo di verificare ogni voce:

- [ ] piattaforma, nome in codice della piattaforma e modello SMBIOS corrispondono alla versione di macOS di destinazione;
- [ ] lo schema iGPU/dGPU e gli argomenti di avvio sono adatti all'hardware;
- [ ] il layout-id della scheda audio corrisponde ai connettori della scheda madre;
- [ ] le dipendenze OCLP per WiFi/Bluetooth sono state comprese;
- [ ] gli SSDT di base sono selezionati in modo completo e gli SSDT aggiuntivi non presentano conflitti;
- [ ] la mappatura delle porte USB corrisponde alle interfacce reali;
- [ ] se serve correggere HDMI/DP, l'EDID è stato iniettato;
- [ ] tema e `PickerVariant` sono quelli attesi.

La pagina mostra il riepilogo della configurazione corrente. Durante la generazione vengono visualizzati avanzamento e log; in caso di errore viene indicato il passaggio specifico.

## Generazione in una cartella

È il metodo consigliato per il primo utilizzo:

1. scegli la cartella di output;
2. clicca su genera e attendi il completamento;
3. apri la cartella di output e verifica che `EFI/BOOT`, `EFI/OC`, `EFI/OC/Kexts`, `EFI/OC/ACPI` e `config.plist` siano tutti presenti;
4. copia l'EFI sull'ESP di una chiavetta USB di riserva e verifica l'avvio.

Generare in una cartella non richiede i privilegi di amministratore e non modifica i dischi della macchina.

## Scrittura sulla partizione ESP

La scrittura sull'ESP richiede i privilegi di amministratore. Il flusso tipico è:

1. scegli la partizione ESP di destinazione (puoi verificarla prima con il [montaggio partizioni](./mount.md));
2. scegli «backup e sovrascrittura» oppure «fusione e sovrascrittura diretta»;
3. conferma la scrittura;
4. al termine della generazione viene verificato `EFI/OC/config.plist`.

Differenze tra le due modalità di sovrascrittura:

| Modalità | Comportamento |
| --- | --- |
| Backup e sovrascrittura | Crea `EFI-backup-<timestamp>` sulla stessa partizione, poi sovrascrive `EFI/BOOT` ed `EFI/OC` |
| Fusione e sovrascrittura diretta | Sovrascrive direttamente `EFI/BOOT` ed `EFI/OC` senza creare un backup |

In entrambi i casi vengono sovrascritti solo `EFI/BOOT` ed `EFI/OC`, senza eliminare le cartelle di altri produttori come Microsoft. È anche il motivo per cui questo metodo può essere usato in sicurezza su macchine con doppio avvio.

::: warning La scrittura comporta rischi
Scrivere sulla partizione sbagliata può impedire l'avvio del sistema esistente. Prima di scrivere verifica disco e partizione di destinazione, conserva un backup esterno e assicurati di disporre di un mezzo di ripristino funzionante.
:::

## Verifica e gestione degli errori

Al termine della generazione viene verificato `EFI/OC/config.plist`. Cause di errore comuni:

::: details Privilegi insufficienti
Riavvia QuickEFI come amministratore. L'enumerazione e il montaggio dell'ESP, la lettura delle tabelle ACPI e la scrittura su disco richiedono l'elevazione dei privilegi.
:::

::: details Spazio insufficiente sull'ESP
Di solito l'ESP dispone di soli 100–300 MB. Elimina le vecchie cartelle `EFI-backup-*` oppure i Kext e le risorse dei temi non necessari, poi riprova.
:::

::: details Verifica di config.plist non riuscita
Di solito una voce di Kext, ACPI o driver punta a un file inesistente. Torna al passaggio corrispondente, controlla le selezioni e rigenera; puoi anche consultare il log per individuare il file mancante.
:::

::: details Il sistema non si avvia dopo la scrittura
Avvia prima con una chiavetta USB di riserva per verificare che l'EFI funzioni; poi controlla l'ordine di avvio del BIOS e Secure Boot. Conserva `EFI-backup-*` per poter eseguire il rollback.
:::

## Cronologia

Ogni generazione riuscita dell'EFI salva un'istantanea della configurazione; nella [cronologia](./history.md) puoi consultarla, ricaricarla o esportarla di nuovo.

## Passi successivi

- Manutenzione dell'ESP dopo la scrittura: [gestione avvio](./boot.md)
- Aggiornamento delle risorse dopo l'installazione: [aggiornamento risorse](./resources.md)
- In caso di problemi di avvio: [domande frequenti](./faq.md)
