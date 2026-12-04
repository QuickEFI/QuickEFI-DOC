# Visão geral do guia

O QuickEFI é uma ferramenta de configuração de boot do OpenCore voltada a usuários comuns: começa pela detecção do hardware, segue com a escolha de plataforma e drivers no assistente, permite personalizar SSDT, USB e EDID e, por fim, gera a EFI em uma pasta ou grava diretamente na partição ESP.

Ele é um fork do [RapidEFI](https://github.com/JeoJay127/RapidEFI-Tool): mantém as regras de configuração e o fluxo recomendado pelo OpenCore/Dortania e reorganiza as antigas páginas de recursos paralelas em três seções.

## As três seções

| Seção | Páginas incluídas | Que problema resolve |
| --- | --- | --- |
| **Informações de hardware** | Informações de hardware | Qual é a configuração desta máquina? Dá para instalar o macOS? Quais drivers são necessários? |
| **Gerar bootloader** | Assistente de configuração, SSDT personalizado, USB personalizado, EDID personalizado, gerar bootloader, temas, histórico | O fluxo completo de geração, da escolha da plataforma até a EFI final |
| **Utilitários** | Imagens de instalação, patches do OCLP, atualização de recursos, montar partições, entradas de boot, perguntas frequentes | Mídia de instalação, atualização de recursos e manutenção da EFI |

As páginas de “Gerar bootloader” compartilham a mesma configuração: o que você escolhe em qualquer etapa é reunido na EFI gerada ao final. Ao trocar a plataforma, os SSDT básicos são recalculados para a nova plataforma e as marcações que continuam válidas são mantidas.

## Fluxo completo

1. **Informações de hardware**: atualize o hardware desta máquina; para preparar a EFI de outro computador, importe o relatório de hardware e o diretório de tabelas ACPI.
2. **Assistente de configuração**: confirme a plataforma de CPU, o codinome da plataforma, a versão de macOS e o modelo e, se necessário, ajuste GPU, placa de som, rede e argumentos de boot.
3. **SSDT personalizado**: confirme os patches básicos; se precisar, extraia as tabelas ACPI da máquina ou adicione tabelas predefinidas internas e AML local.
4. **USB personalizado**: escaneie as portas, marque as que você realmente usa e defina o tipo para gerar o `UTBMap.kext`.
5. **EDID personalizado** (opcional): atribua o EDID do monitor aos conectores da iGPU para corrigir a tela preta em HDMI/DP.
6. **Temas** (opcional): escolha ou crie um tema de boot do OpenCore.
7. **Gerar bootloader**: revise o resumo e gere em uma pasta ou grave na ESP; na primeira vez, recomendamos gerar em uma pasta e validar com um pendrive reserva.

Para detalhes, consulte o [fluxo completo](./workflow.md).

## Escolha o seu caminho

::: tip Primeira vez com o QuickEFI
Comece pelo [início rápido](./quick-start.md), confirme a BIOS e a mídia de instalação e depois configure item por item seguindo o [fluxo completo](./workflow.md). Na primeira geração, recomendamos apenas gerar em uma pasta, sem gravar direto na ESP.
:::

::: tip Preparar a EFI para outro computador
Importe na página “Informações de hardware” o relatório de hardware e o diretório de tabelas ACPI da máquina de destino e só então abra o assistente de configuração. Assim, os SSDT e os drivers ficam mais adequados ao hardware de destino. Veja [Informações de hardware](./hardware.md).
:::

::: tip Apenas manter uma EFI existente
Você pode usar diretamente [Montar partições](./mount.md), [Entradas de boot](./boot.md), [Atualização de recursos](./resources.md) e [Temas](./theme.md), sem refazer todo o assistente.
:::

## Limites do que a ferramenta faz

- O QuickEFI não garante que todo hardware inicie o macOS de primeira. O resultado gerado é apenas um ponto de partida verificável: valide na máquina real.
- Enumerar/montar a ESP, gravar no disco e ler as tabelas ACPI da máquina exigem permissões de administrador.
- A versão desktop é mais bem validada no Windows; no macOS/Linux, a compilação, os ícones e as operações de partição ainda não foram totalmente verificados em máquinas reais.
- Para os limites detalhados, consulte as [observações](../reference/notes.md).
