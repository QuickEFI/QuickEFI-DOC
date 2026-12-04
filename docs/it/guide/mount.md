# Montaggio partizioni

La pagina di montaggio partizioni serve a visualizzare le partizioni ESP/EFI della macchina e a montarle su una lettera di unità temporanea, per controllare o sostituire l'EFI.

## Cosa permette di fare

- elencare le partizioni ESP/EFI presenti sui dischi della macchina;
- montarle su una lettera di unità temporanea;
- aprire direttamente la cartella montata;
- smontarle al termine, liberando la lettera di unità.

## Procedura

1. avvia QuickEFI come amministratore;
2. apri **Montaggio partizioni**;
3. individua la partizione ESP corrispondente al disco di destinazione e clicca su monta;
4. dopo il montaggio apri la cartella e controlla la cartella `EFI`;
5. al termine clicca su smonta.

::: warning Richiede i privilegi di amministratore
L'enumerazione e il montaggio dell'ESP richiedono i privilegi di amministratore. Se i privilegi non sono elevati l'elenco può risultare vuoto o i pulsanti non essere disponibili.
:::

## Cosa fare dopo il montaggio

- controllare `EFI/BOOT` ed `EFI/OC` esistenti;
- eseguire manualmente il backup dell'intera cartella `EFI`;
- scrivere sull'ESP con [generazione avvio](./generate.md);
- eseguire il backup o eliminare `EFI/OC` con [gestione avvio](./boot.md).

## Domande frequenti

::: details La partizione ESP non compare
Verifica che i privilegi siano elevati e controlla che il disco usi una tabella delle partizioni GPT/GUID. Alcuni dischi USB esterni o dischi collegati a un controller RAID potrebbero non essere enumerabili.
:::

::: details Il montaggio fallisce
Potrebbe esserci un conflitto di lettera di unità o la partizione potrebbe essere occupata da un altro programma. Smonta i montaggi esistenti, chiudi le finestre di Esplora file e riprova.
:::

::: details Dopo lo smontaggio la cartella è ancora visibile
Lo smontaggio rimuove solo la lettera di unità: le finestre già aperte possono continuare a mostrare il contenuto in cache. Basta chiuderle.
:::
