# Montar partições

A página de montagem de partições serve para visualizar as partições ESP/EFI desta máquina e montá-las em uma letra de unidade temporária, facilitando conferir ou substituir a EFI.

## O que é possível fazer

- Listar as partições ESP/EFI dos discos desta máquina;
- Montar em uma letra de unidade temporária;
- Abrir diretamente o diretório montado;
- Desmontar ao terminar, liberando a letra de unidade.

## Passo a passo

1. Execute o QuickEFI como administrador;
2. Abra **Montar partições**;
3. Localize a partição ESP correspondente ao disco desejado e clique em montar;
4. Depois de montar, abra o diretório e confira a pasta `EFI`;
5. Ao terminar, clique em desmontar.

::: warning Requer permissões de administrador
Enumerar e montar a ESP exige permissões de administrador. Sem privilégios elevados, a lista pode ficar vazia ou os botões indisponíveis.
:::

## O que fazer depois de montar

- Ver o `EFI/BOOT` e o `EFI/OC` existentes;
- Fazer backup manual de todo o diretório `EFI`;
- Gravar na ESP com [Gerar bootloader](./generate.md);
- Fazer backup ou remover o `EFI/OC` com [Entradas de boot](./boot.md).

## Perguntas frequentes

::: details A partição ESP não aparece
Confirme que os privilégios foram elevados e verifique se o disco usa tabela de partições GPT/GUID. Alguns HDs externos USB ou discos atrás de controladoras RAID podem não ser enumerados.
:::

::: details Falha ao montar
Pode ser conflito de letra de unidade ou partição em uso por outro programa. Desmonte as montagens existentes, feche as janelas do Explorer e tente novamente.
:::

::: details O diretório continua aparecendo após desmontar
Desmontar apenas remove a letra de unidade; janelas já abertas podem continuar mostrando conteúdo em cache. Basta fechá-las.
:::
