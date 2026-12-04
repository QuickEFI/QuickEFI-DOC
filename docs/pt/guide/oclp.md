# Patches OCLP

O OpenCore Legacy Patcher (OCLP) serve para restaurar recursos de máquinas antigas ou de hardware novo sem suporte em versões mais recentes do macOS. O QuickEFI prepara os recursos e a configuração relacionados ao OCLP; o patch em si precisa ser aplicado executando o OCLP no macOS.

## O que a página oferece

- Lista os ramos do OCLP e as versões de KDK correspondentes;
- Configura um índice de OCLP personalizado;
- Configura o prefixo de aceleração do GitHub;
- Exibe as notas da versão e o link de download.

## Quando o OCLP é necessário

- A iGPU Intel antiga perde a aceleração de hardware em sistemas novos;
- Algumas placas de rede sem fio Broadcom/Intel precisam de root patch para recuperar recursos;
- Máquinas antigas precisam ignorar a verificação de modelo ou recuperar o driver de vídeo;
- Usar o esquema KDK do OCLP para tratar recursos relacionados ao Metal.

Ao escolher no assistente de configuração um esquema de WiFi que exige OCLP, os drivers, SIP, AMFI, argumentos de boot e bloqueios de kernel relacionados são ajustados em conjunto. Essas configurações apenas preparam o patch; elas não substituem o OCLP em si.

## Fluxo recomendado

1. Conclua no QuickEFI a configuração de plataforma e de WiFi/GPU e gere a EFI;
2. Instale o macOS e confirme que o sistema inicia;
3. No macOS, baixe e execute a versão correspondente do OCLP;
4. Siga as instruções do OCLP para instalar o root patch;
5. Depois de reiniciar, valide a aceleração de vídeo, o WiFi, o Bluetooth e outros recursos.

::: warning Primeiro garanta o boot, depois aplique o patch
Não aplique o patch do OCLP sem uma EFI que inicialize. O patch modifica o volume do sistema; se algo der errado, você precisa conseguir reverter ou reinstalar.
:::

## Índice personalizado

Em Preferências → “Fontes de recursos” é possível configurar a URL do índice do OCLP, em formato JSON (`schema = 1`):

```json
{
  "schema": 1,
  "tools": [
    {
      "name": "OpenCore-Legacy-Patcher",
      "version": "2.4.1",
      "download": "https://example.com/oclp.zip",
      "notes": "自建镜像"
    }
  ]
}
```

Também são aceitos os arrays `oclp` / `items` e os campos `url` / `downloadUrl`. As entradas são exibidas junto com a lista de releases do GitHub.

## Links relacionados

- [OpenCore-Legacy-Patcher](https://github.com/dortania/OpenCore-Legacy-Patcher)
- [Documentação do OCLP](https://dortania.github.io/OpenCore-Legacy-Patcher/)
