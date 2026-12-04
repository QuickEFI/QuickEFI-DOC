# Domande frequenti

L'applicazione include **44 domande e risposte in 9 categorie**, con ricerca ed espansione completa; coprono installazione, BIOS, GPU/EDID, schede di rete, USB, SSDT, OCLP, immagini e il flusso di questo software. Questa pagina elenca le categorie di domande più comuni; per il contenuto completo consulta «Domande frequenti» nell'applicazione.

## Prima dell'installazione

::: details Quali impostazioni del BIOS servono?
Secure Boot disattivato, CSM disattivato, UEFI only, SATA=AHCI, Above 4G Decoding attivato, Fast Boot disattivato. Le piattaforme datate o alcune GPU AMD possono richiedere l'attivazione del CSM: fai riferimento alle indicazioni della pagina delle informazioni hardware.
:::

::: details Il mio hardware è compatibile?
Controlla prima le indicazioni di compatibilità nella pagina [informazioni hardware](./hardware.md). Il verde di solito indica che il componente è utilizzabile, il giallo che servono driver o patch aggiuntivi, il rosso che è incompatibile. Le indicazioni sono solo un supporto alla valutazione e non garantiscono l'avvio.
:::

::: details Quale versione di macOS scegliere?
Privilegia una versione per cui il tuo hardware dispone di una soluzione consolidata. I sistemi più recenti possono supportare peggio GPU e schede di rete datate; anche con piattaforme vecchie non è necessario inseguire per forza l'ultima versione. L'assistente di configurazione filtra le versioni disponibili in base a piattaforma e modello.
:::

## Avvio e OpenCore

::: details All'accensione non compare il menu di OpenCore
Verifica che nell'ordine di avvio del BIOS il disco con OpenCore sia al primo posto, che Secure Boot sia disattivato e che sull'ESP esista `EFI/BOOT/BOOTx64.efi`. Puoi anche selezionare manualmente quel disco dal menu di avvio del BIOS.
:::

::: details Blocco su EB o simbolo di divieto
Controlla prima gli argomenti di avvio e i Booter Quirks. L'assistente di configurazione offre soluzioni comuni per il blocco su EB; verifica inoltre che la versione dei Kext corrisponda al macOS di destinazione. Ti consigliamo di modificare una sola variabile alla volta.
:::

::: details Dopo aver modificato la configurazione il sistema non si avvia
Usa la [cronologia](./history.md) per caricare l'ultima configurazione funzionante, oppure avvia con una chiavetta USB di riserva e ripristina `EFI-backup-*`. Non continuare a sovrascrivere l'ESP su una macchina che non si avvia.
:::

## GPU e display

::: details Schermo nero su HDMI/DP
È comune quando i connettori dell'iGPU Intel non sono mappati correttamente. Puoi iniettare l'EDID del monitor in [EDID personalizzato](./edid.md) e controllare la configurazione dei connettori framebuffer. Di solito l'output dalla dGPU non richiede l'iniezione EDID sull'iGPU.
:::

::: details L'iGPU non ha accelerazione hardware
Verifica che nome in codice della piattaforma, modello di iGPU e schema framebuffer corrispondano; alcuni sistemi recenti richiedono la root patch OCLP per ripristinare l'accelerazione delle iGPU datate. Sulle piattaforme senza iGPU le opzioni correlate sono disabilitate.
:::

## Rete

::: details Il WiFi non funziona
Intel, Broadcom, Atheros e Qualcomm adottano modalità di supporto diverse. Quando servono patch, l'assistente di configurazione collega OCLP, SIP, AMFI e gli argomenti di avvio; la patch vera e propria va applicata eseguendo OCLP in macOS. Per i dettagli vedi [patch OCLP](./oclp.md).
:::

::: details Il Bluetooth non è disponibile
Il Bluetooth è di solito collegato a una porta USB interna. Verifica che in [USB personalizzati](./usb.md) la porta corrispondente sia impostata come «Interno» e rimanga selezionata, e controlla che il Kext Bluetooth e la mappatura delle porte USB siano coerenti.
:::

## USB e periferiche

::: details Alcune porte USB non funzionano
Esegui di nuovo la scansione e seleziona le porte realmente usate, tenendo presente che un'interfaccia USB3 occupa contemporaneamente una porta USB2 e una USB3. Di norma macOS riconosce al massimo 15 porte per controller: se sono troppe è necessario ridurle.
:::

::: details Il sistema si risveglia subito dopo la sospensione
Imposta come «Interno» le porte interne come Bluetooth e webcam e rimuovi la mappatura delle porte non utilizzate. Puoi anche controllare configurazioni legate alla sospensione come `USBWakeFixup`.
:::

## Immagini e dischi

::: details La scrittura sulla chiavetta USB fallisce
Verifica che la chiavetta non sia occupata da altri programmi, che la capacità del disco di destinazione sia sufficiente e di eseguire come amministratore. Su Windows la scrittura di DMG richiede `dmg2img.exe`; per RDR serve R-Drive Image installato. Per i dettagli vedi [gestione immagini](./images.md).
:::

::: details Dopo la scrittura sull'ESP Windows non compare più
QuickEFI sovrascrive solo `EFI/BOOT` ed `EFI/OC` e non elimina `EFI/Microsoft`. Se la voce di avvio di Windows scompare, puoi selezionare manualmente Windows dal menu di avvio del BIOS oppure ricreare la voce con il ripristino all'avvio di Windows. Per i dettagli vedi [gestione avvio](./boot.md).
:::

## Altro

::: details La generazione dell'EFI richiede i privilegi di amministratore?
Generare in una cartella non li richiede; la scrittura sull'ESP, l'enumerazione e il montaggio delle partizioni e la lettura delle tabelle ACPI della macchina li richiedono. Se i privilegi non sono elevati i pulsanti interessati mostrano un avviso.
:::

::: details Perché non si può garantire il successo al primo tentativo?
L'Hackintosh è fortemente influenzato dalla versione specifica dell'hardware, dal BIOS, dal firmware e dalla versione del sistema. QuickEFI fornisce un punto di partenza verificabile e reversibile, ma la verifica e le regolazioni vanno comunque fatte su una macchina reale.
:::
