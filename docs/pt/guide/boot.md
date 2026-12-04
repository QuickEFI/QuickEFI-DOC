# Entradas de boot

A página de entradas de boot serve para manter a EFI da ESP já montada e ajustar a ordem de boot da UEFI.

## Inspecionar a EFI

Depois de montar a ESP, a página lista a estrutura do diretório `EFI`:

- `EFI/BOOT/BOOTx64.efi`: entrada de boot padrão;
- `EFI/OC/`: configuração, drivers, ACPI e recursos do OpenCore;
- `EFI/Microsoft/`: diretório de boot do Windows (se existir).

Você pode abrir o diretório na própria página ou fazer backup de todo o diretório `EFI`.

## Backup e remoção do EFI/OC

- **Backup**: copia o `EFI/OC` atual para um local escolhido ou gera um backup com timestamp;
- **Remoção**: remove o `EFI/OC`, usado para limpar uma configuração corrompida.

::: danger Faça backup antes de remover
Depois de remover o `EFI/OC`, o OpenCore não conseguirá iniciar. Garanta que você tem um backup recuperável ou um pendrive inicializável.
:::

## Entradas de boot UEFI

No Windows, as entradas de boot UEFI são listadas via `bcdedit`, e é possível definir o OpenCore como preferencial:

1. Abra **Entradas de boot**;
2. Veja a lista atual de entradas de boot;
3. Selecione a entrada que contém o OpenCore e defina como preferencial;
4. Reinicie para validar.

Você também pode usar diretamente o `bcdedit /enum firmware` do Windows para ver as entradas originais. Os nomes das entradas variam conforme a placa-mãe e normalmente contêm `OpenCore`, `EFI` ou o modelo do disco.

## Atenção com dois sistemas

- Substitua apenas `EFI/BOOT` e `EFI/OC`; não remova `EFI/Microsoft`;
- Se a entrada de boot do Windows desaparecer, execute a reparação de inicialização no Windows ou recrie a entrada de boot UEFI;
- Depois de ajustar a ordem de boot, se o OpenCore não iniciar, selecione o Windows temporariamente no menu de boot da BIOS.

## Páginas relacionadas

- [Montar partições](./mount.md): monte a ESP primeiro.
- [Gerar bootloader](./generate.md): grave a EFI novamente.
- [Perguntas frequentes](./faq.md): diagnóstico de entradas de boot e de boot.
