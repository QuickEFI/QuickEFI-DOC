# Gestione avvio

La gestione avvio serve a mantenere l'EFI presente su un ESP montato e a regolare l'ordine di avvio UEFI.

## Esaminare l'EFI

Dopo aver montato l'ESP, la pagina mostra la struttura della cartella `EFI`:

- `EFI/BOOT/BOOTx64.efi`: voce di avvio predefinita;
- `EFI/OC/`: configurazione, driver, ACPI e risorse di OpenCore;
- `EFI/Microsoft/`: cartella di avvio di Windows (se presente).

Puoi aprire la cartella dalla pagina oppure eseguire il backup dell'intera cartella `EFI`.

## Backup ed eliminazione di EFI/OC

- **Backup**: copia l'attuale `EFI/OC` in una posizione scelta oppure crea un backup con marca temporale;
- **Eliminazione**: rimuove `EFI/OC`, utile per ripulire una configurazione danneggiata.

::: danger Esegui un backup prima di eliminare
Dopo aver eliminato `EFI/OC` OpenCore non sarà più in grado di avviarsi. Assicurati di avere un backup recuperabile o una chiavetta avviabile.
:::

## Voci di avvio UEFI

Su Windows le voci di avvio UEFI vengono elencate tramite `bcdedit` ed è possibile impostare OpenCore come predefinito:

1. apri **Gestione avvio**;
2. controlla l'elenco delle voci di avvio correnti;
3. seleziona la voce che contiene OpenCore e impostala come predefinita;
4. riavvia per verificare.

Puoi anche usare direttamente `bcdedit /enum firmware` di Windows per vedere le voci originali. Il nome delle voci di avvio può variare da una scheda madre all'altra e di solito contiene `OpenCore`, `EFI` oppure il modello del disco.

## Note sul doppio avvio

- vengono sovrascritti solo `EFI/BOOT` ed `EFI/OC`: non eliminare `EFI/Microsoft`;
- se la voce di avvio di Windows scompare, puoi eseguire il ripristino all'avvio da Windows oppure ricreare la voce di avvio UEFI;
- se dopo aver modificato l'ordine di avvio OpenCore non parte, puoi selezionare temporaneamente Windows dal menu di avvio del BIOS.

## Pagine correlate

- [Montaggio partizioni](./mount.md): monta prima l'ESP.
- [Generazione avvio](./generate.md): scrivi di nuovo l'EFI.
- [Domande frequenti](./faq.md): diagnosi di voci di avvio e problemi di boot.
