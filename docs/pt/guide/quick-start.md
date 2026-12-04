# Início rápido

Esta página ajuda você a preparar o QuickEFI, confirmar as configurações da BIOS e gerar a primeira EFI em dez minutos.

## Requisitos do sistema

| Plataforma | Suporte | Descrição |
| --- | --- | --- |
| Windows 10/11 x64 | Alvo principal, validação mais completa | Suporta varredura de hardware, montagem da ESP, gravação de imagens e gerenciamento de entradas de boot UEFI |
| macOS | Disponível | Algumas operações exclusivas do Windows ficam ocultas ou exibem um aviso, conforme a plataforma |
| Linux | Disponível | O aplicativo não oferece gravação de imagens; as operações de partição não foram totalmente validadas |

Para compilar a partir do código-fonte você precisa do Flutter 3.41.x (a CI fixa a 3.41.9); veja [Compilar a partir do código-fonte](../reference/build.md).

## Download

- [Versão mais recente](https://github.com/QuickEFI/QuickEFI/releases/latest)
- Windows: `QuickEFI-Windows-x64.zip`
- macOS: `QuickEFI-macOS-universal.zip`
- Linux: `QuickEFI-Linux-x64.tar.gz`

No Windows, basta descompactar e executar `quickefi.exe`. Se aparecer um aviso de bibliotecas de execução ausentes, coloque o diretório `dll` do pacote de distribuição (`msvcp140.dll`, `vcruntime140.dll`, `vcruntime140_1.dll`) na mesma pasta do programa ou instale o Microsoft Visual C++ Redistributable.

## Antes da primeira inicialização

### 1. Verifique a BIOS

Recomendamos confirmar as configurações a seguir; os nomes podem variar um pouco conforme a placa-mãe:

- **Secure Boot**: desativado
- **CSM / Módulo de suporte à compatibilidade**: desativado (algumas plataformas antigas ou GPUs específicas exigem a ativação; veja abaixo)
- **Modo de boot**: UEFI only
- **Modo SATA**: AHCI
- **Above 4G Decoding**: ativado
- **Fast Boot**: desativado

Plataformas antigas (4ª geração e anteriores) ou algumas GPUs da série RX 400/500 podem exigir o CSM ativado; caso contrário, a tela pode apresentar artefatos ou o sistema pode não iniciar. A página de informações de hardware mostra avisos para a plataforma e a GPU atuais, que você pode avaliar junto com o [assistente de configuração](./wizard.md).

### 2. Prepare a mídia de instalação

Baixe uma imagem de macOS em “Imagens de instalação” e grave em um pendrive, ou use uma mídia de instalação que você já tenha. A gravação da imagem apaga o disco inteiro, então confirme antes o dispositivo de destino. Veja [Imagens de instalação](./images.md).

### 3. Prepare uma EFI recuperável

Se esta máquina já tem uma EFI funcional, faça primeiro um backup em um pendrive ou em outra partição. Ao gravar na ESP, o QuickEFI permite escolher “substituir após backup”, mas um backup externo adicional é mais seguro.

## Execução e permissões

- A detecção de hardware não exige permissões de administrador.
- As operações a seguir exigem executar o aplicativo como administrador: enumerar/montar a ESP, gravar no disco e ler as tabelas ACPI da máquina.
- Sem privilégios elevados, os botões correspondentes exibem um aviso e não falham silenciosamente.

## Gere a primeira EFI

1. Abra **Informações de hardware** e confirme os resultados da detecção de CPU, placa-mãe, GPU e placa de rede. Se a EFI for para esta máquina, clique primeiro em “Atualizar informações de hardware”.
2. Entre em **Assistente de configuração** e escolha, na ordem, a plataforma de CPU, o tipo de plataforma, o codinome da plataforma, a versão de macOS e o modelo de SMBIOS.
3. Ajuste conforme necessário a iGPU/dGPU, a placa de som, a placa de rede, o WiFi/OCLP, os argumentos de boot e os drivers UEFI.
4. Entre em **SSDT personalizado** e confirme os patches básicos; se preciso, extraia ou adicione SSDT extras.
5. Se precisar personalizar o USB, entre em **USB personalizado**, escaneie e marque as portas que você realmente usa.
6. Entre em **Gerar bootloader**, revise o resumo e **gere primeiro em uma pasta**.
7. Teste o boot com um pendrive reserva; depois de confirmar que consegue entrar no instalador ou no sistema, considere gravar na ESP.

::: warning Valide antes de gravar
Na primeira geração, não substitua diretamente a ESP desta máquina. Gere em uma pasta e valide com um pendrive reserva ou outro disco; depois de confirmar, grave.
:::

## Próximos passos

- Entenda a função de cada etapa: [Fluxo completo](./workflow.md)
- Confirme o hardware e a compatibilidade: [Informações de hardware](./hardware.md)
- Se tiver problemas: [Perguntas frequentes](./faq.md)
- Execute a partir do código-fonte: [Compilar a partir do código-fonte](../reference/build.md)
