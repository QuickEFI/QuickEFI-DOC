# Flusso di lavoro completo

QuickEFI suddivide la generazione dell'EFI in sette passaggi. A parte EDID e tema, tutti gli altri influiscono direttamente sul risultato finale. Questa pagina descrive input, output e dipendenze di ciascun passaggio.

## Panoramica del flusso

| Passaggio | Necessario | Output principale |
| --- | --- | --- |
| [Informazioni hardware](./hardware.md) | Consigliato | Identificazione della piattaforma, indicazioni di compatibilità, report hardware e tabelle ACPI |
| [Assistente di configurazione](./wizard.md) | Sì | Modello di configurazione con piattaforma, modello, driver, argomenti di avvio e altro |
| [SSDT personalizzati](./ssdt.md) | Sì | File AML in `guide_staging/ACPI` |
| [USB personalizzati](./usb.md) | Secondo necessità | `UTBMap.kext` e configurazione USBToolBox/UTBMap |
| [EDID personalizzato](./edid.md) | Facoltativo | `AAPL0x,override-no-connect` in `DeviceProperties` |
| [Gestione temi](./theme.md) | Facoltativo | `PickerVariant` e `EFI/OC/Resources` |
| [Generazione avvio](./generate.md) | Sì | EFI completo in una cartella oppure EFI scritto sull'ESP |

## 1. Informazioni hardware

Apri la pagina delle informazioni hardware e aggiorna prima l'hardware della macchina. Verifica che piattaforma CPU, chipset della scheda madre, GPU, scheda di rete, WiFi, Bluetooth, dischi e monitor siano stati identificati correttamente.

- Le indicazioni di compatibilità sono un supporto alla valutazione: il verde di solito indica che il componente è utilizzabile, il giallo che servono patch aggiuntive o che alcune funzioni sono limitate, il rosso che il componente è incompatibile o va sostituito.
- Se prepari l'EFI per un altro computer, importa il report hardware della macchina di destinazione e la cartella delle tabelle ACPI.
- Una volta confermato tutto, puoi generare con un clic la configurazione consigliata e passare all'assistente di configurazione.

## 2. Assistente di configurazione

L'assistente di configurazione determina la maggior parte dei parametri:

- piattaforma CPU, tipo di piattaforma (desktop/notebook/mini PC/server), nome in codice della piattaforma;
- versione di macOS di destinazione e modello SMBIOS;
- iGPU, dGPU, layout della scheda audio, scheda di rete, WiFi/OCLP, Bluetooth;
- argomenti di avvio, driver UEFI e Booter Quirks.

La modalità semplificata organizza le opzioni in base ai valori consigliati per la piattaforma; quella avanzata permette di modificare tutti i campi. Quando cambiano piattaforma o versione di macOS, gli SSDT di base vengono ricalcolati automaticamente.

## 3. SSDT personalizzati

Tre schede gestiscono SSDT di provenienza diversa:

1. **SSDT di base**: patch aggiunte automaticamente dalla piattaforma e opzioni raggruppate per piattaforma.
2. **Estrazione SSDT**: esporta le tabelle ACPI dalla macchina locale oppure seleziona una cartella ACPI esistente.
3. **SSDT disponibili**: tabelle predefinite integrate e file `.aml` / `.dsl` importati localmente.

I file aggiunti vengono raccolti nella cartella `guide_staging/ACPI` della directory dati dell'applicazione, che in fase di generazione dell'EFI è l'unica directory sorgente ACPI.

## 4. USB personalizzati

Esegui la scansione dei controller e delle porte nella pagina, seleziona le interfacce realmente usate e impostane il tipo (USB2 / USB3 / Type-C / interno). Dopo aver generato `UTBMap.kext`, vengono abilitati contemporaneamente USBToolBox + UTBMap.

Attualmente la scansione delle porte della macchina locale è disponibile solo su Windows; su macOS/Linux puoi aggiungere le porte manualmente.

## 5. EDID personalizzato (facoltativo)

Inietta l'EDID del monitor sui tre connettori dell'iGPU Intel (`AAPL00` / `AAPL01` / `AAPL02`) per correggere schermi neri su HDMI/DP, risoluzioni anomale e altri problemi.

- leggi l'EDID del monitor locale, oppure importa un file `.bin` o incolla il valore esadecimale;
- assegna un monitor a ciascun connettore, oppure lascia l'assegnazione automatica in base al tipo di connessione;
- i valori vengono scritti in `DeviceProperties` e diventano effettivi automaticamente durante la generazione dell'EFI.

Sulle piattaforme senza iGPU l'iniezione è disabilitata.

## 6. Gestione temi (facoltativo)

Scegli un tema già scaricato o installane uno dal marketplace dei temi; dopo l'applicazione il valore viene scritto in `PickerVariant`. In fase di esportazione dell'EFI le `Resources` del tema vengono sovrapposte a `EFI/OC/Resources`. Puoi anche creare un tema partendo dal modello GoldenGate.

## 7. Generazione avvio

Nell'ultimo passaggio controlla il riepilogo e scegli la destinazione dell'output:

- **Cartella**: genera una cartella EFI completa, adatta a una prima verifica.
- **Partizione ESP**: monta la partizione e scrivi direttamente, sovrascrivendo solo `EFI/BOOT` ed `EFI/OC`.

Se esiste già un EFI, scegli «backup e sovrascrittura» oppure «fusione e sovrascrittura diretta». Al termine della scrittura viene verificato `EFI/OC/config.plist`.

## Regole di accoppiamento

Queste regole spiegano perché è consigliabile seguire il flusso in ordine:

- dopo un cambio di piattaforma, nome in codice o versione di macOS gli SSDT di base vengono ricalcolati, mantenendo le selezioni ancora valide e aggiungendo le nuove voci predefinite della piattaforma;
- i file generati, estratti o importati per gli SSDT finiscono tutti in `guide_staging/ACPI` e vengono copiati insieme durante la generazione dell'EFI;
- dopo la selezione delle porte USB viene generato `UTBMap.kext` e scritto nella configurazione, abilitando automaticamente USBToolBox + UTBMap;
- l'EDID viene scritto in `AAPL0x,override-no-connect` dentro `DeviceProperties`, in coerenza con i connettori selezionati durante la configurazione dell'EFI;
- il tema scrive `PickerVariant` in `config.plist` e sovrappone `Resources` in fase di esportazione;
- il pulsante «Genera EFI» dell'assistente e la pagina di generazione avvio condividono la stessa uscita, per evitare che due flussi producano risultati diversi.

## Dopo la generazione

1. Avvia con una chiavetta USB di riserva e verifica di riuscire a entrare nel menu di OpenCore e nell'installer.
2. Al termine dell'installazione copia l'EFI sull'ESP del disco di sistema; in caso di doppio avvio Windows e macOS, fai attenzione a non sovrascrivere la cartella Microsoft.
3. Conserva un backup avviabile dell'EFI; prima di aggiornare OpenCore o i Kext esegui un backup dell'EFI corrente.
4. Se devi apportare modifiche, puoi ricaricare la configurazione dalla [cronologia](./generate.md#cronologia) invece di partire da zero.
