# Informazioni hardware

La pagina delle informazioni hardware risolve tre questioni: che configurazione ha questa macchina, fino a che punto può essere sfruttata con macOS e quali driver e patch scegliere.

## Lettura dell'hardware locale

Apri la pagina e clicca su **Aggiorna informazioni hardware**: QuickEFI legge:

- CPU e nome in codice della piattaforma;
- marca, modello e chipset della scheda madre;
- capacità e frequenza della memoria;
- GPU (iGPU e dGPU);
- scheda audio e layout;
- scheda di rete cablata, WiFi, Bluetooth;
- dischi e controller USB;
- monitor ed EDID.

I risultati dell'identificazione vengono usati come valori predefiniti nell'assistente di configurazione. Se la piattaforma CPU o la scheda madre vengono riconosciute in modo impreciso, puoi correggerle manualmente nell'assistente di configurazione.

## Indicazioni di compatibilità

Per ogni categoria di hardware viene mostrato lo stato di compatibilità:

| Stato | Significato |
| --- | --- |
| Compatibile | Di solito è utilizzabile direttamente, oppure esiste un driver maturo |
| Parzialmente compatibile | Servono Kext o patch aggiuntivi, oppure alcune funzioni sono limitate (ad esempio AirDrop o Sidecar) |
| Incompatibile | È necessario sostituire l'hardware, mascherare il dispositivo oppure non è utilizzabile su quella piattaforma |

::: warning Le indicazioni non sono una garanzia
La valutazione di compatibilità si basa su regole integrate e casi noti e non implica che l'avvio riuscirà sicuramente. Il risultato finale dipende dalla versione specifica dell'hardware, dal BIOS e dalla configurazione.
:::

## Esportazione e importazione del report hardware

La pagina delle informazioni hardware permette di esportare il report hardware e le tabelle ACPI della macchina locale, oltre a importare i dati di un altro computer:

1. sulla macchina di destinazione esporta il report hardware e la cartella delle tabelle ACPI;
2. sulla macchina corrente importa il report hardware e, se necessario, seleziona anche la cartella delle tabelle ACPI;
3. l'assistente di configurazione userà i dati importati come valori predefiniti;
4. nella personalizzazione degli SSDT puoi estrarre le tabelle ACPI importate o generare patch a partire da esse.

Se prepari l'EFI per un altro computer, ti consigliamo di fornire anche la cartella delle tabelle ACPI di quella macchina: altrimenti alcuni SSDT potranno usare solo le tabelle predefinite generiche.

## Genera la configurazione consigliata con un clic

Dopo aver verificato che l'identificazione dell'hardware sia corretta, puoi cliccare per generare la configurazione consigliata:

- selezione automatica di piattaforma CPU, nome in codice della piattaforma e modello SMBIOS;
- consigli su iGPU/dGPU, scheda di rete, WiFi e driver Bluetooth in base all'hardware;
- selezione automatica degli SSDT di base;
- passaggio all'assistente di configurazione per ulteriori rifiniture.

La configurazione automatica è un punto di partenza. Prima di installare conviene comunque controllare ogni voce, in particolare le opzioni relative a GPU, scheda di rete e WiFi/OCLP.

## Problemi di identificazione comuni

::: details Piattaforma CPU identificata in modo errato
Seleziona manualmente la piattaforma CPU e il nome in codice corretti nell'assistente di configurazione. Le piattaforme datate o i campioni di ingegneria (ES/QS) potrebbero non essere riconosciuti automaticamente.
:::

::: details La scheda di rete wireless non compare
Alcune schede USB o interfacce non standard non compaiono nell'elenco dell'hardware. Puoi selezionare manualmente la soluzione WiFi/Bluetooth nell'assistente di configurazione; le schede Intel richiedono di solito OCLP oppure `itlwm`.
:::

::: details Con più GPU ne viene mostrata solo una parte
Le macchine virtuali, le GPU headless o i dispositivi senza driver installati potrebbero non essere letti completamente. Puoi verificare con le informazioni di sistema o con Gestione dispositivi di Windows e poi selezionare manualmente nell'assistente di configurazione.
:::

## Passi successivi

- [Assistente di configurazione](./wizard.md): scegli piattaforma, modello e driver in base all'hardware.
- [SSDT personalizzati](./ssdt.md): gestisci le patch di piattaforma e le tabelle ACPI.
