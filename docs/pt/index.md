---
layout: home

hero:
  name: QuickEFI
  text: Criar o boot do Hackintosh, sem complicação
  tagline: Crie os arquivos de boot do Hackintosh em poucos minutos e ajuste ao seu hardware.
  image:
    src: /logo.svg
    alt: QuickEFI
features:
  - icon:
      src: /icons/cpu.svg
    title: Detecção de hardware
    details: Lê a CPU, a placa-mãe, a GPU, a placa de som, a placa de rede, o Bluetooth, os discos e o monitor, apresenta avisos de compatibilidade com o macOS e também permite importar relatórios de hardware de outras máquinas.
    link: /pt/guide/hardware
    linkText: Ver informações de hardware
  - icon:
      src: /icons/sliders.svg
    title: Assistente de configuração
    details: Recomenda modelos e drivers conforme a plataforma, o codinome da plataforma e a versão do macOS; o modo simplificado já basta e o modo avançado permite editar todos os campos.
    link: /pt/guide/wizard
    linkText: Abrir o assistente de configuração
  - icon:
      src: /icons/file-code.svg
    title: SSDT personalizado
    details: Os patches básicos são recalculados automaticamente conforme a plataforma; permite extrair as tabelas ACPI da máquina, importar tabelas predefinidas e AML local e reunir tudo na EFI final.
    link: /pt/guide/ssdt
    linkText: Conhecer os SSDT
  - icon:
      src: /icons/usb.svg
    title: USB e EDID
    details: Marque as portas USB na própria página e gere o UTBMap.kext; injete o EDID do monitor por conector para corrigir a tela preta em HDMI/DP.
    link: /pt/guide/usb
    linkText: Personalizar USB
  - icon:
      src: /icons/display.svg
    title: Gerenciamento de temas
    details: Instale temas verificados por sha256 a partir do mercado de temas ou crie sua própria interface de boot do OpenCore usando o GoldenGate como modelo.
    link: /pt/guide/theme
    linkText: Gerenciar temas
  - icon:
      src: /icons/package.svg
    title: Utilitários
    details: Download e gravação de imagens, fontes de patches do OCLP, atualização de recursos do OpenCore/Kext, montagem da ESP, backup da EFI e gerenciamento de entradas de boot UEFI.
    link: /pt/guide/images
    linkText: Explorar os utilitários
---

## Três passos para criar o boot

<div class="home-steps">
  <a class="home-step" href="./guide/quick-start">
    <strong>1. Prepare</strong>
    <span>Confirme as configurações da BIOS e a versão de macOS desejada e baixe o pacote de instalação da sua plataforma.</span>
  </a>
  <a class="home-step" href="./guide/workflow">
    <strong>2. Configure</strong>
    <span>Identifique o hardware e escolha com o assistente a plataforma, o modelo, os drivers, o SSDT, o USB e o EDID.</span>
  </a>
  <a class="home-step" href="./guide/generate">
    <strong>3. Gere</strong>
    <span>Primeiro gere a saída em uma pasta para validar; depois de confirmar, faça backup e grave na partição ESP.</span>
  </a>
</div>

## Como o QuickEFI funciona

- **Prioridade ao modo offline**: a detecção de hardware, a geração da configuração e o processamento de SSDT/EDID acontecem na própria máquina, sem enviar informações do hardware.
- **Processo verificável**: em cada etapa você vê a configuração, os drivers e os patches que serão gravados, com um resumo completo antes de gerar.
- **Resultado reversível**: antes de gravar na ESP é possível fazer backup em `EFI-backup-<timestamp>`, e o histórico guarda um snapshot da configuração de cada geração.
- **Acompanha o upstream**: segue as regras de configuração do RapidEFI e o fluxo recomendado pelo OpenCore/Dortania, além de atualizar continuamente os recursos do OpenCore e dos Kexts.
- **Código aberto e gratuito**: distribuído sob a AGPL-3.0, sem anúncios e sem compras dentro do aplicativo.

::: warning Faça backup primeiro
O QuickEFI não garante que todo hardware inicie o macOS de primeira. O resultado gerado é apenas um ponto de partida verificável: mantenha uma EFI recuperável e a mídia de instalação, e faça backup dos dados importantes antes de gravar no disco.
:::
