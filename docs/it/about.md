# Informazioni su QuickEFI

QuickEFI è uno strumento gratuito e offline per la configurazione dell'avvio OpenCore, il cui obiettivo è permettere anche agli utenti comuni di completare l'intero flusso, dall'identificazione dell'hardware alla generazione dell'EFI.

È un fork di [RapidEFI](https://github.com/JeoJay127/RapidEFI-Tool): ne riprende le regole di configurazione e il flusso consigliato da OpenCore/Dortania, riorganizzando le funzioni in tre sezioni:

- **Informazioni hardware**: CPU, scheda madre, GPU, scheda audio, scheda di rete, WiFi, Bluetooth, dischi, controller USB e monitor;
- **Generazione avvio**: assistente di configurazione, SSDT personalizzati, USB personalizzati, EDID personalizzato, generazione avvio, gestione temi, cronologia;
- **Strumenti**: gestione immagini, patch OCLP, aggiornamento risorse, montaggio partizioni, gestione avvio, domande frequenti.

## Link del progetto

- [Repository principale di QuickEFI](https://github.com/QuickEFI/QuickEFI)
- [Ultima release](https://github.com/QuickEFI/QuickEFI/releases/latest)
- [Segnalazione problemi](https://github.com/QuickEFI/QuickEFI/issues)
- [Repository della documentazione](https://github.com/QuickEFI/QuickEFI-DOC)

## Upstream e licenza

Le regole di configurazione e le versioni storiche di QuickEFI provengono da [JeoJay127/RapidEFI-Tool](https://github.com/JeoJay127/RapidEFI-Tool); il copyright del progetto originale è di © 2024 JeoJay.

Questo progetto è distribuito con la [GNU Affero General Public License versione 3 (AGPL-3.0)](https://github.com/QuickEFI/QuickEFI-DOC/blob/main/LICENSE):

- puoi usarlo, modificarlo e ridistribuirlo liberamente;
- devi conservare le dichiarazioni originali di copyright e di licenza;
- le versioni modificate devono fornire il codice sorgente con la stessa licenza.

Se vuoi usare solo la versione upstream, visita [RapidEFI](https://github.com/JeoJay127/RapidEFI-Tool).

## Progetti correlati

- [OpenCorePkg](https://github.com/acidanthera/OpenCorePkg): specifiche di avvio e configurazione
- [Dortania OpenCore Install Guide](https://dortania.github.io/OpenCore-Install-Guide/): guida all'installazione e alla risoluzione dei problemi
- [USBToolBox](https://github.com/USBToolBox/tool): mappatura delle porte USB e UTBMap
- [WhateverGreen](https://github.com/acidanthera/WhateverGreen): connettori iGPU e iniezione EDID
- [OpenCore-Legacy-Patcher](https://github.com/dortania/OpenCore-Legacy-Patcher): patch per modelli datati

## Sito della documentazione

Questo sito è realizzato con [VitePress](https://vitepress.dev/); il codice sorgente si trova in [QuickEFI-DOC](https://github.com/QuickEFI/QuickEFI-DOC) e viene distribuito automaticamente da GitHub Actions dopo il push su `main`.

Se trovi errori nella documentazione o vuoi aggiungere un caso, puoi aprire una Issue o una Pull Request nel repository della documentazione.

::: warning Esclusione di responsabilità
L'installazione di un Hackintosh comporta dei rischi e può causare la perdita di dati o rendere il sistema non avviabile. Esegui autonomamente il backup dei dati e assumiti i relativi rischi. QuickEFI non garantisce che qualsiasi combinazione hardware riesca ad avviare macOS.
:::
