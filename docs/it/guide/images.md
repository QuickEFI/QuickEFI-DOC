# Gestione immagini

La gestione immagini si occupa del download e della masterizzazione dei supporti di installazione di macOS ed è suddivisa nelle due pagine «Download immagini» e «Masterizzazione immagini».

## Download immagini

La pagina delle immagini elenca le versioni principali di macOS da Lion a Tahoe. Cliccando su una versione principale si espandono le sotto-versioni; per impostazione predefinita è selezionata quella contrassegnata come «più recente». Ogni sotto-versione offre tre tipi di sorgente:

| Sorgente | Contenuto | Note |
| --- | --- | --- |
| Ripristino online (REC) | `com.apple.recovery.boot` | Scarica da Apple tramite macrecovery; durante l'installazione del sistema il resto del contenuto viene completato online |
| Pacchetto di installazione offline (PKG / DMG) | Pacchetto di installazione ufficiale Apple | Scaricato così com'è, senza alcuna conversione di formato |
| Versione di ripristino (RDR) | Volumi RAR | Scarica tutti i volumi ed estrae il file `.rdr` |

Per impostazione predefinita l'indice viene recuperato da `https://efires.opkg.cn/data/releases.json`; in caso di errore si passa in ordine a GitHub raw, alla cache locale e all'indice integrato. In Preferenze → «Sorgenti risorse» puoi inserire un indice personalizzato: se lo lasci vuoto viene usato il valore predefinito. Il formato dell'indice è descritto in [sorgenti delle risorse e formato dell'indice](../reference/index-format.md#indice-delle-immagini).

::: tip Dipendenze
Il ripristino online richiede Python sulla macchina (per eseguire `macrecovery.py` fornito con OpenCore); per estrarre la versione di ripristino servono 7-Zip, WinRAR oppure `unar`.
:::

## Masterizzazione immagini

I tre tipi di supporto vengono scritti sulla chiavetta USB in modi diversi:

- **Ripristino online**: al termine del download si passa automaticamente a «Masterizzazione immagini»; in «Ripristino REC» seleziona l'ESP della chiavetta o una qualsiasi partizione FAT32 e scrivi (senza formattare). L'EFI viene scritto sulla stessa chiavetta dalla pagina «Generazione avvio».
- **PKG offline**: al termine del download, in «Disco di installazione offline (PKG scritto così com'è)» seleziona la chiavetta e l'EFI OpenCore già generato, quindi clicca «Crea disco di installazione a due partizioni». Il programma ricrea una GPT a due partizioni (2 GB FAT32 + resto ExFAT), scrive EFI e Recovery e copia il PKG così com'è nella partizione ExFAT. Su Windows non viene eseguita la conversione PKG→DMG. Da Sonoma in poi viene usato automaticamente Monterey Recovery come avvio.
- **Versione di ripristino**: dopo aver scaricato ed estratto il file `.rdr`, passa a «Masterizzazione immagini», seleziona la chiavetta e conferma la partizione di origine (di solito `1:1`); R-Drive ripristina l'intero disco.
- **File locali**: puoi trascinare direttamente `.dmg / .iso / .img / .cdr / .rdr` per scriverli.

Prima della scrittura è necessario digitare un testo di conferma. Limitazioni di sicurezza:

- il disco di sistema viene escluso e non può essere scelto come destinazione;
- la scrittura o la ricreazione delle partizioni cancella l'intero disco, comprese tutte le partizioni;
- non scollegare la chiavetta USB durante l'operazione.

::: danger La scrittura cancella l'intera chiavetta USB
Verifica che il dispositivo di destinazione non contenga dati importanti. Selezionare il disco sbagliato può cancellare contemporaneamente anche un disco esterno o un disco di backup.
:::

## Differenze tra piattaforme

| Operazione | Windows | macOS | Linux |
| --- | --- | --- | --- |
| Scrittura del ripristino online su partizione | Supportata | Supportata | Non disponibile nell'applicazione |
| Disco PKG offline a due partizioni | Supportato (`diskpart`) | Non disponibile, usa gli script del sito delle risorse | Non disponibile, usa gli script del sito delle risorse |
| Scrittura DMG | Richiede `dmg2img.exe` (nella cartella del programma o nel PATH) | Usa `hdiutil` di sistema | Non disponibile nell'applicazione |
| Scrittura ISO / CDR | Supportata | Supportata | Non disponibile nell'applicazione |
| Ripristino RDR | Richiede R-Drive Image installato (`r-driveimagecl.exe`) | Non disponibile nell'applicazione | Non disponibile nell'applicazione |

Il parametro della partizione di origine per RDR è `1:1` per impostazione predefinita e può essere adattato all'immagine reale.

## Cosa fare se il download fallisce

- controlla la rete e che `efires.opkg.cn` o l'indirizzo dell'indice personalizzato siano raggiungibili;
- nella pagina delle immagini clicca «Aggiorna indice» e riprova; offline viene usato l'indice integrato;
- se il ripristino online fallisce, verifica che Python sia disponibile e riprova con un'altra sotto-versione (il servizio di ripristino Apple per 10.7–10.12 potrebbe non essere più attivo);
- se l'estrazione della versione di ripristino fallisce, verifica che 7-Zip / WinRAR siano installati e che tutti i volumi siano stati scaricati completamente;
- se ti serve l'accelerazione GitHub, puoi configurare un prefisso di accelerazione nelle preferenze (influisce solo sulle sorgenti di download supportate).
