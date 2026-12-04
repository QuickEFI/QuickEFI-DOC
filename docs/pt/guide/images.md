# Imagens de instalação

Esta seção cuida do download e da gravação da mídia de instalação do macOS e é dividida em duas páginas: “Download de imagens” e “Gravação de imagens”.

## Download de imagens

A página de imagens lista as versões principais do macOS, de Lion a Tahoe. Clique em uma versão principal para expandir as subversões; a subversão marcada como “mais recente” vem selecionada por padrão. Cada subversão oferece três tipos de fonte:

| Fonte | Conteúdo | Descrição |
| --- | --- | --- |
| Recuperação online (REC) | `com.apple.recovery.boot` | Chama o macrecovery para baixar da Apple e completa o restante pela internet durante a instalação |
| Pacote de instalação offline (PKG / DMG) | Pacote de instalação oficial da Apple | Baixado como está, sem qualquer conversão de formato |
| Versão de recuperação (RDR) | Volumes RAR | Baixa todos os volumes e extrai o `.rdr` |

O índice é obtido por padrão de `https://efires.opkg.cn/data/releases.json`; em caso de falha, tenta em sequência o GitHub raw, o cache local e o índice integrado. Em Preferências → “Fontes de recursos” é possível informar um índice próprio; deixe em branco para usar o padrão. O formato do índice está em [Fontes e formato do índice](../reference/index-format.md#indice-de-imagens).

::: tip Dependências
A recuperação online exige Python na máquina (para executar o `macrecovery.py` que acompanha o OpenCore); a extração da versão de recuperação exige 7-Zip, WinRAR ou `unar`.
:::

## Gravação de imagens

Os três tipos de mídia chegam ao pendrive de formas diferentes:

- **Recuperação online**: ao concluir o download, o aplicativo muda automaticamente para “Gravação de imagens”; em “Recuperação REC”, escolha a ESP do pendrive ou qualquer partição FAT32 para gravar (sem formatar). A EFI é gravada no mesmo pendrive pela página “Gerar bootloader”.
- **PKG offline**: ao concluir o download, em “Disco de instalação offline (PKG gravado como está)” escolha o pendrive e a EFI do OpenCore já gerada e clique em “Criar disco de instalação com duas partições”. O programa recria o GPT com duas partições (2 GB FAT32 + o restante em ExFAT), grava a EFI e o Recovery e copia o PKG como está para o ExFAT. No Windows não há conversão de PKG para DMG. Do Sonoma em diante, o Monterey Recovery é usado automaticamente como boot.
- **Versão de recuperação**: baixe e extraia o `.rdr`, mude para “Gravação de imagens”, escolha o pendrive e confirme a partição de origem (normalmente `1:1`); o R-Drive restaura o disco inteiro.
- **Arquivo local**: é possível arrastar `.dmg / .iso / .img / .cdr / .rdr` para gravar.

Antes de gravar é preciso digitar um texto de confirmação. Limitações de segurança:

- O disco do sistema é excluído da lista e não pode ser usado como destino;
- Gravar ou recriar partições apaga o disco inteiro, incluindo todas as partições;
- Não remova o pendrive durante a operação.

::: danger A gravação apaga todo o pendrive
Confirme que o dispositivo de destino não tem dados importantes. Escolher o disco errado pode apagar também um HD externo ou um disco de backup.
:::

## Diferenças por plataforma

| Operação | Windows | macOS | Linux |
| --- | --- | --- | --- |
| Gravação da recuperação online em partição | Suportada | Suportada | Não disponível no aplicativo |
| Disco de duas partições com PKG offline | Suportada (`diskpart`) | Não disponível; consulte os scripts do site de recursos | Não disponível; consulte os scripts do site de recursos |
| Gravação de DMG | Exige `dmg2img.exe` (diretório do programa ou PATH) | Usa o `hdiutil` do sistema | Não disponível no aplicativo |
| Gravação de ISO / CDR | Suportada | Suportada | Não disponível no aplicativo |
| Restauração RDR | Exige o R-Drive Image instalado (`r-driveimagecl.exe`) | Não disponível no aplicativo | Não disponível no aplicativo |

O parâmetro de partição de origem do RDR é `1:1` por padrão e pode ser ajustado conforme a imagem.

## O que fazer se o download falhar

- Verifique a rede e se `efires.opkg.cn` ou o endereço do índice próprio está acessível;
- Na página de imagens, clique em “Atualizar índice” para tentar novamente; offline, o índice integrado é usado;
- Se a recuperação online falhar, confirme que o Python está disponível e tente outra subversão (o serviço de recuperação da Apple para 10.7–10.12 pode estar indisponível);
- Se a extração da versão de recuperação falhar, confirme que o 7-Zip / WinRAR está instalado e que todos os volumes foram baixados por completo;
- Se precisar de aceleração do GitHub, configure o prefixo de aceleração nas preferências (afeta apenas as fontes de download compatíveis).
