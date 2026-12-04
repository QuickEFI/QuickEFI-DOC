# USB personalizzati

macOS applica limiti severi alle porte USB. L'obiettivo della personalizzazione USB è generare una mappatura che contenga solo le porte realmente utilizzabili, in modo da ripristinare il corretto funzionamento di sospensione, hot-plug e alimentazione USB.

La personalizzazione USB di QuickEFI si basa su `UTBMap.kext` di USBToolBox; l'elenco delle porte è integrato direttamente nella pagina, senza finestre di dialogo.

## Procedura

1. Entra in **USB personalizzati** e clicca per eseguire la scansione dei controller e delle porte della macchina.
2. La prima scansione richiede circa **10–30 secondi**, durante i quali vengono elencati i controller XHCI e il dispositivo attualmente collegato a ciascuna porta.
3. Seleziona le porte realmente usate e scegli il tipo per ognuna:

   | Tipo | Caso d'uso |
   | --- | --- |
   | USB2 | Interfacce solo USB 2.0, oppure ricevitori per tastiera e mouse |
   | USB3 | Interfacce USB 3.x |
   | Type-C | Interfacce con inserimento reversibile e modalità alternata |
   | Interno | Bluetooth, webcam, lettori di schede e altri dispositivi interni |

4. Puoi monitorare i nuovi dispositivi collegati per individuarne automaticamente la porta, oppure aggiungere manualmente porte vuote.
5. Dopo la conferma viene generato `UTBMap.kext` e lo strumento abilita automaticamente USBToolBox + UTBMap.

## Numero di porte

Di norma macOS riconosce al massimo 15 porte per controller. Un'interfaccia USB3 occupa contemporaneamente una porta USB2 e una porta USB3, quindi il numero di interfacce effettivamente disponibili è spesso inferiore a quello delle porte fisiche. Ti consigliamo di selezionare solo le porte davvero necessarie:

- mantieni le porte posteriori e anteriori di uso comune;
- Bluetooth e webcam interni devono essere mantenuti;
- le interfacce non utilizzate possono essere deselezionate per ridurre l'occupazione delle porte.

## Differenze tra piattaforme

| Piattaforma | Scansione locale | Note |
| --- | --- | --- |
| Windows | Supportata | Usa le interfacce di sistema per enumerare controller e porte |
| macOS | Scansione automatica non supportata | È possibile aggiungere le porte manualmente |
| Linux | Scansione automatica non supportata | È possibile aggiungere le porte manualmente |

:::: tip Personalizzare l'USB su un altro sistema
Se la macchina di destinazione ha Windows, la scansione più accurata si ottiene eseguendo QuickEFI direttamente su Windows. Se la macchina di destinazione ha solo macOS, puoi aggiungere le porte manualmente oppure eseguire prima la scansione su Windows PE o su un Windows installato su un altro disco.
::::

## Dopo la generazione

- `UTBMap.kext` viene inserito in `EFI/OC/Kexts` dell'EFI finale;
- `config.plist` abilita automaticamente USBToolBox e UTBMap e imposta i blocchi kernel corrispondenti;
- una nuova generazione dell'EFI fa fede alla selezione corrente e non conserva le porte deselezionate.

## Domande frequenti

::: details La scansione non rileva alcun controller
Verifica di eseguire l'applicazione come amministratore e controlla che la scheda madre abbia il controller XHCI attivo. Alcune piattaforme datate dispongono sia di EHCI sia di XHCI e i due vanno gestiti separatamente.
:::

::: details Bluetooth o webcam non funzionano
I dispositivi interni sono in genere collegati al bus USB: imposta la porta corrispondente come «Interno» e mantienila selezionata. Deselezionare tutte le porte interne rende inutilizzabili Bluetooth, webcam o lettore di schede.
:::

::: details Il sistema si risveglia subito dopo la sospensione
Di solito una porta interna viene riconosciuta come dispositivo rimovibile. Imposta come «Interno» le porte interne come Bluetooth e webcam e controlla se qualche porta non utilizzata è stata mappata in modo errato.
:::
