# Atualização de recursos

O QuickEFI já vem com um conjunto de recursos do OpenCore e de Kexts. A página de atualização de recursos serve para obter versões novas, fazendo com que a próxima EFI gerada use o boot e os drivers atualizados.

## O que é atualizado

- **OpenCore**: núcleo de boot, drivers e ferramentas;
- **Kexts**: pacotes de drivers usuais;
- **OCLP e recursos de runtime**: atualizados separadamente por módulo funcional.

A página exibe a versão atual, as versões disponíveis e a data de atualização. Depois do download, a nova versão é usada automaticamente na próxima geração de EFI.

## Operação

1. Abra **Atualização de recursos** e veja os itens que podem ser atualizados;
2. Selecione os recursos a atualizar e inicie o download;
3. Aguarde a conclusão da validação e da extração;
4. Volte a gerar boot e gere a EFI novamente.

É possível baixar de espelhos e restaurar as versões integradas. Se a atualização falhar, você pode voltar aos recursos integrados sem afetar a EFI existente.

## Quando atualizar

- Uma nova versão do OpenCore corrige problemas de boot ou adiciona suporte a plataformas;
- Você precisa de Kexts novos para um macOS novo;
- Recursos de tema ou relacionados ao OCLP precisam ser sincronizados;
- Se a EFI atual funciona bem, não é necessário atualizar imediatamente a cada release.

::: warning Backup antes de atualizar
A EFI gerada novamente após atualizar o OpenCore ou os Kexts é uma configuração nova. Antes de gravar na ESP, mantenha um backup da EFI que inicia no momento e só substitua depois de confirmar que a nova versão inicia.
:::

## Versões e compatibilidade

- Existe uma relação de compatibilidade entre a versão do OpenCore, a versão do macOS e a versão dos Kexts;
- O assistente de configuração escolhe as versões de recursos conforme o macOS de destino;
- Se você substituiu manualmente arquivos em `EFI/OC`, a atualização de recursos não mescla automaticamente essas alterações.

## Próximos passos

- [Gerar bootloader](./generate.md): gerar a EFI novamente com os recursos novos.
- [Histórico](./history.md): voltar a uma configuração anterior.
