# EDID personalizzato

L'iniezione EDID serve a correggere schermi neri, risoluzioni anomale o frequenze di aggiornamento limitate sulle interfacce HDMI/DP dell'iGPU Intel. QuickEFI scrive l'EDID del monitor in `DeviceProperties` dell'iGPU, rendendolo effettivo insieme all'EFI.

::: info Ambito di applicazione
La personalizzazione EDID riguarda i tre connettori dell'iGPU Intel: `AAPL00`, `AAPL01` e `AAPL02`, che corrispondono a `override-no-connect` di WhateverGreen. Sulle piattaforme senza iGPU questa funzione è disabilitata.
:::

## Ottenere l'EDID

Ci sono tre modi:

1. **Leggi il monitor locale**: lo strumento elenca i monitor attualmente collegati e i relativi EDID;
2. **Importa un file**: seleziona un EDID in formato `.bin`;
3. **Incolla il valore esadecimale**: copia da un altro strumento il contenuto EDID di 128/256 byte.

## Assegnare i connettori

A ogni connettore dell'iGPU puoi assegnare un monitor, oppure lasciare l'assegnazione automatica in base al tipo di connessione:

- **HDMI**: comune su televisori e su alcuni monitor;
- **DP**: interfaccia DisplayPort;
- **VGA**: monitor datati o scenari con adattatori.

L'assegnazione automatica abbina i monitor in base al tipo di connessione del connettore corrente. Se la numerazione dei connettori non corrisponde alle porte fisiche, puoi intervenire manualmente.

## Dove vengono scritti i valori

Durante la generazione dell'EFI l'EDID viene scritto in `DeviceProperties` di `config.plist`:

```text
PciRoot(0x0)/Pci(0x2,0x0)
└── AAPL00,override-no-connect = <dati EDID>
```

I connettori restano coerenti con quelli selezionati durante la generazione dell'EFI. Una nuova generazione dell'EFI sovrascrive i valori iniettati in precedenza.

## Note

- La corrispondenza tra numerazione dei connettori e porte framebuffer varia da piattaforma a piattaforma: non basta guardare la serigrafia della scheda madre.
- Iniettare l'EDID di un monitor sbagliato può causare schermo nero o risoluzioni anomale; ti consigliamo di modificare un connettore alla volta.
- Se l'output passa dalla dGPU, in genere non serve l'iniezione EDID sull'iGPU.
- Dopo la modifica, verifica prima con una chiavetta USB di riserva e scrivi sull'ESP solo quando il display funziona correttamente.

## Domande frequenti

::: details Dopo l'iniezione lo schermo resta nero
Verifica che il monitor sia collegato al connettore corrispondente dell'iGPU e controlla che la configurazione del framebuffer abiliti quella porta. Su alcune piattaforme è necessario impostare sia `framebuffer-conX-enable` sia il tipo di connettore.
:::

::: details Come si torna indietro
Elimina la voce `AAPL0x,override-no-connect` corrispondente da `DeviceProperties`, oppure rigenera dalla cronologia una configurazione senza iniezione EDID.
:::

## Passi successivi

- [Generazione avvio](./generate.md): fai confluire l'iniezione EDID nell'EFI finale.
- [Domande frequenti](./faq.md): diagnosi dei problemi di visualizzazione e dei connettori.
