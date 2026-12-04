---
title: Registro de alterações
description: Histórico de versões do QuickEFI e do upstream RapidEFI.
---

# Registro de alterações

> Esta página preserva o texto original do histórico do upstream RapidEFI; para as mudanças do QuickEFI desde o fork, consulte o [GitHub Releases](https://github.com/QuickEFI/QuickEFI/releases).


## RapidEFI-Pro-v5.0.0 (baseado no OpenCore v1.0.7) -- 2026-6-29

### Novos recursos

1. Adicionado suporte a plataformas antigas de 3ª geração e anteriores, além da capacidade de configurar a EFI automaticamente.

2. Adicionada a importação de dados de hardware de outra máquina: é possível arrastar ou selecionar um relatório de hardware e um diretório de tabelas ACPI, permitindo importar os dados da máquina de destino em outro computador e gerar a EFI automaticamente.

3. Adicionada a exibição categorizada dos itens de configuração: argumentos de boot, Kexts opcionais e ajustes opcionais são agrupados por finalidade, com a descrição correspondente de cada parâmetro e função, para localizar e escolher rapidamente.

4. Adicionada a personalização da configuração automática de EFI: antes de gerar a saída é possível ajustar a versão de macOS de destino, o SMBIOS, o ID de layout da placa de som, o Above 4G Decoding, o tipo de CPU, o tipo de plataforma e o esquema de SSDT. O tipo de CPU, o tipo de plataforma e as informações da plataforma são preenchidos por padrão conforme o resultado da detecção de hardware; em caso de detecção imprecisa ou hardware especial, também é possível ajustar manualmente, conciliando a eficiência da automação com a necessidade de configuração personalizada.

5. Adicionada uma função completa de personalização automática de SSDT, com cadeia de ferramentas SSDT integrada: escolhe patches de plataforma conforme as tabelas ACPI, gera SSDT personalizados e os mescla e grava automaticamente na EFI.

6. Adicionado o tratamento automático de dispositivos PCI incompatíveis: gera SSDT de bloqueio de dispositivos e, para as GPUs que precisam de falsificação, gera o patch SSDT de falsificação correspondente.

7. Adicionada a personalização dos conectores da iGPU Intel: permite configurar o conector, o número de índice, o Bus ID e o tipo de conector por Framebuffer, com esquemas de referência usuais.

8. Adicionados os ajustes de SMBIOS e suas descrições detalhadas: é possível consultar a faixa de macOS suportada por cada modelo, os esquemas de GPU adequados e as observações especiais.

9. Adicionada a configuração opcional de Booter Quirks, com vários esquemas de correção para travamento em EB e a possibilidade de ajustar manualmente cada Booter Quirk.

10. Adicionados os drivers e SSDT da linha Microsoft Surface, o ACPI Patch da HP e os patches recomendados SSDT-APIC para plataformas de servidor HEDT.

11. Adicionado o parâmetro `ctrsmt=full` de escalonamento entre núcleos P e E para CPUs de arquitetura híbrida.

12. Adicionada uma entrada independente para a ferramenta e o guia "SSDT personalizado", com explicações e referências por categoria para patches de plataforma, patches de placa de som, falsificação de GPU, bloqueio de dispositivos e patches de brilho.

### Melhorias

1. Melhorada a integração entre a versão de macOS e o modelo de SMBIOS: os modelos compatíveis são filtrados e recomendados conforme o macOS de destino, e ao trocar o SMBIOS a versão do sistema também é ajustada automaticamente para uma suportada.

2. Ampliado o escopo da configuração automática das informações de hardware, incluindo a configuração automática de CPU, marca, placa-mãe, iGPU, placa de rede integrada, controlador de armazenamento e dispositivos Bluetooth.

3. Melhorada a análise e a apresentação da compatibilidade de hardware, completando os avisos de compatibilidade de GPU, múltiplas GPUs, placa de rede, WiFi, Bluetooth, discos, NVMe e controladores de armazenamento.

4. Melhorada a detecção de plataformas AMD e as regras de configuração, incluindo o tratamento de compatibilidade de chipset da placa-mãe, NVMe, iGPU e plataformas AMD Legacy.

5. Melhorado o fluxo de personalização de SSDT: agora lê tabelas ACPI em Windows, macOS e Linux, e foram adicionadas recomendações de patches de plataforma, processamento em lote e um guia de personalização.

6. Melhorada a integração entre placas de rede sem fio e OCLP: quando o WiFi Intel, Broadcom ou Atheros precisa de patches, os drivers correspondentes, SIP, AMFI, os argumentos de boot e os bloqueios de kernel são tratados automaticamente; ao escolher WiFi Qualcomm, o driver Bluetooth correspondente é associado automaticamente.

7. Melhorada a integração de dependências entre drivers Kext: ao escolher uma combinação de drivers, os subdrivers e as dependências que precisam ser ativados em conjunto são adicionados automaticamente, reduzindo omissões e seleções duplicadas.

8. Melhorada a configuração avançada da iGPU Intel: a personalização de conectores permanece integrada à injeção de EDID, à tela preta em HDMI e às opções de correção de conectores.

9. Melhorada a configuração de placa de som e ACPI: permite escolher o ID de layout da placa de som e adiciona uma entrada para o HPET IRQ Patch.

10. Melhorado o fluxo de saída da configuração automática de EFI, com exibição do progresso e do log da geração, e a possibilidade de abrir diretamente o diretório da EFI ao final.

11. Melhorados o histórico e o fluxo de processamento de EFI, reduzindo a interferência de dados entre configurações diferentes e facilitando continuar a edição e gerar novamente.

12. Melhorada a integração do driver de frequência de CPU em plataformas Intel de 12ª geração ou superiores: ao escolher o modelo MacPro7,1, os drivers CPUFriend e CPUFriendDataProvider são recomendados automaticamente.


## RapidEFI-v4.1.0 (baseado no OpenCore v1.0.6) -- 2025-10-19

- 1.Observação importante: por questões de direitos autorais, os drivers NootedRed.kext e NootRX.kext foram removidos (usuários de iGPU AMD Ryzen precisam adicioná-los manualmente, muito importante!!!)
  
    - Se precisar de ajuda, consulte as [instruções de ajuda](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)

- 2.Atualizado para a versão de desenvolvimento mais recente do OC 1.0.6 (os kexts base da ferramenta também foram atualizados)

- 3.Adicionada a seção de configuração de dGPU, para localizar rapidamente os argumentos de boot e os Kexts opcionais exigidos por algumas GPUs

- 4.Adicionada a seção de configuração de Bluetooth, com os tipos de Bluetooth mais comuns (incluindo Bluetooth Qualcomm), permitindo configurar o driver de Bluetooth separadamente

- 5.Adicionado [Correções diversas] -> [Configuração UEFI], que corrige a interface de boot do OpenCore não ser exibida em algumas plataformas

- 6.Adicionado [Correções diversas] -> [Configuração de Kernel] -> opção de desativar o gerenciamento de energia, que corrige falhas de inicialização causadas pelo gerenciamento de energia em algumas plataformas

- 7.Adicionado [Driver WiFi] -> driver WiFi necessário para USB WiFi

- 8.Ajustada a categoria de drivers [Intel WiFi], com a opção itlwm.kext (voltada principalmente ao macOS Tahoe 26)

- 9.Ajustada a categoria de drivers [Broadcom WiFi], com suporte a placas sem fio Broadcom antigas como BCM4331 e BCM43224

- 10.Ajustado o driver [Qualcomm WiFi], que adiciona automaticamente o driver correspondente conforme a versão de macOS escolhida, com suporte de macOS Mojave 10.14 a macOS Sequoia 15

- 11.Adicionado o driver apfs_aligned.efi (adicionado automaticamente ao escolher a versão Tahoe 26), que corrige principalmente o erro de senha de login causado pela ativação automática do FileVault após a instalação do macOS Tahoe 26 em algumas plataformas

- 12.Seção de argumentos de boot: adicionados vários parâmetros comuns, ajustes de UI e exibição simultânea do parâmetro e da descrição de ajuda

- 13.Kexts opcionais: ajustes de UI e exibição simultânea do parâmetro e da descrição de ajuda do Kext
    
- 14.Seção de configuração de iGPU: melhoria no EDID do monitor, com injeção automática do EDID atual

- 15.Seção de placas-mãe especiais: adicionadas as opções de placas-mãe OEM B150 e B250

- 16.Adicionado o guia simplificado "macOS Tahoe 26"

- 17.Melhorias e correções de outros problemas conhecidos

## RapidEFI-v4.0.0 (baseado no OpenCore v1.0.5) -- 2025-7-19

- 1.Observação importante: por questões de direitos autorais, os drivers NootedRed.kext e NootRX.kext foram removidos (é preciso adicioná-los manualmente)!!!
  
    - Se precisar de ajuda, consulte as [instruções de ajuda](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)

- 2.Adaptado ao macOS Tahoe 26, OpenCore atualizado para a versão estável mais recente 1.0.5, Kexts atualizados em conjunto 
  
   - USBInjectAll-v1.0, adaptado ao macOS Tahoe 26

   - USBToolBox to 1.2.0, adaptado ao macOS Tahoe 26

- 3.Atualizada a base de consulta de layout-id do AppleALC 1.9.5

- 4.Corrigido o erro de cálculo de ID da iGPU de 10ª geração na versão Desktop

- 5.Melhorada a ferramenta de detecção de informações de hardware (hdinfo-v0.5.exe)
     - Suporta a detecção da grande maioria dos modelos de placa de som para Hackintosh e a detecção de incompatibilidade de alguns SSDs NVMe (incompatíveis são marcados em vermelho), além de obter o caminho ACPI e o caminho PCI de dispositivos PCI e o EDID do monitor.
     - Detecção e sugestões das configurações básicas de BIOS mais comuns em Hackintosh (Secure Boot, CSM, Resizable BAR, Above 4G Decoding, AHCI); quem precisar pode baixar separadamente        
- 6.Outras melhorias e correções


<img width="899" alt="edid" src="https://github.com/user-attachments/assets/9e2cc47c-b841-4d34-b4b0-bd036e2b418c" />

<img width="941" alt="hardware-1" src="https://github.com/user-attachments/assets/e2b6f730-47c0-403e-8bbe-d98d5a15cf76" />

## RapidEFI-v3.9.0 (baseado no OpenCore v1.0.4) -- 2025-3-30

- 1.Observação importante: por questões de direitos autorais, os drivers NootedRed.kext e NootRX.kext foram removidos (é preciso adicioná-los manualmente)!!!
  
    - Se precisar de ajuda, consulte as [instruções de ajuda](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
- 2.Adicionada uma interface de entrada de EDID do monitor, com possibilidade de digitar ou colar os dados de EDID em uma caixa de texto
- 3.Adicionada a seção "Ferramentas e guias" - "Patches OCLP-X", com um guia da versão modificada dedicada ao OCLP (com suporte a patches de WiFi Intel) 
    - Clique para acessar [OpenCore Legacy Patcher versão modificada por JeoJay](https://github.com/JeoJay127/OCLP-X/releases) e baixar o OpenCore-Patcher.pkg modificado
    
- 4.Base de dados de detecção de informações de hardware acompanhada e aprimorada, com melhor capacidade de identificar hardware diferente e maior precisão na detecção de compatibilidade de dispositivos, incluindo sugestões de Kext correspondente para placas de rede cabeadas
- 5.Melhorada a ferramenta de detecção de informações de hardware (hdinfo-v0.4.exe)
     - Suporta a detecção da grande maioria dos modelos de placa de som para Hackintosh e a detecção de incompatibilidade de alguns SSDs NVMe (incompatíveis são marcados em vermelho), além de obter o caminho ACPI e o caminho PCI de dispositivos PCI e o EDID do monitor.
     -  Detecção e sugestões das configurações básicas de BIOS mais comuns em Hackintosh (Secure Boot, CSM, Resizable BAR, Above 4G Decoding, AHCI); quem precisar pode baixar separadamente        
- 6.Outras melhorias e correções


<img width="899" alt="edid" src="https://github.com/user-attachments/assets/9e2cc47c-b841-4d34-b4b0-bd036e2b418c" />

<img width="941" alt="hardware-1" src="https://github.com/user-attachments/assets/e2b6f730-47c0-403e-8bbe-d98d5a15cf76" />


## RapidEFI-v3.8.0 (baseado no OpenCore v1.0.4) -- 2025-3-9

- 1.Observação importante: por questões de direitos autorais, os drivers NootedRed.kext e NootRX.kext foram removidos (é preciso adicioná-los manualmente)!!!
  
    - Se precisar de ajuda, consulte as [instruções de ajuda](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
- 2.Atualizado para a versão Release do OpenCore v1.0.4. Kexts atualizados em conjunto, base de layout do AppleALC atualizada
- 3.Melhorada a ferramenta de detecção de informações de hardware (hdinfo-v0.3.exe)
     - Suporta a detecção da grande maioria dos modelos de placa de som para Hackintosh e a detecção de incompatibilidade de alguns SSDs NVMe (incompatíveis são marcados em vermelho), além de obter o caminho ACPI e o caminho PCI de dispositivos PCI e o EDID do monitor.
     -  Detecção e sugestões das configurações básicas de BIOS mais comuns em Hackintosh (Secure Boot, CSM, Resizable BAR, Above 4G Decode, AHCI); quem precisar pode baixar separadamente        
- 4.Outras melhorias e correções

<img width="757" alt="hackinfo-1" src="https://github.com/user-attachments/assets/2220a11e-c51d-414d-8f95-8ccc70d2b4a4" />

<img width="796" alt="hackinfo-2" src="https://github.com/user-attachments/assets/ff6b7e68-216b-40ec-9071-7aaaa182790d" />

## RapidEFI-v3.7.0 (baseado no OpenCore v1.0.3) -- 2025-3-2

- 1.Observação importante: por questões de direitos autorais, os drivers NootedRed.kext e NootRX.kext foram removidos (é preciso adicioná-los manualmente)!!!
  
    - Se precisar de ajuda, consulte as [instruções de ajuda](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)

- 2.Melhorada a ferramenta de detecção de informações de hardware (hdinfo-v0.2.exe), com suporte a obter o caminho ACPI e o caminho PCI de dispositivos PCI e o EDID do monitor.
     Detecção e sugestões das configurações básicas de BIOS mais comuns em Hackintosh (Secure Boot, CSM, Resizable BAR, Above 4G Decode, AHCI); quem precisar pode baixar separadamente
- 3.Suporte à detecção da grande maioria dos modelos de placa de som para Hackintosh e à detecção de incompatibilidade de alguns SSDs NVMe (incompatíveis são marcados em vermelho)          
- 4.Ferramenta Rapid integra o hdinfo-v0.2.exe, utilitário de detecção de informações de hardware
- 5.Atualização de alguns kexts e correções de problemas
- 6.Outras melhorias e correções

<img width="757" alt="hackinfo-1" src="https://github.com/user-attachments/assets/2220a11e-c51d-414d-8f95-8ccc70d2b4a4" />

<img width="796" alt="hackinfo-2" src="https://github.com/user-attachments/assets/ff6b7e68-216b-40ec-9071-7aaaa182790d" />


## RapidEFI-v3.6.0 (baseado no OpenCore v1.0.3) -- 2025-1-27

- 1.Observação importante: por questões de direitos autorais, os drivers NootedRed.kext e NootRX.kext foram removidos (é preciso adicioná-los manualmente)!!!
  
    - Se precisar de ajuda, consulte as [instruções de ajuda](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
  
- 2.Adicionado patch ACPI para corrigir conflito de IRQ da placa de som (sem precisar do conjunto SSDT-HPET e de seus patches)

- 3.Desvinculado o AMFIPass.kext do argumento de boot amfi=0x80; o AMFIPass.kext não é mais adicionado por padrão, consulte a descrição detalhada em [Kext opcional]

- 4.Corrigido o problema de os argumentos de boot amfi=0x80 e ipc_control_port_options=0 não terem efeito ao desmarcar

- 5.Corrigido o erro de preenchimento do platform id na falsificação da iGPU HD530 de 6ª geração para HD620

- 6.Melhorada a detecção de informações de hardware, com suporte a obter o caminho ACPI e o caminho PCI de dispositivos PCI e o EDID do monitor (atualmente extraída como um utilitário separado de detecção de hardware, ainda não integrada à ferramenta RapidEFI)

- 7.Outras melhorias e correções

## RapidEFI-v3.5.0 (baseado no OpenCore v1.0.3) -- 2024-12-15

- 1.Observação importante: por questões de direitos autorais, os drivers NootedRed.kext e NootRX.kext foram removidos (é preciso adicioná-los manualmente)!!!
  
    - Se precisar de ajuda, consulte as [instruções de ajuda](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
  
- 2.Corrigida a perda do ID de falsificação de CPU ao gerar novamente a EFI em [Processar EFI]

- 3.Adicionado suporte à plataforma Intel Arrow Lake de 15ª geração (Ultra)
   
  - É altamente recomendável usar o SSDTTime para extrair e personalizar (RTCAWAC, EC, USBX, PLUG, SBUS) e substituir todos os SSDT predefinidos no diretório ACPI da EFI gerada pela ferramenta !!!

- 4.Outras melhorias e correções


## RapidEFI-v3.4.0 (baseado no OpenCore v1.0.3) -- 2024-12-8

- 1.Observação importante: por questões de direitos autorais, os drivers NootedRed.kext e NootRX.kext foram removidos (é preciso adicioná-los manualmente)!!!
  
    - Se precisar de ajuda, consulte as [instruções de ajuda](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
  
- 2.OpenCore atualizado para a versão mais recente 1.0.3, Kexts atualizados em conjunto

- 3.Atualizada a base de consulta de layout-id do AppleALC 1.9.3

- 4.Outras melhorias e correções

## RapidEFI-v3.3.0 (baseado no OpenCore v1.0.2) -- 2024-11-18

- 1.Observação importante: por questões de direitos autorais, os drivers NootedRed.kext e NootRX.kext foram removidos (é preciso adicioná-los manualmente)!!!
  
    - Se precisar de ajuda, consulte as [instruções de ajuda](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
  
- 2.Corrigido o travamento ou a saída lenta ao fechar o programa na versão para Windows

- 3.Corrigida a ausência do binário de alguns Kexts

 - 4.Outras melhorias e correções

## RapidEFI-v3.2.0 (baseado no OpenCore v1.0.2) -- 2024-11-5

- 1.Observação importante: por questões de direitos autorais, os drivers NootedRed.kext e NootRX.kext foram removidos (é preciso adicioná-los manualmente)!!!

- 2.Atualizada a base de consulta de layout-id do AppleALC 1.9.2 (AppleALC 1.9.3 exclusivo para AMD Ryzen, com correção de problemas de placa de som)

- 3.Adicionado suporte a WiFi Intel no sistema Sequoia 15 (após marcar, basta entrar no sistema, aplicar o patch com a versão 2.1.x dedicada a Intel do OCLP e reiniciar)

- 4.Conforme a evolução do driver NootRX pelo autor, melhorada a lógica de adição desse driver: ao marcá-lo, o WhateverGreen.kext não é mais adicionado por padrão

- 5.Ao escolher o modelo MacPro7,1 com uma GPU AMD Navi compatível nativa, é possível remover o driver WhateverGreen.kext para reduzir problemas de tela preta

- 6.Pacote de tema reduzido (o pacote compactado da EFI com o pacote de tema caiu para cerca de 6M)

 - 7.Outras melhorias e correções


## RapidEFI-v3.1.0 (baseado no OpenCore v1.0.1) -- 2024-9-1

- 1.Observação importante: por questões de direitos autorais, os drivers NootedRed.kext e NootRX.kext foram removidos (é preciso adicioná-los manualmente)!!!

- 2.Atualizada a base de consulta de layout-id do AppleALC 1.9.1

- 3.Correção de problemas conhecidos

   - Corrigida a configuração do driver BrcmBluetoothInjector.kext necessário para placas sem fio Broadcom no sistema BigSur 11
   - Corrigido o problema de configuração de hfs em processadores Celeron ou Pentium
   - Outras melhorias e correções

## RapidEFI-v3.0.0 (baseado no OpenCore v1.0.1, versão mais recente na época) -- 2024-8-13

- 1.Observação importante: por questões de direitos autorais, os drivers NootedRed.kext e NootRX.kext foram removidos (é preciso adicioná-los manualmente)!!!

- 2.Processar EFI - função de editar novamente a EFI
   
   - Editar novamente a EFI por meio de marcações gráficas simples

- 3.Histórico - gera um registro de histórico a cada geração de EFI

   - É possível editar novamente, renomear, anotar ou exportar a partir do histórico

- 4.UI totalmente reformulada
  
  - Suporte ao modo escuro

  - Suporte à troca da cor do tema dentro do aplicativo

  - Suporte à troca da fonte dentro do aplicativo

- 5.Correção de problemas conhecidos

## RapidEFI-v2.3.0 (baseado no OpenCore v1.0.0) -- 2024-6-25

- 1.Observação importante: por questões de direitos autorais, os drivers NootedRed.kext e NootRX.kext foram removidos, e todas as funções relacionadas a eles também

- 2.Atualizado o suporte ao macOS Sequoia 15

- 3.Atualização de drivers Kext

   - Lilu.kext versão 1.6.8, com suporte ao macOS Sequoia 15 (sem precisar adicionar o argumento -lilubetaall)

   - Intel WiFi atualizado para a versão estável 2.3
   
   - AppleIGC atualizado, com suporte ao macOS Sequoia 15

- 4.Patch vanilla para AMD atualizado, já com suporte ao macOS Sequoia 15

- 5.Correção de problemas conhecidos


## RapidEFI-v2.2.0 (baseado no OpenCore v1.0.0) -- 2024-5-17

- 1.OpenCore atualizado para a versão estável 1.0.0

- 2.Ajuste no driver Intel WiFi: o driver é adicionado conforme a versão do macOS (vários drivers WiFi não são mais incluídos por padrão, reduzindo o tamanho)

- 3.Seção de marcas: adicionada Chrome (atenção especial aos ChromeBooks, marcação altamente recomendada)

- 4.Atualizada a tabela de layout-id mais recente do AppleALC (2024-05-10 v1.9.0)


## RapidEFI-v2.1.0 (baseado no OpenCore v1.0.0) -- 2024-5-5

- 1.A pasta EFI é gerada diretamente, sem compactar em ZIP por padrão (a geração da EFI ficou mais de 100% mais rápida, levando em geral cerca de 3s, com ganho especialmente visível em computadores antigos)

- 2.Atualizada a tabela de layout-id mais recente do AppleALC

- 3.Adicionados argumentos de boot de framebuffer que a iGPU Ice Lake de 10ª geração pode precisar

- 4.Adicionados conectores avançados de iGPU

    - Principalmente para iGPUs de 6ª a 10ª geração, com mais parâmetros necessários ou opcionais

    - Para placas-mãe da série 400 ou anteriores com iGPU de 8ª a 10ª geração, parâmetros para evitar tela preta no conector HDMI da iGPU

    - Para placas-mãe da série 500 com iGPU de 10ª geração, parâmetros adicionais de injeção de EDID (é preciso injetar o EDID do seu monitor para corrigir a tela preta no conector HDMI)

- 5.Correção de problemas conhecidos

     - Corrigida a falsificação de CPU em Pentium e Celeron de 4ª geração 

     - Adicionado o ID de falsificação necessário para a CPU U62 de arquitetura Comet Lake de 10ª geração 

     - Corrigido o problema de drivers duplicados do mesmo tipo em [drivers para notebook]



## RapidEFI-v2.0.0 (baseado no OpenCore v0.9.9)  -- 2024-3-16

- 1.Atualizado para a versão OpenCore 0.9.9

- 2.Adicionada a detecção de informações de hardware, para referência

- 3.Driver WiFi Intel atualizado para a versão mais recente 14.4, compatível também com versões anteriores do sistema. Como drivers para sistemas antigos são incluídos ao mesmo tempo, o tamanho da EFI aumenta muito após adicionar o driver Intel! 

- 4.Driver WiFi Broadcom atualizado com suporte à versão mais recente 14.4 (observe que, em qualquer sistema 14.x, o WiFi Broadcom só funciona normalmente com patch do OCLP)

## RapidEFI-v1.3.0 (baseado no OpenCore v0.9.8)  -- 2024-2-6

- 1.Baseado na versão OpenCore 0.9.8
