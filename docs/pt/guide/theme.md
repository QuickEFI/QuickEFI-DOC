# Temas

O gerenciamento de temas controla a aparência da interface de boot do OpenCore. O QuickEFI permite escolher temas já baixados, instalar temas do mercado e criar temas usando o GoldenGate como modelo.

## As três abas

### Escolher tema

- Gerencia os temas baixados e o GoldenGate integrado;
- Ao aplicar, grava o nome do tema em `PickerVariant` no `config.plist`;
- Ao exportar a EFI, o `Resources` do tema é sobreposto em `EFI/OC/Resources`.

### Mercado de temas

Obtém o índice a partir da URL da lista de temas em Preferências → “Fontes de recursos”:

1. Navegue pela lista de temas e veja a prévia, o autor, a versão e as tags;
2. Baixe o pacote do tema e valide pelo `sha256` do índice;
3. Se o download falhar, use os endereços alternativos de `mirrors`;
4. Depois de instalar, aplique em “Escolher tema”.

O formato do índice de temas está em [Fontes e formato do índice](../reference/index-format.md#indice-de-temas).

### Criar tema

Usando o GoldenGate como modelo, substitua um a um os ícones e os slots de áudio e de fonte:

- Os ícones ficam em `Resources/Image/<Vendor>/<Name>/` e aceitam `.icns` e `.png`;
- Opcionalmente, substitua `Resources/Font`, `Resources/Audio` e `Resources/Label`;
- Ao final, exporte um zip para distribuir por conta própria ou enviar ao índice de temas.

## Estrutura do pacote de tema

O zip do tema, depois de descompactado, precisa conter no mínimo:

```text
Resources/
└── Image/
    └── <Vendor>/
        └── <Name>/
            ├── *.icns
            └── *.png
```

Diretórios opcionais:

```text
Resources/
├── Font/
├── Audio/
└── Label/
```

O valor de `PickerVariant` é `Vendor\Name` e precisa ser coerente com a estrutura de diretórios.

## Aplicar e exportar

Depois de aplicar o tema:

- O `PickerVariant` do `config.plist` é definido com o valor correspondente;
- Ao exportar a EFI, os recursos do tema são copiados para `EFI/OC/Resources`;
- Se o OpenCanopy estiver ativado, a interface de boot usa o novo tema.

::: tip Faça backup do tema original
Antes de substituir `EFI/OC/Resources`, recomendamos guardar o diretório original; assim é possível reverter diretamente se faltarem ícones ou se a interface de boot apresentar problemas.
:::

## Perguntas frequentes

::: details O tema não tem efeito
Confirme que o `PickerVariant` corresponde ao nome do diretório do tema e verifique o driver OpenCanopy e a configuração `Misc/Boot/PickerMode`. Alguns temas também dependem dos arquivos de fonte em `Resources/Font`.
:::

::: details Faltam ícones
O pacote do tema pode trazer apenas parte dos ícones. Quando falta uma imagem, o OpenCore volta ao ícone padrão; reinstale o pacote completo do tema ou complete os arquivos em `Resources/Image`.
:::

::: details Falha na validação do download
O `sha256` do índice não corresponde ao arquivo, possivelmente porque o espelho não está sincronizado. Tente outro endereço de `mirrors` ou avise o mantenedor do índice para atualizar o valor de verificação.
:::
