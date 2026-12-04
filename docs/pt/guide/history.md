# Histórico

Cada geração bem-sucedida da EFI salva um snapshot da configuração. O histórico serve para consultar as opções usadas naquele momento, recarregá-las para continuar editando ou exportar novamente.

## O que é possível fazer

- **Consultar**: ver a plataforma, o modelo, os drivers, os SSDT, o USB e o EDID usados em uma geração.
- **Recarregar**: carregar a configuração do histórico na sessão atual e modificá-la a partir dela.
- **Exportar novamente**: gerar a EFI de novo com as configurações daquele momento, sem alterações.

## Quando usar

- Depois de ajustar um driver ou SSDT e o sistema não iniciar, quando é preciso voltar à última configuração funcional;
- Quando a mesma máquina precisa de várias EFIs para versões diferentes de macOS;
- Quando você prepara EFIs para várias máquinas de hardware parecido e quer reaproveitar a configuração anterior;
- Quando você quer comparar duas configurações antes de gravar na ESP.

## Atenção

- O histórico guarda o snapshot da configuração, não todos os arquivos da EFI gerada naquele momento; exportar novamente gera a EFI com a versão atual dos recursos.
- Se você atualizou o OpenCore ou os Kexts depois, a nova exportação usa os recursos novos, e não as versões antigas daquela data.
- Depois de carregar uma configuração do histórico, mudanças de plataforma ainda disparam o recálculo dos SSDT básicos.

## Próximos passos

- [Gerar bootloader](./generate.md): gerar a EFI novamente.
- [Atualização de recursos](./resources.md): gerenciar as versões do OpenCore e dos Kexts.
