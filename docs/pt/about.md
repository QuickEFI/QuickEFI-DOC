# Sobre o QuickEFI

O QuickEFI é uma ferramenta gratuita e offline de configuração de boot do OpenCore, cujo objetivo é permitir que usuários comuns concluam todo o fluxo, da detecção do hardware à geração da EFI.

Ele é um fork do [RapidEFI](https://github.com/JeoJay127/RapidEFI-Tool): mantém as regras de configuração e o fluxo recomendado pelo OpenCore/Dortania e reorganiza os recursos em três seções:

- **Informações de hardware**: CPU, placa-mãe, GPU, placa de som, placa de rede, WiFi, Bluetooth, discos, controladores USB e monitor;
- **Gerar bootloader**: assistente de configuração, SSDT personalizado, USB personalizado, EDID personalizado, gerar bootloader, temas e histórico;
- **Utilitários**: imagens de instalação, patches do OCLP, atualização de recursos, montar partições, entradas de boot e perguntas frequentes.

## Links do projeto

- [Repositório principal do QuickEFI](https://github.com/QuickEFI/QuickEFI)
- [Versão mais recente](https://github.com/QuickEFI/QuickEFI/releases/latest)
- [Relatar problemas](https://github.com/QuickEFI/QuickEFI/issues)
- [Repositório da documentação](https://github.com/QuickEFI/QuickEFI-DOC)

## Upstream e licença

As regras de configuração e as versões anteriores do QuickEFI vêm do [JeoJay127/RapidEFI-Tool](https://github.com/JeoJay127/RapidEFI-Tool), cujos direitos autorais pertencem a © 2024 JeoJay.

Este projeto é distribuído sob a [GNU Affero General Public License versão 3 (AGPL-3.0)](https://github.com/QuickEFI/QuickEFI-DOC/blob/main/LICENSE):

- você pode usar, modificar e redistribuir livremente;
- é obrigatório manter os avisos originais de copyright e de licença;
- versões modificadas precisam disponibilizar o código-fonte sob a mesma licença.

Se você quiser apenas usar a versão upstream, acesse o [RapidEFI](https://github.com/JeoJay127/RapidEFI-Tool).

## Projetos relacionados

- [OpenCorePkg](https://github.com/acidanthera/OpenCorePkg): especificação de boot e de configuração
- [Dortania OpenCore Install Guide](https://dortania.github.io/OpenCore-Install-Guide/): guia de instalação e de solução de problemas
- [USBToolBox](https://github.com/USBToolBox/tool): mapeamento de portas USB e UTBMap
- [WhateverGreen](https://github.com/acidanthera/WhateverGreen): conectores da iGPU e injeção de EDID
- [OpenCore-Legacy-Patcher](https://github.com/dortania/OpenCore-Legacy-Patcher): patches para máquinas antigas

## Site da documentação

Este site é construído com [VitePress](https://vitepress.dev/), com o código-fonte em [QuickEFI-DOC](https://github.com/QuickEFI/QuickEFI-DOC), e é publicado automaticamente pelo GitHub Actions após um push para `main`.

Se você encontrar erros na documentação ou quiser contribuir com casos, envie uma Issue ou um Pull Request no repositório da documentação.

::: warning Aviso legal
A instalação de Hackintosh envolve riscos e pode causar perda de dados ou impedir o sistema de iniciar. Faça backup dos seus dados e assuma os riscos correspondentes. O QuickEFI não garante que qualquer combinação de hardware consiga iniciar o macOS.
:::
