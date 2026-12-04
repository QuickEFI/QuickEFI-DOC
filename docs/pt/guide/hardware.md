# Informações de hardware

A página de informações de hardware responde a três perguntas: qual é a configuração desta máquina, até que ponto ela pode ser aproveitada no macOS e quais drivers e patches escolher em seguida.

## Ler o hardware desta máquina

Abra a página e clique em **Atualizar informações de hardware**; o QuickEFI lê:

- CPU e codinome da plataforma;
- Marca, modelo e chipset da placa-mãe;
- Capacidade e frequência da memória;
- GPU (iGPU e dGPU);
- Placa de som e layout;
- Placa de rede cabeada, WiFi e Bluetooth;
- Discos e controladores USB;
- Monitor e EDID.

O resultado da detecção é usado como valor padrão no assistente de configuração. Se a plataforma de CPU ou a placa-mãe forem identificadas de forma incorreta, você pode ajustar manualmente no assistente.

## Avisos de compatibilidade

Cada tipo de hardware exibe um estado de compatibilidade:

| Estado | Significado |
| --- | --- |
| Compatível | Normalmente funciona direto ou já existe um driver maduro |
| Parcialmente compatível | Exige Kext ou patches extras, ou tem recursos limitados (por exemplo, AirDrop e Sidecar) |
| Incompatível | Exige trocar o hardware, bloquear o dispositivo ou não é possível usar nesta plataforma |

::: warning Aviso não é garantia
A avaliação de compatibilidade se baseia em regras internas e casos conhecidos e não significa que o boot vai funcionar. O resultado final depende da versão específica do hardware, da BIOS e da configuração.
:::

## Exportar e importar relatórios de hardware

A página de informações de hardware permite exportar o relatório de hardware e as tabelas ACPI desta máquina, além de importar dados de outro computador:

1. Na máquina de destino, exporte o relatório de hardware e o diretório de tabelas ACPI;
2. Na máquina atual, importe o relatório de hardware e, se necessário, selecione também o diretório de tabelas ACPI;
3. O assistente de configuração usa os dados importados como valores padrão;
4. Ao personalizar o SSDT, é possível extrair ou gerar patches a partir das tabelas ACPI importadas.

Ao preparar a EFI para outro computador, recomendamos fornecer também o diretório de tabelas ACPI daquela máquina; caso contrário, parte dos SSDT só poderá usar as tabelas predefinidas genéricas.

## Gerar a configuração recomendada com um clique

Depois de confirmar que o hardware foi identificado corretamente, você pode gerar a configuração recomendada com um clique:

- Seleciona automaticamente a plataforma de CPU, o codinome da plataforma e o modelo de SMBIOS;
- Recomenda drivers de iGPU/dGPU, placa de rede, WiFi e Bluetooth conforme o hardware;
- Marca automaticamente os SSDT básicos;
- Vai para o assistente de configuração, facilitando os ajustes finos.

A configuração automática é um ponto de partida. Antes de instalar, revise item por item, especialmente as opções de GPU, placa de rede e WiFi/OCLP.

## Problemas comuns de detecção

::: details Plataforma de CPU identificada incorretamente
Escolha manualmente a plataforma de CPU e o codinome corretos no assistente de configuração. Plataformas antigas ou amostras de engenharia (ES/QS) podem não ser identificadas automaticamente.
:::

::: details A placa de rede sem fio não aparece
Algumas placas de rede USB ou interfaces não convencionais não aparecem na lista de hardware. Escolha manualmente o esquema de WiFi/Bluetooth no assistente de configuração; placas Intel normalmente exigem OCLP ou `itlwm`.
:::

::: details Só parte das GPUs é exibida
Máquinas virtuais, GPUs sem saída de vídeo ou dispositivos sem driver instalado podem não ser lidos por completo. Confirme pelas informações do sistema ou pelo Gerenciador de Dispositivos do Windows e escolha manualmente no assistente de configuração.
:::

## Próximos passos

- [Assistente de configuração](./wizard.md): escolha plataforma, modelo e drivers conforme o hardware.
- [SSDT personalizado](./ssdt.md): trate os patches de plataforma e as tabelas ACPI.
