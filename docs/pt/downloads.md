---
title: Baixar o QuickEFI
description: Baixe o QuickEFI para Windows, macOS e Linux, com requisitos do sistema e passos de instalação.
---

# Baixar o QuickEFI

O QuickEFI é uma ferramenta gratuita e offline para configurar o bootloader OpenCore. Os pacotes para desktop são compilados do código-fonte pelo GitHub Actions e não incluem imagens de instalação do macOS.

## Versão estável

As versões oficiais são publicadas no GitHub Releases. Escolha o arquivo da sua plataforma:

| Plataforma | Arquitetura | Arquivo | Download |
| --- | --- | --- | --- |
| Windows | x64 | `QuickEFI-Windows-x64.zip` | [Baixar](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-Windows-x64.zip) |
| macOS | Universal (Intel / Apple Silicon) | `QuickEFI-macOS-universal.zip` | [Baixar](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-macOS-universal.zip) |
| Linux | x64 | `QuickEFI-Linux-x64.tar.gz` | [Baixar](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-Linux-x64.tar.gz) |

> Os links diretos apontam para a versão estável mais recente. Se retornarem 404, escolha a compilação manualmente em [Releases](https://github.com/QuickEFI/QuickEFI/releases).

## Versões beta

Cada envio para o branch main recompila a versão `beta`. Ela contém as alterações mais recentes e pode ser instável; volte para a versão estável antes de relatar um problema.

[Baixar a versão beta](https://github.com/QuickEFI/QuickEFI/releases/tag/beta)

## Requisitos do sistema

- **Windows**: Windows 10 1809 ou mais recente, ou Windows 11, x64.
- **macOS**: macOS 10.15 Catalina ou mais recente, Intel e Apple Silicon.
- **Linux**: desktop x64 com GTK 3 (pré-instalado na maioria das distribuições).
- É necessário espaço extra em disco para gerar as pastas EFI, baixar imagens e gravar unidades USB.

::: info Diferenças entre plataformas
O Windows é a plataforma mais testada. macOS e Linux permitem configurar e gerar EFI, mas operações de partição e a varredura de portas USB não foram totalmente validadas em hardware real. Para trabalhar com a ESP, gravar USB ou verificar portas locais, use o Windows.
:::

## Instalação

### Windows

1. Descompacte `QuickEFI-Windows-x64.zip`.
2. Execute `quickefi.exe`. Se o SmartScreen aparecer no primeiro início, escolha «Mais informações → Executar mesmo assim».

### macOS

1. Descompacte `QuickEFI-macOS-universal.zip` e arraste `QuickEFI.app` para Aplicativos.
2. Se o Gatekeeper bloquear o primeiro início, clique com o botão direito no app e escolha «Abrir», ou permita em «Ajustes do Sistema → Privacidade e Segurança».

### Linux

```bash
mkdir QuickEFI
tar -xzf QuickEFI-Linux-x64.tar.gz -C QuickEFI
cd QuickEFI
./quickefi
```

## Depois de baixar

- Os nomes dos arquivos devem corresponder à tabela; o pacote não deve conter executáveis extras.
- A página da versão lista o commit e o número da compilação, que podem ser comparados com a versão exibida em «Sobre» no aplicativo.
- Se você baixou de um espelho de terceiros, considere o artefato do GitHub Releases como referência.

## Também precisa de uma imagem de instalação do macOS?

O QuickEFI gera apenas pastas EFI e não fornece instaladores do macOS. Links diretos, guias de gravação e conversão DMG/ISO/CDR estão em [Imagens](https://efires.opkg.cn/downloads).

Para compilar ou auditar o código, consulte [Compilar do código-fonte](/pt/reference/build).
