---
title: Scarica QuickEFI
description: Scarica QuickEFI per Windows, macOS e Linux, con requisiti di sistema e passaggi di installazione.
---

# Scarica QuickEFI

QuickEFI è uno strumento gratuito e offline per configurare il bootloader OpenCore. I pacchetti desktop sono compilati dai sorgenti tramite GitHub Actions e non includono immagini di installazione macOS.

## Versione stabile

Le build ufficiali sono pubblicate su GitHub Releases. Scegli l’archivio per la tua piattaforma:

| Piattaforma | Architettura | File | Download |
| --- | --- | --- | --- |
| Windows | x64 | `QuickEFI-Windows-x64.zip` | [Scarica](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-Windows-x64.zip) |
| macOS | Universal (Intel / Apple Silicon) | `QuickEFI-macOS-universal.zip` | [Scarica](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-macOS-universal.zip) |
| Linux | x64 | `QuickEFI-Linux-x64.tar.gz` | [Scarica](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-Linux-x64.tar.gz) |

> I link diretti puntano all’ultima versione stabile. Se restituiscono 404, scegli la build manualmente su [Releases](https://github.com/QuickEFI/QuickEFI/releases).

## Build beta

Ogni push sul ramo main ricompila la release `beta`. Contiene le modifiche più recenti e può essere instabile; torna alla versione stabile prima di segnalare un problema.

[Scarica la build beta](https://github.com/QuickEFI/QuickEFI/releases/tag/beta)

## Requisiti di sistema

- **Windows**: Windows 10 1809 o successivo, oppure Windows 11, x64.
- **macOS**: macOS 10.15 Catalina o successivo, Intel e Apple Silicon.
- **Linux**: desktop x64 con GTK 3 (preinstallato sulla maggior parte delle distribuzioni).
- Serve spazio su disco aggiuntivo per generare le cartelle EFI, scaricare le immagini e scrivere le chiavette USB.

::: info Differenze tra piattaforme
Windows è la piattaforma più testata. macOS e Linux permettono di configurare e generare EFI, ma le operazioni sulle partizioni e la scansione delle porte USB non sono state validate completamente su hardware reale. Per lavorare sull’ESP, scrivere USB o scansionare le porte locali, usa Windows.
:::

## Installazione

### Windows

1. Estrai `QuickEFI-Windows-x64.zip`.
2. Avvia `quickefi.exe`. Se al primo avvio compare SmartScreen, scegli «Ulteriori informazioni → Esegui comunque».

### macOS

1. Estrai `QuickEFI-macOS-universal.zip` e trascina `QuickEFI.app` nella cartella Applicazioni.
2. Se Gatekeeper blocca il primo avvio, fai clic destro sull’app e scegli «Apri», oppure consentila in «Impostazioni di Sistema → Privacy e sicurezza».

### Linux

```bash
mkdir QuickEFI
tar -xzf QuickEFI-Linux-x64.tar.gz -C QuickEFI
cd QuickEFI
./quickefi
```

## Dopo il download

- I nomi dei file devono corrispondere alla tabella; l’archivio non deve contenere eseguibili superflui.
- La pagina della release riporta commit e numero di build, da confrontare con la versione mostrata in «Informazioni» dell’app.
- Per un pacchetto scaricato da un mirror di terze parti, considera l’artefatto GitHub Releases come riferimento.

## Serve anche un’immagine di installazione macOS?

QuickEFI genera solo cartelle EFI e non fornisce installer macOS. Link diretti, guide di scrittura e conversione DMG/ISO/CDR sono su [Immagini](https://efires.opkg.cn/downloads).

Per compilare o verificare il codice, vedi [Compilazione dai sorgenti](/it/reference/build).
