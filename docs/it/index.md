---
layout: home

hero:
  name: QuickEFI
  text: Un modo semplice per creare il boot Hackintosh
  tagline: Crea i file di avvio Hackintosh in pochi minuti, su misura per il tuo hardware.
  image:
    src: /logo.svg
    alt: QuickEFI
features:
  - icon:
      src: /icons/cpu.svg
    title: Identificazione hardware
    details: Legge CPU, scheda madre, GPU, scheda audio, scheda di rete, Bluetooth, dischi e monitor, fornisce indicazioni sulla compatibilità con macOS e permette anche di importare il report hardware di un'altra macchina.
    link: /it/guide/hardware
    linkText: Vedi le informazioni hardware
  - icon:
      src: /icons/sliders.svg
    title: Assistente di configurazione
    details: Consiglia modello SMBIOS e kext in base alla piattaforma, al nome in codice della piattaforma e alla versione di macOS; la modalità semplificata basta nella maggior parte dei casi, quella avanzata permette di modificare tutti i campi.
    link: /it/guide/wizard
    linkText: Apri l'assistente di configurazione
  - icon:
      src: /icons/file-code.svg
    title: SSDT personalizzati
    details: Le patch di base vengono ricalcolate automaticamente in base alla piattaforma; estrazione delle tabelle ACPI della macchina, importazione di tabelle predefinite e di AML locali, quindi fusione nell'EFI finale.
    link: /it/guide/ssdt
    linkText: Scopri gli SSDT
  - icon:
      src: /icons/usb.svg
    title: USB e EDID
    details: Seleziona le porte USB direttamente nella pagina e genera UTBMap.kext; inietta l'EDID del monitor per connettore per correggere gli schermi neri su HDMI/DP.
    link: /it/guide/usb
    linkText: Personalizza l'USB
  - icon:
      src: /icons/display.svg
    title: Gestione temi
    details: Installa dal marketplace dei temi i temi verificati con sha256, oppure crea la tua interfaccia di avvio OpenCore partendo dal modello GoldenGate.
    link: /it/guide/theme
    linkText: Gestisci i temi
  - icon:
      src: /icons/package.svg
    title: Strumenti
    details: Download e masterizzazione delle immagini, sorgenti delle patch OCLP, aggiornamento delle risorse OpenCore/Kext, montaggio dell'ESP, backup dell'EFI e gestione delle voci di avvio UEFI.
    link: /it/guide/images
    linkText: Esplora gli strumenti
---

## Tre passaggi per il bootloader

<div class="home-steps">
  <a class="home-step" href="./guide/quick-start">
    <strong>1. Preparazione</strong>
    <span>Verifica le impostazioni del BIOS e la versione di macOS di destinazione, poi scarica il pacchetto di installazione per la tua piattaforma.</span>
  </a>
  <a class="home-step" href="./guide/workflow">
    <strong>2. Configurazione</strong>
    <span>Identifica l'hardware e scegli nell'assistente piattaforma, modello, driver, SSDT, USB ed EDID.</span>
  </a>
  <a class="home-step" href="./guide/generate">
    <strong>3. Generazione</strong>
    <span>Genera prima l'output in una cartella per verificarlo, poi esegui il backup e scrivilo sulla partizione ESP.</span>
  </a>
</div>

## Come funziona QuickEFI

- **Prima l'offline**: identificazione dell'hardware, generazione della configurazione ed elaborazione di SSDT/EDID avvengono interamente in locale, senza inviare informazioni sull'hardware.
- **Un processo verificabile**: ogni passaggio mostra la configurazione, i kext e le patch che verranno scritti, con un riepilogo completo prima della generazione.
- **Un risultato reversibile**: prima della scrittura sull'ESP è possibile creare un backup in `EFI-backup-<timestamp>`, e la cronologia conserva un'istantanea di ogni configurazione generata.
- **Allineato all'upstream**: riprende le regole di configurazione di RapidEFI e il flusso consigliato da OpenCore/Dortania, con aggiornamenti continui delle risorse OpenCore e Kext.
- **Open source e gratuito**: pubblicato con licenza AGPL-3.0, senza pubblicità e senza acquisti in-app.

::: warning Esegui prima un backup
QuickEFI non può garantire che un determinato hardware avvii macOS al primo tentativo. Il risultato generato è solo un punto di partenza verificabile: conserva un EFI e un supporto di installazione recuperabili e salva i dati importanti prima di scrivere su un disco.
:::
