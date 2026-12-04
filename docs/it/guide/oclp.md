# Patch OCLP

OpenCore Legacy Patcher (OCLP) serve a ripristinare funzionalità su modelli datati o su hardware nuovo non supportato con versioni più recenti di macOS. QuickEFI prepara le risorse e la configurazione relative a OCLP, mentre la patch vera e propria va applicata eseguendo OCLP in macOS.

## Cosa permette di fare la pagina

- elenca i vari rami di OCLP e le versioni KDK corrispondenti;
- configura un indice OCLP personalizzato;
- configura il prefisso di accelerazione GitHub;
- mostra le note di versione e i link per il download.

## Quando serve OCLP

- le iGPU Intel datate perdono l'accelerazione hardware sui sistemi più recenti;
- alcune schede di rete wireless Broadcom/Intel richiedono una root patch per ripristinare le funzionalità;
- i modelli datati richiedono di aggirare il controllo del modello o di ripristinare i driver grafici;
- si usa la soluzione KDK di OCLP per gestire le funzionalità legate a Metal.

Quando nell'assistente di configurazione si sceglie uno schema WiFi che richiede OCLP, vengono collegati i driver, SIP, AMFI, gli argomenti di avvio e i blocchi kernel corrispondenti. Questa configurazione prepara solo il terreno alla patch e non sostituisce OCLP stesso.

## Flusso consigliato

1. completa in QuickEFI la configurazione di piattaforma e WiFi/GPU e genera l'EFI;
2. installa macOS e verifica che il sistema si avvii;
3. in macOS scarica e avvia la versione corrispondente di OCLP;
4. installa la root patch seguendo le indicazioni di OCLP;
5. dopo il riavvio verifica l'accelerazione grafica, il WiFi, il Bluetooth e le altre funzionalità.

::: warning Prima l'avvio, poi la patch
Non applicare le patch OCLP senza disporre di un EFI avviabile. La patch modifica il volume di sistema: in caso di problemi devi poter tornare indietro o reinstallare.
:::

## Indice personalizzato

In Preferenze → «Sorgenti risorse» puoi configurare l'URL dell'indice OCLP, in formato JSON (`schema = 1`):

```json
{
  "schema": 1,
  "tools": [
    {
      "name": "OpenCore-Legacy-Patcher",
      "version": "2.4.1",
      "download": "https://example.com/oclp.zip",
      "notes": "Mirror auto-ospitato"
    }
  ]
}
```

Sono accettati anche gli array `oclp` / `items` e i campi `url` / `downloadUrl`. Le voci vengono mostrate insieme all'elenco delle release pubblicate su GitHub.

## Link utili

- [OpenCore-Legacy-Patcher](https://github.com/dortania/OpenCore-Legacy-Patcher)
- [Documentazione OCLP](https://dortania.github.io/OpenCore-Legacy-Patcher/)
