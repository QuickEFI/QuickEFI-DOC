# SSDT personalizado

Os SSDT servem para cobrir diferenças de plataforma que o OpenCore não consegue tratar automaticamente, como gerenciamento de energia da CPU, propriedades de energia USB, bloqueio de dispositivos e falsificação de GPU. O QuickEFI organiza os SSDT em três origens, todas reunidas na EFI final.

## As três abas

### SSDT básicos

Patches anexados automaticamente pela plataforma, mais opções agrupadas por plataforma:

- Patches genéricos de plataforma (como `SSDT-PLUG`, `SSDT-EC-USBX`, `SSDT-AWAC` etc.);
- Opções agrupadas por plataforma de CPU, chipset ou tipo de dispositivo;
- Cada item tem descrição de uso e indicação das plataformas aplicáveis.

Ao trocar de plataforma, a lista é recalculada para a nova plataforma, mantendo as marcações ainda válidas.

### Extrair SSDT

Para tratar as tabelas ACPI desta máquina ou da máquina de destino:

1. Exporte as tabelas ACPI desta máquina ou selecione um diretório ACPI existente;
2. A ferramenta lista `SSDT*.aml` / `.dat`;
3. É possível descompilar para conferir o conteúdo e só depois adicionar à EFI;
4. Suporta leitura de tabelas ACPI em Windows, macOS e Linux.

::: warning Não carregue as tabelas originais diretamente
Carregar tabelas OEM originais diretamente costuma causar conflito com o OpenCore ou com outros patches. Normalmente só se carregam tabelas reescritas ou recortadas para corrigir um problema específico.
:::

### SSDT disponíveis

Tabelas predefinidas internas e arquivos `.aml` / `.dsl` importados localmente:

- As tabelas internas são categorizadas por finalidade e podem ser adicionadas diretamente;
- Permite importar arquivos locais;
- O resultado da descompilação pode ser usado para conferir ou modificar novamente.

## Onde ficam os arquivos

Todos os arquivos gerados, extraídos e importados ficam no diretório `guide_staging/ACPI` do diretório de dados do aplicativo. Ao gerar a EFI, esse é o único diretório de origem ACPI, portanto:

- Itens desmarcados na página de SSDT não entram na EFI;
- Arquivos colocados manualmente em `guide_staging/ACPI` podem ser copiados na geração;
- Gerar novamente não leva arquivos da plataforma antiga para a nova configuração (vale o que está marcado no momento).

## Processo de geração

Ao gerar a EFI, o motor ACPI integrado compila os SSDT selecionados em `.aml` e os copia para `EFI/OC/ACPI`, adicionando também as entradas correspondentes em `ACPI/Add` no `config.plist`.

Se a compilação falhar, o fluxo de geração exibe a mensagem de erro. As causas comuns incluem:

- Erro de sintaxe em DSL ou referência a um objeto inexistente;
- Conflito de nome ou de escopo com outro SSDT;
- Incompatibilidade de plataforma (por exemplo, usar um patch exclusivo de Intel em uma plataforma AMD).

## Recomendações de escolha

- **Comece com pouco e vá aumentando**: carregue apenas as tabelas relacionadas ao problema atual e adicione itens depois que o sistema iniciar.
- **Mude uma categoria por vez**: adicionar vários patches desconhecidos ao mesmo tempo dificulta a solução de problemas.
- **Guarde os arquivos originais**: recomendamos arquivar os AML/DSL importados e as tabelas ACPI extraídas, para facilitar uma reversão.
- **Combine com as informações de hardware**: o resultado da detecção de plataforma e dispositivos influencia as recomendações; conclua as [informações de hardware](./hardware.md) antes de personalizar os SSDT.

## Próximos passos

- [USB personalizado](./usb.md): trate o mapeamento de portas.
- [Gerar bootloader](./generate.md): reúna os SSDT na EFI final.
