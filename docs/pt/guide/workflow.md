# Fluxo completo

O QuickEFI divide a geração da EFI em sete etapas. Com exceção do EDID e do tema, todas as etapas afetam diretamente o resultado final. Esta página explica a entrada, a saída e as dependências de cada etapa.

## Visão geral do fluxo

| Etapa | Obrigatória | Saída principal |
| --- | --- | --- |
| [Informações de hardware](./hardware.md) | Recomendada | Identificação da plataforma, avisos de compatibilidade, relatório de hardware e tabelas ACPI |
| [Assistente de configuração](./wizard.md) | Sim | Modelo de configuração com plataforma, modelo, drivers e argumentos de boot |
| [SSDT personalizado](./ssdt.md) | Sim | Arquivos AML em `guide_staging/ACPI` |
| [USB personalizado](./usb.md) | Conforme necessário | `UTBMap.kext` e configuração USBToolBox/UTBMap |
| [EDID personalizado](./edid.md) | Opcional | `AAPL0x,override-no-connect` em `DeviceProperties` |
| [Temas](./theme.md) | Opcional | `PickerVariant` e `EFI/OC/Resources` |
| [Gerar bootloader](./generate.md) | Sim | EFI completa em uma pasta ou EFI gravada na ESP |

## 1. Informações de hardware

Abra a página de informações de hardware e atualize primeiro o hardware desta máquina. Confirme se CPU, chipset da placa-mãe, GPU, placa de rede, WiFi, Bluetooth, discos e monitor foram identificados corretamente.

- Os avisos de compatibilidade são um apoio à decisão: verde normalmente indica que funciona, amarelo indica que são necessários patches extras ou que parte dos recursos é limitada, e vermelho indica incompatibilidade ou necessidade de trocar o hardware.
- Para preparar a EFI de outro computador, importe o relatório de hardware e o diretório de tabelas ACPI da máquina de destino.
- Depois de confirmar, você pode gerar a configuração recomendada com um clique e ir direto ao assistente de configuração.

## 2. Assistente de configuração

O assistente de configuração define a maior parte da configuração:

- Plataforma de CPU, tipo de plataforma (desktop/notebook/mini PC/servidor) e codinome da plataforma;
- Versão de macOS de destino e modelo de SMBIOS;
- iGPU, dGPU, layout da placa de som, placa de rede, WiFi/OCLP e Bluetooth;
- Argumentos de boot, drivers UEFI e Booter Quirks.

O modo simplificado organiza as opções conforme os valores recomendados para a plataforma; o modo avançado permite editar todos os campos. Ao mudar a plataforma ou a versão de macOS, os SSDT básicos são recalculados automaticamente.

## 3. SSDT personalizado

As três abas tratam de SSDT de origens diferentes:

1. **SSDT básicos**: patches anexados automaticamente pela plataforma e opções agrupadas por plataforma.
2. **Extrair SSDT**: exporta as tabelas ACPI desta máquina ou seleciona um diretório ACPI existente.
3. **SSDT disponíveis**: tabelas predefinidas internas e arquivos `.aml` / `.dsl` importados localmente.

Todos os arquivos adicionados ficam no diretório `guide_staging/ACPI` do diretório de dados do aplicativo, que é o único diretório de origem ACPI ao gerar a EFI.

## 4. USB personalizado

Escaneie os controladores e as portas na própria página, marque os conectores que você realmente usa e defina o tipo (USB2 / USB3 / Type-C / interno). Depois de gerar o `UTBMap.kext`, o USBToolBox + UTBMap são ativados em conjunto.

No momento, a varredura das portas desta máquina só está disponível no Windows; no macOS/Linux é possível adicionar portas manualmente.

## 5. EDID personalizado (opcional)

Injeta o EDID do monitor nos três conectores da iGPU Intel (`AAPL00` / `AAPL01` / `AAPL02`), para corrigir tela preta em HDMI/DP, resolução incorreta e problemas semelhantes.

- Lê o EDID do monitor desta máquina, importa um arquivo `.bin` ou cola o valor em hexadecimal;
- Escolhe um monitor para cada conector ou distribui automaticamente por tipo de conexão;
- Grava em `DeviceProperties`, com efeito automático ao gerar a EFI.

Plataformas sem iGPU desativam a injeção.

## 6. Temas (opcional)

Escolha um tema já baixado ou instale um a partir do mercado de temas; ao aplicar, o tema é gravado em `PickerVariant`; ao exportar a EFI, o `Resources` do tema é sobreposto em `EFI/OC/Resources`. Você também pode criar um tema usando o GoldenGate como modelo.

## 7. Gerar bootloader

Por último, revise o resumo e escolha o destino da saída:

- **Pasta**: gera a pasta EFI completa, ideal para validar primeiro.
- **Partição ESP**: monta e grava diretamente, substituindo apenas `EFI/BOOT` e `EFI/OC`.

Se já existir uma EFI, escolha “substituir após backup” ou “mesclar e substituir diretamente”. Ao final da gravação, o `EFI/OC/config.plist` é validado.

## Regras de acoplamento

Estas regras explicam por que recomendamos seguir o fluxo na ordem:

- Ao mudar a plataforma, o codinome da plataforma ou a versão de macOS, os SSDT básicos são recalculados, mantendo as marcações ainda válidas e acrescentando os novos padrões daquela plataforma.
- Os arquivos gerados, extraídos ou importados de SSDT ficam todos em `guide_staging/ACPI` e são copiados junto ao gerar a EFI.
- Depois de marcar o USB, o `UTBMap.kext` é gerado e gravado na configuração, ativando automaticamente o USBToolBox + UTBMap.
- O EDID é gravado em `AAPL0x,override-no-connect` dentro de `DeviceProperties`, coerente com os conectores selecionados ao configurar a EFI.
- O tema grava o `PickerVariant` no `config.plist` e sobrepõe o `Resources` na exportação.
- O botão “Gerar EFI” do assistente e a página de geração de boot usam a mesma saída, evitando que dois fluxos produzam resultados diferentes.

## Depois da geração

1. Inicie com um pendrive reserva e confirme que consegue entrar no menu do OpenCore e no instalador.
2. Depois de instalar, copie a EFI para a ESP do disco do sistema; em máquinas com Windows e macOS, cuidado para não substituir o diretório da Microsoft.
3. Mantenha uma cópia de backup da EFI inicializável; faça backup da EFI atual antes de atualizar o OpenCore ou os Kexts.
4. Se precisar ajustar algo, recarregue a configuração no [histórico](./generate.md#historico) em vez de começar do zero.
