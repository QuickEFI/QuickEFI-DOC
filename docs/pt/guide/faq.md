# Perguntas frequentes

O aplicativo inclui **44 perguntas e respostas em 9 categorias**, com busca e expansão de todas, cobrindo instalação, BIOS, GPU/EDID, placa de rede, USB, SSDT, OCLP, imagens e o fluxo deste software. Esta página lista as categorias mais comuns; o conteúdo completo está em “Perguntas frequentes” dentro do aplicativo.

## Antes da instalação

::: details Que configurações de BIOS são necessárias?
Secure Boot desativado, CSM desativado, UEFI only, SATA=AHCI, Above 4G Decoding ativado, Fast Boot desativado. Plataformas antigas ou algumas GPUs AMD podem exigir o CSM ativado; siga os avisos da página de informações de hardware.
:::

::: details Meu hardware é compatível?
Veja primeiro os avisos de compatibilidade na página de [informações de hardware](./hardware.md). Verde normalmente indica que funciona, amarelo indica necessidade de drivers ou patches extras e vermelho indica incompatibilidade. Os avisos são apenas um apoio à decisão e não garantem que o boot vai funcionar.
:::

::: details Qual versão de macOS devo escolher?
Dê preferência a uma versão para a qual o seu hardware já tenha um esquema maduro. Sistemas novos podem piorar o suporte a GPUs e placas de rede antigas; plataformas antigas também não precisam perseguir as versões mais novas sem necessidade. O assistente de configuração filtra as versões disponíveis conforme a plataforma e o modelo.
:::

## Boot e OpenCore

::: details Não aparece o menu do OpenCore ao ligar
Confirme que o disco com o OpenCore está em primeiro lugar na ordem de boot da BIOS, que o Secure Boot está desativado e que existe `EFI/BOOT/BOOTx64.efi` na ESP. Você também pode selecionar o disco manualmente no menu de boot da BIOS.
:::

::: details Travou em EB ou no símbolo de proibido
Verifique primeiro os argumentos de boot e os Booter Quirks. O assistente de configuração oferece soluções comuns para travamento em EB; confirme também se a versão dos Kexts corresponde ao macOS de destino. Recomendamos mudar um único item por vez.
:::

::: details Não inicia depois de alterar a configuração
Use o [histórico](./history.md) para carregar a última configuração funcional ou inicie com um pendrive reserva e restaure o `EFI-backup-*`. Não continue substituindo a ESP repetidamente em uma máquina que não inicia.
:::

## GPU e vídeo

::: details Tela preta em HDMI/DP
É comum quando os conectores da iGPU Intel não estão mapeados corretamente. Injete o EDID do monitor em [EDID personalizado](./edid.md) e confira a configuração dos conectores do framebuffer. Na saída da dGPU normalmente não é necessário injetar EDID na iGPU.
:::

::: details A iGPU não tem aceleração de hardware
Confirme se o codinome da plataforma, o modelo da iGPU e o esquema de framebuffer correspondem; alguns sistemas novos exigem root patch do OCLP para recuperar a aceleração de iGPUs antigas. Plataformas sem iGPU desativam as opções relacionadas.
:::

## Rede

::: details O WiFi não funciona
Intel, Broadcom, Atheros e Qualcomm têm formas de suporte diferentes. Quando são necessários patches, o assistente de configuração ajusta OCLP, SIP, AMFI e argumentos de boot em conjunto; o patch em si precisa ser aplicado executando o OCLP no macOS. Veja [Patches do OCLP](./oclp.md).
:::

::: details O Bluetooth não funciona
O Bluetooth normalmente fica em uma porta USB interna. Confirme em [USB personalizado](./usb.md) que a porta correspondente está definida como “Interno” e permanece marcada, e verifique se o Kext de Bluetooth corresponde ao mapeamento de portas USB.
:::

## USB e periféricos

::: details Parte das portas USB não funciona
Escaneie novamente e marque as portas que você realmente usa, lembrando que uma interface USB3 ocupa ao mesmo tempo uma porta USB2 e uma porta USB3. Normalmente o macOS reconhece no máximo 15 portas por controlador; se houver portas demais, é preciso enxugar.
:::

::: details O sistema acorda logo após suspender
Defina as portas internas, como Bluetooth e webcam, como “Interno” e remova o mapeamento de portas sem uso. Verifique também configurações relacionadas à suspensão, como `USBWakeFixup`.
:::

## Imagens e discos

::: details Falha ao gravar o pendrive
Confirme que o pendrive não está em uso por outro programa, que o disco de destino tem capacidade suficiente e que o aplicativo está sendo executado como administrador. No Windows, gravar DMG exige `dmg2img.exe`; para RDR é preciso instalar o R-Drive Image. Veja [Imagens de instalação](./images.md).
:::

::: details O Windows desapareceu após gravar na ESP
O QuickEFI substitui apenas `EFI/BOOT` e `EFI/OC` e não remove `EFI/Microsoft`. Se a entrada de boot do Windows desaparecer, selecione o Windows manualmente no menu de boot da BIOS ou recrie a entrada com a reparação de inicialização do Windows. Veja [Entradas de boot](./boot.md).
:::

## Outros

::: details Gerar a EFI exige permissões de administrador?
Gerar em uma pasta não exige; gravar na ESP, enumerar/montar partições e ler as tabelas ACPI da máquina exigem permissões de administrador. Sem privilégios elevados, os botões correspondentes exibem um aviso.
:::

::: details Por que não é possível garantir sucesso na primeira tentativa?
O Hackintosh é muito influenciado pela versão específica do hardware, pela BIOS, pelo firmware e pela versão do sistema. O QuickEFI oferece um ponto de partida verificável e reversível, que ainda precisa ser validado e ajustado na máquina real.
:::
