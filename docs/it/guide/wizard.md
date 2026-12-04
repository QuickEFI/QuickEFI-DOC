# Assistente di configurazione

L'assistente di configurazione è l'ingresso principale per la generazione dell'EFI. Organizza piattaforma, modello, driver e argomenti di avvio in un unico modello di configurazione; in seguito SSDT, USB, EDID e tema confluiscono tutti nella stessa uscita.

## Modalità semplificata e avanzata

| Modalità | A chi è adatta | Caratteristiche |
| --- | --- | --- |
| Semplificata | Primo utilizzo, hardware piuttosto comune | Organizza le opzioni in base ai valori consigliati per la piattaforma e mostra solo i campi più usati |
| Avanzata | Quando serve un controllo preciso | Permette di modificare tutti i campi, inclusi argomenti di avvio, driver UEFI, Booter Quirks e altro |

Entrambe le modalità scrivono la stessa configurazione. Cambiare modalità non fa perdere i dati già inseriti.

## Scelte di base

1. **Piattaforma CPU**: Intel o AMD; per le piattaforme Intel datate è necessario scegliere anche il nome in codice corretto.
2. **Tipo di piattaforma**: desktop, notebook, mini PC o server.
3. **Nome in codice della piattaforma**: ad esempio Ivy Bridge, Haswell, Skylake, Alder Lake e così via.
4. **Versione di macOS di destinazione**: determina l'intervallo di modelli utilizzabili e parte dei driver.
5. **Modello SMBIOS**: lo strumento filtra i modelli compatibili in base alla versione di macOS; cambiando modello può cambiare anche la versione del sistema.

::: tip Interazione tra piattaforma e SSDT
Dopo aver modificato la piattaforma CPU, il nome in codice della piattaforma o la versione di macOS, gli SSDT di base vengono ricalcolati automaticamente: le selezioni ancora valide vengono mantenute e vengono aggiunte le nuove voci predefinite della piattaforma. Le tabelle estratte e gli AML locali aggiunti manualmente non vengono rimossi.
:::

## GPU

- **iGPU**: scegli il modello di iGPU e lo schema framebuffer; su alcune piattaforme è necessario abbinare l'iniezione EDID per correggere i connettori.
- **dGPU**: scegli gli argomenti di avvio o i Kext facoltativi necessari in base alla marca e al modello della GPU.
- **Dispositivi incompatibili**: puoi generare un SSDT di mascheramento del dispositivo per evitare che i dispositivi PCI incompatibili influiscano sull'avvio.

Sulle piattaforme senza iGPU le opzioni relative all'iGPU e l'iniezione EDID sono disabilitate.

## Scheda audio e rete

- **Scheda audio**: scegli il layout ID (layout-id), per impostazione predefinita viene usato il driver AppleALC; il layout dei connettori di schede madri diverse può richiedere diversi tentativi con ID differenti.
- **Scheda di rete cablata**: scegli il driver in base al chip.
- **WiFi / Bluetooth**: Intel, Broadcom, Atheros e Qualcomm adottano modalità di supporto diverse; quando servono patch vengono collegati OCLP, SIP, AMFI, argomenti di avvio e blocchi kernel.
- **USB WiFi**: scegli il driver di terze parti corrispondente.

::: warning WiFi e OCLP
Alcune schede Intel/Broadcom richiedono l'applicazione di patch con OpenCore Legacy Patcher sui sistemi più recenti. L'assistente segnala le dipendenze, ma la patch va applicata eseguendo OCLP in macOS.
:::

## Argomenti di avvio e driver UEFI

- **Argomenti di avvio**: raggruppati per utilizzo (debug, GPU, rete, gestione energetica e altro), ciascuno con la propria descrizione.
- **Driver UEFI**: OpenRuntime, OpenCanopy, audio, file system e altri; la funzione temi richiede la configurazione OpenCanopy corrispondente.
- **Booter Quirks**: offrono soluzioni comuni per il blocco su EB; ogni voce può essere regolata anche manualmente.
- **Configurazione Kernel**: include correzioni come la disattivazione della gestione energetica.

## Controlli prima della generazione

In fondo all'assistente puoi cliccare direttamente «Genera EFI» oppure «Avanti: SSDT personalizzati» per continuare. Indipendentemente dall'ingresso usato, la generazione segue lo stesso flusso di output.

Prima di generare ti consigliamo di verificare:

- [ ] il nome in codice della piattaforma e il modello SMBIOS corrispondono alla versione di macOS di destinazione;
- [ ] lo schema iGPU/dGPU è adatto all'hardware reale;
- [ ] il layout-id della scheda audio corrisponde ai connettori della scheda madre;
- [ ] WiFi/Bluetooth richiedono le patch OCLP;
- [ ] negli argomenti di avvio sono rimaste solo le voci necessarie;
- [ ] USB ed EDID sono già stati gestiti.

## Passi successivi

- [SSDT personalizzati](./ssdt.md): conferma le patch di piattaforma e le tabelle ACPI aggiuntive.
- [Generazione avvio](./generate.md): controlla il riepilogo e genera l'EFI.
