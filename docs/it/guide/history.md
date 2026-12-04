# Cronologia

Ogni generazione riuscita dell'EFI salva un'istantanea della configurazione. La cronologia serve a rivedere le opzioni usate in quel momento, ricaricarle per continuare a modificarle oppure esportare di nuovo.

## Cosa si può fare

- **Rivedere**: consultare piattaforma, modello, driver, SSDT, USB ed EDID usati in una determinata generazione.
- **Ricaricare**: caricare nella sessione corrente una configurazione storica e modificarla da lì.
- **Esportare di nuovo**: rigenerare l'EFI con le impostazioni di allora senza modificare la configurazione.

## Quando usarla

- dopo aver modificato un driver o uno SSDT il sistema non si avvia e serve tornare all'ultima configurazione funzionante;
- la stessa macchina richiede più EFI per versioni diverse di macOS;
- preparando l'EFI per più macchine con hardware simile, vuoi riutilizzare una configurazione precedente;
- prima di scrivere sull'ESP vuoi confrontare le differenze tra due configurazioni.

## Note

- La cronologia conserva un'istantanea della configurazione, non tutti i file EFI generati allora; una nuova esportazione usa la versione corrente delle risorse.
- Se in seguito hai aggiornato OpenCore o i Kext, una nuova esportazione userà le nuove risorse e non le versioni vecchie di allora.
- Dopo aver caricato una configurazione storica, un cambio di piattaforma attiva comunque il ricalcolo degli SSDT di base.

## Passi successivi

- [Generazione avvio](./generate.md): genera di nuovo l'EFI.
- [Aggiornamento risorse](./resources.md): gestisci le versioni di OpenCore e dei Kext.
