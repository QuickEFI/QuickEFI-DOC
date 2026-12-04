# Assistente de configuração

O assistente de configuração é a porta de entrada para gerar a EFI. Ele organiza plataforma, modelo, drivers e argumentos de boot em um modelo de configuração, e os SSDT, o USB, o EDID e o tema posteriores desembocam na mesma saída.

## Modo simplificado e modo avançado

| Modo | Indicado para | Características |
| --- | --- | --- |
| Simplificado | Primeiro uso, hardware comum | Organiza as opções conforme os valores recomendados para a plataforma e mostra apenas os campos usuais |
| Avançado | Quem precisa de controle fino | Permite editar todos os campos, incluindo argumentos de boot, drivers UEFI e Booter Quirks |

Os dois modos gravam a mesma configuração. Trocar de modo não perde o que já foi preenchido.

## Escolhas básicas

1. **Plataforma de CPU**: Intel ou AMD; plataformas Intel antigas também exigem o codinome correto.
2. **Tipo de plataforma**: desktop, notebook, mini PC ou servidor.
3. **Codinome da plataforma**: por exemplo, Ivy Bridge, Haswell, Skylake, Alder Lake.
4. **Versão de macOS de destino**: define a faixa de modelos disponíveis e parte dos drivers.
5. **Modelo de SMBIOS**: a ferramenta filtra os modelos compatíveis com a versão de macOS; ao trocar de modelo, a versão do sistema também pode ser ajustada.

::: tip Integração entre plataforma e SSDT
Ao mudar a plataforma de CPU, o codinome da plataforma ou a versão de macOS, os SSDT básicos são recalculados automaticamente: as marcações ainda válidas são mantidas e os novos padrões daquela plataforma são acrescentados. As tabelas extraídas e os AML locais já adicionados manualmente não são removidos.
:::

## GPU

- **iGPU**: escolha o modelo da iGPU e o esquema de framebuffer; algumas plataformas exigem injeção de EDID para corrigir conectores.
- **dGPU**: escolha os argumentos de boot ou os Kexts opcionais conforme a marca e o modelo da GPU.
- **Dispositivos incompatíveis**: é possível gerar um SSDT de bloqueio de dispositivo, para que dispositivos PCI incompatíveis não afetem o boot.

Plataformas sem iGPU desativam as opções relacionadas à iGPU e a injeção de EDID.

## Placa de som e rede

- **Placa de som**: escolha o ID de layout (layout-id); por padrão usa o driver AppleALC; o layout de conectores de placas-mãe diferentes pode exigir testar vários IDs.
- **Placa de rede cabeada**: escolha o driver conforme o chip.
- **WiFi / Bluetooth**: Intel, Broadcom, Atheros e Qualcomm têm formas de suporte diferentes; quando são necessários patches, OCLP, SIP, AMFI, argumentos de boot e bloqueios de kernel são ajustados em conjunto.
- **USB WiFi**: escolha o driver de terceiros correspondente.

::: warning WiFi e OCLP
Algumas placas Intel/Broadcom precisam de patch do OpenCore Legacy Patcher em sistemas novos. O assistente indica as dependências envolvidas, mas o patch em si precisa ser aplicado executando o OCLP no macOS.
:::

## Argumentos de boot e drivers UEFI

- **Argumentos de boot**: agrupados por finalidade (depuração, GPU, rede, gerenciamento de energia etc.), cada um com descrição.
- **Drivers UEFI**: OpenRuntime, OpenCanopy, áudio, sistemas de arquivos etc.; o recurso de temas exige a configuração correspondente do OpenCanopy.
- **Booter Quirks**: oferece soluções comuns para travamento em EB e também permite ajustar cada item manualmente.
- **Configuração de Kernel**: inclui correções como a desativação do gerenciamento de energia.

## Verificação antes de gerar

No rodapé do assistente você pode clicar em “Gerar EFI” diretamente ou em “Próximo: SSDT personalizado” para continuar. Independentemente da entrada, a geração final passa pelo mesmo fluxo de saída.

Antes de gerar, recomendamos confirmar:

- [ ] O codinome da plataforma e o modelo de SMBIOS correspondem ao macOS de destino;
- [ ] O esquema de iGPU/dGPU corresponde ao hardware real;
- [ ] O layout-id da placa de som corresponde aos conectores da placa-mãe;
- [ ] O WiFi/Bluetooth exige patch do OCLP;
- [ ] Os argumentos de boot mantêm apenas os itens necessários;
- [ ] O USB e o EDID já foram tratados.

## Próximos passos

- [SSDT personalizado](./ssdt.md): confirme os patches de plataforma e as tabelas ACPI extras.
- [Gerar bootloader](./generate.md): revise o resumo e gere a EFI.
