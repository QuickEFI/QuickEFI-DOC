# EDID personalizado

A injeção de EDID serve para corrigir tela preta, resolução incorreta ou taxa de atualização limitada nas interfaces HDMI/DP da iGPU Intel. O QuickEFI grava o EDID do monitor em `DeviceProperties` da iGPU, com efeito junto com a EFI.

::: info Escopo
A personalização de EDID atua nos três conectores da iGPU Intel: `AAPL00`, `AAPL01` e `AAPL02`, correspondentes ao `override-no-connect` do WhateverGreen. Plataformas sem iGPU desativam esse recurso.
:::

## Obter o EDID

Há três formas:

1. **Ler o monitor desta máquina**: a ferramenta lista os monitores conectados no momento e seus EDID;
2. **Importar arquivo**: selecione um EDID no formato `.bin`;
3. **Colar hexadecimal**: copie o conteúdo de 128/256 bytes do EDID a partir de outra ferramenta.

## Atribuir conectores

Cada conector da iGPU pode receber um monitor, ou a distribuição pode ser automática por tipo de conexão:

- **HDMI**: comum em TVs e em alguns monitores;
- **DP**: interface DisplayPort;
- **VGA**: monitores antigos ou cenários com adaptador.

A distribuição automática associa os monitores conforme o tipo de conexão atual do conector. Se a numeração dos conectores não corresponder às portas físicas, ajuste manualmente.

## Onde é gravado

Ao gerar a EFI, o EDID é gravado em `DeviceProperties` no `config.plist`:

```text
PciRoot(0x0)/Pci(0x2,0x0)
└── AAPL00,override-no-connect = <EDID 数据>
```

Os conectores permanecem coerentes com a iGPU selecionada ao gerar a EFI. Gerar a EFI novamente substitui os valores injetados anteriormente.

## Observações

- A correspondência entre a numeração dos conectores e as portas do framebuffer varia conforme a plataforma; não confie apenas na serigrafia da placa-mãe.
- Injetar o EDID de um monitor errado pode causar tela preta ou resolução incorreta; recomendamos alterar um conector por vez.
- Se você usa a saída da dGPU, normalmente não é necessário injetar EDID na iGPU.
- Depois de alterar, valide primeiro com um pendrive reserva e só grave na ESP quando a imagem estiver normal.

## Perguntas frequentes

::: details Continua com tela preta após a injeção
Confirme que o monitor está conectado ao conector correspondente da iGPU e verifique se a configuração do framebuffer habilita essa porta. Algumas plataformas exigem definir ao mesmo tempo `framebuffer-conX-enable` e o tipo de conector.
:::

::: details Como reverter
Remova a entrada `AAPL0x,override-no-connect` correspondente em `DeviceProperties`, ou gere novamente pelo histórico uma configuração sem injeção de EDID.
:::

## Próximos passos

- [Gerar bootloader](./generate.md): reúna a injeção de EDID na EFI final.
- [Perguntas frequentes](./faq.md): diagnóstico relacionado a vídeo e conectores.
