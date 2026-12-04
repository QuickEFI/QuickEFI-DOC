---
title: Registro delle modifiche
description: Cronologia delle versioni di QuickEFI e del progetto upstream RapidEFI.
---

# Registro delle modifiche

> Questa pagina conserva il testo originale della cronologia del progetto upstream RapidEFI; le modifiche apportate da QuickEFI dopo il fork sono documentate nelle [GitHub Releases](https://github.com/QuickEFI/QuickEFI/releases).


## RapidEFI-Pro-v5.0.0 (basato su OpenCore-v1.0.7) -- 2026-6-29

### Nuove funzionalità

1. Aggiunto il supporto alle piattaforme datate fino alla terza generazione e la generazione automatica dell'EFI

2. Aggiunta l'importazione dei dati hardware di un'altra macchina: trascinando o selezionando un report hardware e una cartella di tabelle ACPI è possibile importare su un altro computer i dati della macchina di destinazione e generare automaticamente l'EFI.

3. Aggiunta la visualizzazione delle voci di configurazione per categoria: argomenti di avvio, Kext facoltativi e impostazioni facoltative sono classificati per utilizzo, con le relative descrizioni di parametri e funzioni, per facilitare la ricerca e la selezione.

4. Aggiunte impostazioni di personalizzazione per la generazione automatica dell'EFI: prima dell'output è possibile regolare la versione di macOS di destinazione, lo SMBIOS, il layout ID della scheda audio, Above 4G Decoding, il tipo di CPU, il tipo di piattaforma e lo schema SSDT. Tipo di CPU, tipo di piattaforma e informazioni sulla piattaforma vengono associati automaticamente in base ai risultati dell'identificazione hardware; in caso di identificazione imprecisa o di hardware particolare possono essere regolati manualmente, conciliando efficienza dell'automazione ed esigenze di personalizzazione.

5. Aggiunta una personalizzazione SSDT completa, con toolchain SSDT integrata in grado di selezionare le patch di piattaforma in base alle tabelle ACPI, generare SSDT personalizzati e unirli automaticamente nell'EFI.

6. Aggiunta la gestione automatica dei dispositivi PCI incompatibili: è possibile generare un SSDT di mascheramento del dispositivo e, per le GPU che richiedono lo spoofing, la relativa patch SSDT di spoofing.

7. Aggiunta la personalizzazione dei connettori dell'iGPU Intel: in base al framebuffer è possibile configurare il connettore `con`, il numero di indice, il Bus ID e il tipo di connettore, con schemi di riferimento di uso comune.

8. Aggiunte le impostazioni SMBIOS con descrizioni dettagliate: per ogni modello è possibile consultare l'intervallo di versioni di macOS supportate, gli schemi grafici adatti e le avvertenze specifiche.

9. Aggiunte impostazioni facoltative per i Booter Quirks: sono disponibili diverse soluzioni per il blocco su EB ed è possibile regolare manualmente ogni Booter Quirk.

10. Aggiunti driver e SSDT per la serie Microsoft Surface, la patch ACPI HP e la patch consigliata SSDT-APIC per le piattaforme server HEDT.

11. Aggiunto il parametro di scheduling dei core prestazionali ed efficienti `ctrsmt=full` per le CPU con architettura ibrida.

12. Aggiunto un ingresso dedicato allo strumento e alla guida «SSDT personalizzati», con descrizioni e riferimenti operativi classificati per tema: patch di piattaforma, patch per scheda audio, spoofing della GPU, mascheramento dei dispositivi e patch per la luminosità.

### Miglioramenti

1. Migliorata l'interazione tra versione di macOS e modello SMBIOS: i modelli compatibili vengono filtrati e consigliati automaticamente in base al macOS di destinazione; passando a un altro SMBIOS viene adattata automaticamente anche la versione di sistema supportata.

2. Migliorata la portata della configurazione automatica delle informazioni hardware: aggiunta la configurazione automatica di CPU, marca, scheda madre, iGPU, scheda di rete integrata, controller di archiviazione e Bluetooth.

3. Migliorate l'analisi e la visualizzazione della compatibilità hardware: completate le indicazioni di compatibilità per GPU, configurazioni multi-GPU, schede di rete, WiFi, Bluetooth, dischi, NVMe e controller di archiviazione.

4. Migliorati il riconoscimento delle piattaforme AMD e le regole di configurazione: completato il supporto per chipset delle schede madri, NVMe, iGPU e piattaforme AMD Legacy.

5. Migliorato il flusso di personalizzazione SSDT: lettura delle tabelle ACPI su Windows, macOS e Linux, con consigli sulle patch di piattaforma, elaborazione in batch e guida alla personalizzazione.

6. Migliorata l'interazione tra schede di rete wireless e OCLP: quando il WiFi Intel, Broadcom o Atheros richiede una patch, vengono gestiti automaticamente i driver, SIP, AMFI, gli argomenti di avvio e i blocchi kernel correlati; selezionando un WiFi Qualcomm viene associato automaticamente il driver Bluetooth corrispondente.

7. Migliorata l'interazione delle dipendenze tra Kext: selezionando una combinazione di driver vengono aggiunti automaticamente i sotto-driver da abilitare e le dipendenze correlate, riducendo selezioni mancanti e duplicati.

8. Migliorata la configurazione avanzata dell'iGPU Intel: la personalizzazione dei connettori resta collegata all'iniezione EDID, agli schermi neri su HDMI e alle opzioni di correzione dei connettori.

9. Migliorata la configurazione di scheda audio e ACPI: selezione del layout ID della scheda audio e aggiunta di un punto di accesso per la patch HPET IRQ.

10. Migliorato il flusso di output della generazione automatica dell'EFI: aggiunti avanzamento e log di generazione e, al termine, apertura diretta della cartella EFI.

11. Migliorati la cronologia e il flusso di modifica dell'EFI: ridotta l'influenza reciproca dei dati tra configurazioni diverse, per facilitare modifiche ed esportazioni successive.

12. Migliorata l'interazione dei driver di variazione di frequenza della CPU per le piattaforme Intel di dodicesima generazione e successive: selezionando il modello MacPro7,1 vengono consigliati automaticamente i driver CPUFriend e CPUFriendDataProvider.


## RapidEFI-v4.1.0 (basato su OpenCore-v1.0.6) -- 2025-10-19

- 1. Nota importante: per motivi di copyright sono stati rimossi i driver NootedRed.kext e NootRX.kext (gli utenti con iGPU AMD Ryzen devono aggiungerli autonomamente, molto importante!!!)
  
    - Se ti serve aiuto, consulta la [guida di supporto](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)

- 2. Aggiornamento all'ultima versione di sviluppo di OC 1.0.6 (i kext di base dello strumento sono stati aggiornati di conseguenza)

- 3. Aggiunta la sezione di configurazione della dGPU, per individuare rapidamente gli argomenti di avvio e i Kext facoltativi necessari ad alcune GPU

- 4. Aggiunta la sezione di configurazione Bluetooth con i tipi più comuni (incluso il Bluetooth Qualcomm), che permette di configurare separatamente il driver Bluetooth

- 5. Aggiunto «Correzioni varie» -> «Configurazione UEFI» per correggere la mancata visualizzazione dell'interfaccia di avvio OpenCore su alcune piattaforme

- 6. Aggiunto «Correzioni varie» -> «Configurazione Kernel» -> opzione di disattivazione della gestione energetica, per correggere i crash all'avvio causati dalla gestione energetica su alcune piattaforme

- 7. Aggiunto «Driver WiFi» -> driver WiFi necessario per USB WiFI

- 8. Riorganizzata la classificazione dei driver «Intel WiFi», con l'aggiunta di itlwm.kext come opzione facoltativa (soprattutto per macOS Tahoe 26)

- 9. Riorganizzata la classificazione dei driver «WiFi Broadcom», con supporto per schede wireless Broadcom datate come BCM4331 e BCM43224

- 10. Rivisti i driver «WiFi Qualcomm»: in base alla versione di macOS selezionata viene aggiunto automaticamente il driver corrispondente, con supporto da macOS Mojave 10.14 a macOS Sequoia 15

- 11. Aggiunto il driver apfs_aligned.efi (aggiunto automaticamente quando si seleziona Tahoe 26), che corregge principalmente l'errore di password di accesso causato dall'attivazione automatica di FileVault dopo l'installazione di macOS Tahoe 26 su alcune piattaforme

- 12. Sezione argomenti di avvio: aggiunti alcuni parametri di uso comune, interfaccia rivista e visualizzazione contemporanea di parametri e descrizioni di aiuto

- 13. Kext facoltativi: interfaccia rivista e visualizzazione contemporanea di parametri e descrizioni di aiuto dei Kext
    
- 14. Sezione configurazione iGPU: migliorata la gestione dell'EDID del monitor, con iniezione automatica dell'EDID corrente

- 15. Sezione schede madri speciali: aggiunte le opzioni per le schede madri OEM B150 e B250

- 16. Aggiunta la guida rapida «macOS Tahoe 26»

- 17. Ulteriori miglioramenti e correzioni di problemi noti

## RapidEFI-v4.0.0 (basato su OpenCore-v1.0.5) -- 2025-7-19

- 1. Nota importante: per motivi di copyright sono stati rimossi i driver NootedRed.kext e NootRX.kext (devono essere aggiunti autonomamente)!!!
  
    - Se ti serve aiuto, consulta la [guida di supporto](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)

- 2. Adattamento a macOS Tahoe 26: OpenCore aggiornato all'ultima versione stabile 1.0.5, Kext aggiornati di conseguenza
  
   - USBInjectAll-v1.0, adattato a macOS Tahoe 26

   - USBToolBox 1.2.0, adattato a macOS Tahoe 26

- 3. Aggiornato il database di ricerca layout-id di AppleALC 1.9.5

- 4. Corretto un errore nel calcolo degli ID delle iGPU di decima generazione sull'applicazione desktop

- 5. Migliorato il piccolo strumento di rilevamento hardware (hdinfo-v0.5.exe)
     - Supporta il rilevamento della maggior parte dei modelli di scheda audio per Hackintosh e il rilevamento dell'incompatibilità di alcuni SSD NVMe (le voci incompatibili sono evidenziate in rosso); supporta l'acquisizione del percorso ACPI e del percorso PCI dei dispositivi PCI e l'acquisizione dell'EDID del monitor.
     - Rilevamento e consigli sulle impostazioni BIOS di base più comuni per Hackintosh (Secure Boot, CSM, Resizable BAR, Above 4G Decoding, AHCI); chi ne ha necessità può scaricarlo separatamente        
- 6. Ulteriori miglioramenti e correzioni


<img width="899" alt="edid" src="https://github.com/user-attachments/assets/9e2cc47c-b841-4d34-b4b0-bd036e2b418c" />

<img width="941" alt="hardware-1" src="https://github.com/user-attachments/assets/e2b6f730-47c0-403e-8bbe-d98d5a15cf76" />

## RapidEFI-v3.9.0 (basato su OpenCore-v1.0.4) -- 2025-3-30

- 1. Nota importante: per motivi di copyright sono stati rimossi i driver NootedRed.kext e NootRX.kext (devono essere aggiunti autonomamente)!!!
  
    - Se ti serve aiuto, consulta la [guida di supporto](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
- 2. Aggiunta l'interfaccia di inserimento dell'EDID del monitor, con possibilità di digitare o incollare manualmente i dati EDID in un campo di testo
- 3. Aggiunta la sezione «Strumenti e guide» - «Patch OCLP-X», con una nuova guida alla versione modificata dedicata a OCLP (con supporto alle patch per il WiFi Intel)
    - Clicca per visitare [OpenCore Legacy Patcher versione modificata by JeoJay](https://github.com/JeoJay127/OCLP-X/releases) e scaricare OpenCore-Patcher.pkg modificato
    
- 4. Aggiornamento e miglioramento del database di rilevamento delle informazioni hardware: maggiore capacità di riconoscere hardware diversi, maggiore accuratezza nel rilevamento della compatibilità dei dispositivi e suggerimenti sull'associazione automatica dei Kext per le schede di rete cablate
- 5. Migliorato il piccolo strumento di rilevamento hardware (hdinfo-v0.4.exe)
     - Supporta il rilevamento della maggior parte dei modelli di scheda audio per Hackintosh e il rilevamento dell'incompatibilità di alcuni SSD NVMe (le voci incompatibili sono evidenziate in rosso); supporta l'acquisizione del percorso ACPI e del percorso PCI dei dispositivi PCI e l'acquisizione dell'EDID del monitor.
     -  Rilevamento e consigli sulle impostazioni BIOS di base più comuni per Hackintosh (Secure Boot, CSM, Resizable BAR, Above 4G Decoding, AHCI); chi ne ha necessità può scaricarlo separatamente        
- 6. Ulteriori miglioramenti e correzioni


<img width="899" alt="edid" src="https://github.com/user-attachments/assets/9e2cc47c-b841-4d34-b4b0-bd036e2b418c" />

<img width="941" alt="hardware-1" src="https://github.com/user-attachments/assets/e2b6f730-47c0-403e-8bbe-d98d5a15cf76" />


## RapidEFI-v3.8.0 (basato su OpenCore-v1.0.4) -- 2025-3-9

- 1. Nota importante: per motivi di copyright sono stati rimossi i driver NootedRed.kext e NootRX.kext (devono essere aggiunti autonomamente)!!!
  
    - Se ti serve aiuto, consulta la [guida di supporto](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
- 2. Aggiornamento a OpenCore-v1.0.4 versione Release. Kext aggiornati di conseguenza, database layout di AppleALC aggiornato
- 3. Migliorato il piccolo strumento di rilevamento hardware (hdinfo-v0.3.exe)
     - Supporta il rilevamento della maggior parte dei modelli di scheda audio per Hackintosh e il rilevamento dell'incompatibilità di alcuni SSD NVMe (le voci incompatibili sono evidenziate in rosso); supporta l'acquisizione del percorso ACPI e del percorso PCI dei dispositivi PCI e l'acquisizione dell'EDID del monitor.
     -  Rilevamento e consigli sulle impostazioni BIOS di base più comuni per Hackintosh (Secure Boot, CSM, Resizable BAR, Above 4G Decode, AHCI); chi ne ha necessità può scaricarlo separatamente        
- 4. Ulteriori miglioramenti e correzioni

<img width="757" alt="hackinfo-1" src="https://github.com/user-attachments/assets/2220a11e-c51d-414d-8f95-8ccc70d2b4a4" />

<img width="796" alt="hackinfo-2" src="https://github.com/user-attachments/assets/ff6b7e68-216b-40ec-9071-7aaaa182790d" />

## RapidEFI-v3.7.0 (basato su OpenCore-v1.0.3) -- 2025-3-2

- 1. Nota importante: per motivi di copyright sono stati rimossi i driver NootedRed.kext e NootRX.kext (devono essere aggiunti autonomamente)!!!
  
    - Se ti serve aiuto, consulta la [guida di supporto](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)

- 2. Migliorato il piccolo strumento di rilevamento hardware (hdinfo-v0.2.exe): supporta l'acquisizione del percorso ACPI e del percorso PCI dei dispositivi PCI e l'acquisizione dell'EDID del monitor.
     Rilevamento e consigli sulle impostazioni BIOS di base più comuni per Hackintosh (Secure Boot, CSM, Resizable BAR, Above 4G Decode, AHCI); chi ne ha necessità può scaricarlo separatamente
- 3. Supporto al rilevamento della maggior parte dei modelli di scheda audio per Hackintosh e al rilevamento dell'incompatibilità di alcuni SSD NVMe (le voci incompatibili sono evidenziate in rosso)          
- 4. Lo strumento Rapid integra lo strumento di rilevamento hardware hdinfo-v0.2.exe
- 5. Aggiornamento di alcuni kext e correzione di problemi
- 6. Ulteriori miglioramenti e correzioni

<img width="757" alt="hackinfo-1" src="https://github.com/user-attachments/assets/2220a11e-c51d-414d-8f95-8ccc70d2b4a4" />

<img width="796" alt="hackinfo-2" src="https://github.com/user-attachments/assets/ff6b7e68-216b-40ec-9071-7aaaa182790d" />


## RapidEFI-v3.6.0 (basato su OpenCore-v1.0.3) -- 2025-1-27

- 1. Nota importante: per motivi di copyright sono stati rimossi i driver NootedRed.kext e NootRX.kext (devono essere aggiunti autonomamente)!!!
  
    - Se ti serve aiuto, consulta la [guida di supporto](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
  
- 2. Aggiunta la patch ACPI per correggere i conflitti IRQ della scheda audio (senza il set SSDT-HPET e le relative patch)

- 3. AMFIPass.kext è stato sganciato dall'argomento di avvio amfi=0x80: AMFIPass.kext non viene più aggiunto per impostazione predefinita, consulta la descrizione dettagliata in «Kext facoltativi»

- 4. Corretto il problema per cui deselezionare gli argomenti di avvio amfi=0x80 e ipc_control_port_options=0 non aveva effetto

- 5. Corretto l'errore nella compilazione dell'ID di piattaforma per lo spoofing della iGPU HD530 verso HD620 sui desktop di sesta generazione

- 6. Migliorate le informazioni di rilevamento hardware: supporto all'acquisizione del percorso ACPI e del percorso PCI dei dispositivi PCI e all'acquisizione dell'EDID del monitor (attualmente estratto in un piccolo strumento separato di rilevamento hardware, non ancora integrato nello strumento RapidEFI)

- 7. Ulteriori miglioramenti e correzioni

## RapidEFI-v3.5.0 (basato su OpenCore-v1.0.3) -- 2024-12-15

- 1. Nota importante: per motivi di copyright sono stati rimossi i driver NootedRed.kext e NootRX.kext (devono essere aggiunti autonomamente)!!!
  
    - Se ti serve aiuto, consulta la [guida di supporto](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
  
- 2. Corretto il problema della perdita dell'ID di spoofing della CPU quando si riesporta l'EFI da «Modifica EFI»

- 3. Aggiunto il supporto alle piattaforme Intel Arrow Lake di quindicesima generazione (Ultra)
   
  - Si consiglia vivamente di usare SSDTTime per estrarre e personalizzare (RTCAWAC, EC, USBX, PLUG, SBUS) e sostituire tutti gli SSDT predefiniti nella cartella ACPI dell'EFI generato dallo strumento!!!

- 4. Ulteriori miglioramenti e correzioni


## RapidEFI-v3.4.0 (basato su OpenCore-v1.0.3) -- 2024-12-8

- 1. Nota importante: per motivi di copyright sono stati rimossi i driver NootedRed.kext e NootRX.kext (devono essere aggiunti autonomamente)!!!
  
    - Se ti serve aiuto, consulta la [guida di supporto](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
  
- 2. OpenCore aggiornato all'ultima versione 1.0.3, Kext aggiornati di conseguenza

- 3. Aggiornato il database di ricerca layout-id di AppleALC 1.9.3

- 4. Ulteriori miglioramenti e correzioni

## RapidEFI-v3.3.0 (basato su OpenCore-v1.0.2) -- 2024-11-18

- 1. Nota importante: per motivi di copyright sono stati rimossi i driver NootedRed.kext e NootRX.kext (devono essere aggiunti autonomamente)!!!
  
    - Se ti serve aiuto, consulta la [guida di supporto](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
  
- 2. Corretto il blocco o la chiusura lenta del programma alla chiusura della versione Windows

- 3. Corretto il problema della mancanza del binario di alcuni Kext

 - 4. Ulteriori miglioramenti e correzioni

## RapidEFI-v3.2.0 (basato su OpenCore-v1.0.2) -- 2024-11-5

- 1. Nota importante: per motivi di copyright sono stati rimossi i driver NootedRed.kext e NootRX.kext (devono essere aggiunti autonomamente)!!!

- 2. Aggiornato il database di ricerca layout-id di AppleALC 1.9.2 (AppleALC 1.9.3 dedicato ad AMD Ryzen, con correzione dei problemi della scheda audio)

- 3. Aggiunto il supporto al WiFi Intel su Sequoia 15 (dopo la selezione è sufficiente avviare il sistema, applicare la patch con la versione dedicata a Intel di OCLP 2.1.x e riavviare)

- 4. In base allo stato di aggiornamento del driver NootRX da parte dell'autore, migliorata la logica di aggiunta di questo driver: selezionandolo non viene più aggiunto WhateverGreen.kext per impostazione predefinita

- 5. Quando si sceglie il modello MacPro7,1 con GPU AMD con core Navi supportate nativamente, è possibile rimuovere il driver WhateverGreen.kext per ridurre i problemi di schermo nero

- 6. Ridotte le dimensioni dei pacchetti dei temi (l'archivio EFI compresso con il tema è sceso a circa 6 MB)

 - 7. Ulteriori miglioramenti e correzioni


## RapidEFI-v3.1.0 (basato su OpenCore-v1.0.1) -- 2024-9-1

- 1. Nota importante: per motivi di copyright sono stati rimossi i driver NootedRed.kext e NootRX.kext (devono essere aggiunti autonomamente)!!!

- 2. Aggiornato il database di ricerca layout-id di AppleALC 1.9.1

- 3. Correzione di problemi noti

   - Corretta la configurazione del driver BrcmBluetoothInjector.kext necessario alle schede wireless Broadcom su BigSur 11
   - Corretto il problema di configurazione hfs sui processori Celeron o Pentium
   - Ulteriori miglioramenti e correzioni

## RapidEFI-v3.0.0 (basato su OpenCore-v1.0.1, versione più recente) -- 2024-8-13

- 1. Nota importante: per motivi di copyright sono stati rimossi i driver NootedRed.kext e NootRX.kext (devono essere aggiunti autonomamente)!!!

- 2. Modifica EFI - funzione di riedizione dell'EFI
   
   - Riedizione dell'EFI tramite semplici selezioni grafiche

- 3. Cronologia - a ogni generazione dell'EFI viene creata una voce di cronologia

   - Dalla cronologia è possibile modificare di nuovo, rinominare per promemoria oppure esportare

- 4. Interfaccia completamente rinnovata
  
  - Supporto alla modalità scura

  - Supporto al cambio del colore del tema all'interno dell'applicazione

  - Supporto al cambio del font all'interno dell'applicazione

- 5. Correzione di problemi noti

## RapidEFI-v2.3.0 (basato su OpenCore-v1.0.0) -- 2024-6-25

- 1. Nota importante: per motivi di copyright sono stati rimossi i driver NootedRed.kext e NootRX.kext, insieme a tutte le funzionalità correlate

- 2. Aggiornato il supporto all'ultima versione di macOS Sequoia 15

- 3. Aggiornamento dei driver Kext

   - Lilu.kext versione 1.6.8, con supporto a macOS Sequoia 15 (non serve aggiungere l'argomento -lilubetaall)

   - Intel WiFi aggiornato alla versione stabile 2.3
   
   - AppleIGC aggiornato, con supporto a macOS Sequoia 15

- 4. Aggiornata la patch Vanilla di AMD, ora con supporto all'ultima versione di macOS Sequoia 15

- 5. Correzione di problemi noti


## RapidEFI-v2.2.0 (basato su OpenCore-v1.0.0) -- 2024-5-17

- 1. OpenCore aggiornato alla versione stabile 1.0.0

- 2. Rivista la gestione dei driver Intel WiFi: i driver vengono aggiunti in base alla versione di macOS (non vengono più inclusi più driver WiFi per impostazione predefinita, riducendo le dimensioni)

- 3. Nella sezione marche è stato aggiunto Chrome (attenzione soprattutto ai ChromeBook: selezionarlo è vivamente consigliato)

- 4. Aggiornata la tabella layout-id più recente di AppleALC (2024-05-10 v1.9.0)


## RapidEFI-v2.1.0 (basato su OpenCore-v0.9.9) -- 2024-5-5

- 1. Output diretto della cartella EFI, senza compressione ZIP per impostazione predefinita (l'output dell'EFI è più veloce di oltre il 100%, di solito bastano circa 3 s, con un miglioramento particolarmente evidente sui computer datati)

- 2. Aggiornata la tabella layout-id più recente di AppleALC

- 3. Aggiunti gli argomenti di avvio per il framebuffer eventualmente necessari alle iGPU Ice Lake di decima generazione

- 4. Aggiunti i connettori avanzati dell'iGPU

    - Offrono parametri necessari o facoltativi aggiuntivi soprattutto per le iGPU dalla sesta alla decima generazione

    - Offrono parametri per prevenire lo schermo nero sui connettori HDMI dell'iGPU per le schede madri serie 400 e precedenti dall'ottava alla decima generazione

    - Offrono parametri aggiuntivi per l'iniezione EDID sulle schede madri serie 500 di decima generazione (è necessario iniettare l'EDID del proprio monitor per correggere lo schermo nero sul connettore HDMI)

- 5. Correzione di problemi noti

     - Corretto lo spoofing della CPU per Pentium e Celeron di quarta generazione 

     - Aggiunto l'ID di spoofing necessario alla CPU U62 con architettura Comet Lake di decima generazione 

     - Corretto il problema dei driver duplicati dello stesso tipo in «Driver per notebook»



## RapidEFI-v2.0.0 (basato su OpenCore-v0.9.9)  -- 2024-3-16

- 1. Aggiornamento a OpenCore 0.9.9

- 2. Aggiunto il rilevamento delle informazioni hardware, a scopo di riferimento

- 3. Driver WiFi Intel aggiornati all'ultima versione 14.4, compatibili anche con versioni precedenti del sistema. Poiché vengono aggiunti anche i driver per le versioni precedenti, dopo aver aggiunto i driver Intel la dimensione dell'EFI aumenta notevolmente! 

- 4. Driver WiFi Broadcom aggiornati con supporto all'ultima versione 14.4 (attenzione: su tutti i sistemi 14.x il WiFi Broadcom richiede l'applicazione della patch OCLP per funzionare correttamente)

## RapidEFI-v1.3.0 (basato su OpenCore-v0.9.8)  -- 2024-2-6

- 1. Basato su OpenCore 0.9.8
