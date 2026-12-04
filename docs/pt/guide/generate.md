# Gerar bootloader

Gerar bootloader é a saída de todo o fluxo. Ele reúne os resultados do assistente de configuração, do SSDT, do USB, do EDID e do tema e produz uma EFI pronta para uso.

## Verificação antes de gerar

Antes de clicar em gerar, recomendamos confirmar item por item:

- [ ] Plataforma, codinome da plataforma e modelo de SMBIOS correspondem ao macOS de destino;
- [ ] O esquema de iGPU/dGPU e os argumentos de boot correspondem ao hardware;
- [ ] O layout-id da placa de som corresponde aos conectores da placa-mãe;
- [ ] As dependências de OCLP para WiFi/Bluetooth são conhecidas;
- [ ] Os SSDT básicos estão completos e os SSDT extras não têm conflitos;
- [ ] O mapeamento de portas USB corresponde às interfaces reais;
- [ ] O EDID foi injetado caso seja necessário corrigir HDMI/DP;
- [ ] O tema e o `PickerVariant` estão como esperado.

A página mostra um resumo da configuração atual. Durante a geração são exibidos o progresso e o log; em caso de falha, a etapa específica é indicada.

## Gerar em uma pasta

Recomendado para o primeiro uso:

1. Escolha a pasta de saída;
2. Clique em gerar e aguarde a conclusão;
3. Abra a pasta de saída e confirme que `EFI/BOOT`, `EFI/OC`, `EFI/OC/Kexts`, `EFI/OC/ACPI` e `config.plist` existem;
4. Copie a EFI para a ESP de um pendrive reserva e valide o boot.

Gerar em uma pasta não exige permissões de administrador e não altera os discos desta máquina.

## Gravar na partição ESP

Gravar na ESP exige permissões de administrador. O fluxo normalmente é:

1. Escolha a partição ESP de destino (você pode usar antes a [montagem de partições](./mount.md) para confirmar);
2. Escolha “substituir após backup” ou “mesclar e substituir diretamente”;
3. Confirme a gravação;
4. Ao final, o `EFI/OC/config.plist` é validado.

Diferença entre as duas formas de substituição:

| Modo | Comportamento |
| --- | --- |
| Substituir após backup | Gera `EFI-backup-<timestamp>` na mesma partição e só então substitui `EFI/BOOT` e `EFI/OC` |
| Mesclar e substituir diretamente | Não cria backup e substitui diretamente `EFI/BOOT` e `EFI/OC` |

Em ambos os casos só `EFI/BOOT` e `EFI/OC` são substituídos; diretórios de outros fabricantes, como o da Microsoft, não são removidos. É por isso que o procedimento é seguro em máquinas com dois sistemas.

::: warning Gravar envolve riscos
Escolher a partição errada pode impedir o sistema atual de iniciar. Antes de gravar, confirme o disco e a partição de destino, mantenha um backup externo e garanta que a máquina tenha meios de recuperação disponíveis.
:::

## Validação e tratamento de falhas

Ao final da geração, o `EFI/OC/config.plist` é validado. Causas comuns de falha:

::: details Permissões insuficientes
Execute o QuickEFI novamente como administrador. Enumerar/montar a ESP, ler o ACPI e gravar no disco exigem privilégios elevados.
:::

::: details Espaço insuficiente na ESP
A ESP costuma ter apenas 100–300 MB. Limpe diretórios `EFI-backup-*` antigos ou remova Kexts/temas desnecessários e tente novamente.
:::

::: details Falha na validação do config.plist
Normalmente é um Kext, ACPI ou driver apontando para um arquivo inexistente. Volte à etapa correspondente, confira os itens marcados e gere novamente; consulte o log para localizar o arquivo ausente.
:::

::: details Não inicia após a gravação
Inicie primeiro com um pendrive reserva e confirme que a EFI em si funciona; depois verifique a ordem de boot da BIOS e o Secure Boot. Mantenha o `EFI-backup-*` para poder reverter.
:::

## Histórico

Cada geração bem-sucedida da EFI salva um snapshot da configuração, que você pode consultar, recarregar ou exportar novamente no [histórico](./history.md).

## Próximos passos

- Manutenção da ESP após a gravação: [Entradas de boot](./boot.md)
- Atualizar recursos depois da instalação: [Atualização de recursos](./resources.md)
- Se tiver problemas de boot: [Perguntas frequentes](./faq.md)
