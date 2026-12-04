# USB personalizado

O macOS impõe limites rígidos às portas USB. O objetivo da personalização de USB é gerar um mapeamento que contenha apenas as portas realmente disponíveis, restaurando o funcionamento de suspensão, hot-plug e alimentação USB.

A personalização de USB do QuickEFI é baseada no `UTBMap.kext` do USBToolBox; a lista de portas fica incorporada na própria página, sem janelas pop-up.

## Fluxo de operação

1. Entre em **USB personalizado** e clique para escanear os controladores e as portas desta máquina.
2. A primeira varredura leva cerca de **10–30 segundos**, período em que são listados os controladores XHCI e os dispositivos conectados a cada porta.
3. Marque as portas que você realmente usa e escolha o tipo de cada uma:

   | Tipo | Quando usar |
   | --- | --- |
   | USB2 | Interfaces que só suportam USB 2.0, ou receptores de teclado e mouse |
   | USB3 | Interfaces USB 3.x |
   | Type-C | Interfaces com encaixe reversível e modo alternado |
   | Interno | Dispositivos internos como Bluetooth, webcam e leitor de cartões |

4. É possível monitorar um dispositivo recém-conectado e localizar automaticamente a porta em que ele está; também é possível adicionar portas vazias manualmente.
5. Depois de confirmar, o `UTBMap.kext` é gerado e a ferramenta ativa automaticamente o USBToolBox + UTBMap.

## Quantidade de portas

Normalmente o macOS reconhece no máximo 15 portas por controlador. Uma interface USB3 ocupa ao mesmo tempo uma porta USB2 e uma porta USB3, então o número de interfaces realmente disponíveis costuma ser menor que o de conectores físicos. Recomendamos marcar apenas as portas que você realmente precisa:

- Mantenha os conectores traseiros e frontais de uso frequente;
- Bluetooth e webcam internos precisam ser mantidos;
- Interfaces sem uso podem ser desmarcadas, reduzindo o consumo de portas.

## Diferenças por plataforma

| Plataforma | Varredura local | Descrição |
| --- | --- | --- |
| Windows | Suportada | Usa as interfaces do sistema para enumerar controladores e portas |
| macOS | Sem varredura automática | É possível adicionar portas manualmente |
| Linux | Sem varredura automática | É possível adicionar portas manualmente |

:::: tip Personalizar USB em outro sistema
Se a máquina de destino tem Windows, rodar o QuickEFI diretamente no Windows é a forma mais precisa de escanear. Se a máquina de destino só tem macOS, você pode adicionar as portas manualmente ou fazer a varredura antes em um Windows PE / em outro disco com Windows.
::::

## Depois da geração

- O `UTBMap.kext` entra em `EFI/OC/Kexts` da EFI final;
- O `config.plist` ativa automaticamente o USBToolBox e o UTBMap e define os bloqueios de kernel correspondentes;
- Ao gerar a EFI novamente, vale o que está marcado no momento; portas desmarcadas não são mantidas.

## Perguntas frequentes

::: details Nenhum controlador é encontrado na varredura
Confirme que o aplicativo está sendo executado como administrador e verifique se a placa-mãe tem o controlador XHCI ativado. Algumas plataformas antigas têm EHCI e XHCI ao mesmo tempo, e cada um precisa ser tratado separadamente.
:::

::: details Bluetooth ou webcam param de funcionar
Dispositivos internos normalmente ficam no barramento USB e exigem que a porta correspondente seja definida como “Interno” e permaneça marcada. Desmarcar todas as portas internas deixa Bluetooth, webcam ou leitor de cartões indisponíveis.
:::

::: details O sistema acorda logo após suspender
Normalmente é uma porta interna identificada como dispositivo removível. Defina as portas internas, como Bluetooth e webcam, como “Interno” e verifique se alguma porta sem uso foi mapeada incorretamente.
:::
