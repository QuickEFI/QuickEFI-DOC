# Notas

O QuickEFI opera diretamente sobre partições, discos e EFI. Antes de usar, conheça as limitações e os riscos a seguir.

## Permissões

As operações a seguir exigem permissões de administrador:

- Enumerar/montar partições ESP;
- Gravar na ESP ou no disco;
- Ler as tabelas ACPI da máquina.

Sem privilégios elevados, os botões correspondentes exibem um aviso e não falham silenciosamente. Ao preparar a EFI para outro computador, exportar o relatório de hardware e as tabelas ACPI também exige as permissões correspondentes.

## Riscos de gravação

- **Gravar em um pendrive apaga o disco inteiro**, incluindo todas as partições;
- **Gravar na ESP substitui apenas `EFI/BOOT` e `EFI/OC`**, preservando diretórios de outros fabricantes, como o da Microsoft;
- Antes de gravar, confirme o dispositivo de destino e mantenha um backup da EFI inicializável e uma mídia de recuperação;
- Na primeira geração, recomendamos gerar em uma pasta e validar com um pendrive reserva antes de gravar.

## Diferenças por plataforma

| Recurso | Windows | macOS | Linux |
| --- | --- | --- | --- |
| Varredura de hardware | Completa | Parcial | Parcial |
| Varredura das portas USB locais | Suportada | Adição manual | Adição manual |
| Montagem/gravação da ESP | Suportada | Suportada | Suportada (não totalmente validada) |
| Gravação de imagens | Suportada | Suportada | Não disponível |
| Gerenciamento de entradas de boot UEFI | `bcdedit` | Indisponível | Indisponível |

A versão desktop é mais bem validada no Windows; no macOS/Linux, a compilação, os ícones e as operações de partição ainda não foram totalmente verificados em máquinas reais.

## Ferramentas externas

- **DMG**: no Windows é preciso `dmg2img.exe`, no diretório do programa ou no PATH; no macOS usa-se o `hdiutil` do sistema.
- **RDR**: exige o R-Drive Image instalado na máquina, com entrada de linha de comando em `r-driveimagecl.exe`; o parâmetro de partição de origem é `1:1` por padrão.
- **OCLP**: o patch precisa ser aplicado executando o OCLP no macOS; o QuickEFI apenas prepara a configuração e os recursos relacionados.
- **Rede**: temas, imagens e índices do OCLP são obtidos via HTTPS; fontes próprias precisam estar acessíveis e com JSON no formato correto.

## Sem garantia de sucesso

O Hackintosh é muito influenciado pela versão do hardware, pela BIOS, pelo firmware, pela versão do macOS e pela combinação de drivers. O que o QuickEFI gera é um ponto de partida verificável e reversível:

- Os avisos de compatibilidade não equivalem a garantia de boot;
- A configuração automática ainda precisa ser revisada item por item;
- Em caso de problema, prefira reverter pelo histórico e pelo backup da EFI;
- Mantenha um pendrive inicializável para não perder os meios de recuperação quando o sistema não iniciar.

## Licença e upstream

O QuickEFI é um fork do [JeoJay127/RapidEFI-Tool](https://github.com/JeoJay127/RapidEFI-Tool), cujos direitos autorais pertencem a © 2024 JeoJay. Este projeto é distribuído sob a [AGPL-3.0](https://github.com/QuickEFI/QuickEFI-DOC/blob/main/LICENSE) e é obrigatório manter os avisos originais de copyright e de licença.
