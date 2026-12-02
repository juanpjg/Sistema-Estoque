# EstoqueTela

Aplicativo de gestão de estoque desenvolvido para o trabalho final de Programação para Ambientes Móveis. O login é simulado e os dados ficam em memória durante a execução do app.

## Como executar

Com o Node.js LTS instalado, execute na pasta do projeto:

```sh
npm ci
npm start
```

Abra o projeto em um emulador Android, simulador iOS ou dispositivo com uma versão do Expo Go compatível com o SDK 57. Para rodar no navegador, use `npm run web`.

| Credencial | Valor |
| --- | --- |
| E-mail | `admin@estoque.com` |
| Senha | `estoque123` |

## Fluxo do aplicativo

1. Entre com as credenciais acima.
2. Na aba **Cadastro**, informe o nome, o preço e a quantidade inicial. O preço aceita vírgula ou ponto decimal. O estoque começa vazio e aceita cadastro com saldo inicial zero.
3. Na aba **Estoque**, confira o saldo e os alertas. Produtos com até cinco unidades recebem alerta de estoque baixo. Saldo zero aparece como **Sem estoque**.
4. Na aba **Saída**, busque pelo nome, escolha o produto na lista e informe uma quantidade inteira positiva. A baixa atualiza o saldo e bloqueia retiradas acima da quantidade disponível.

## Organização do código

- `src/routes/` reúne o Stack de autenticação e o Bottom Tab do React Navigation.
- `src/pages/` e `src/components/` mantêm as telas e os componentes reutilizáveis, cada um com seu `styles.ts`.
- `src/context/` mantém a autenticação e o estoque compartilhado com Context API e `useState`.
- `src/controllers/`, `src/models/` e `src/global/` reúnem regras de formulário, modelos, formatação e estilos compartilhados.

Use `npm run typecheck` para verificar a tipagem TypeScript.

## Evidências

Capturas da versão web do Expo em viewport móvel. No fluxo abaixo, uma saída de 6 unidades reduz o saldo do Mouse sem fio de 8 para 2 e ativa o alerta de estoque baixo.

| Etapa | Captura |
| --- | --- |
| Login | [01_login.png](evidencias/01_login.png) |
| Confirmação de cadastro | [02_cadastro.png](evidencias/02_cadastro.png) |
| Estoque antes da saída | [03_estoque.png](evidencias/03_estoque.png) |
| Busca e lista suspensa | [04_saida_busca_seletor.png](evidencias/04_saida_busca_seletor.png) |
| Confirmação de saída | [05_saida_registrada.png](evidencias/05_saida_registrada.png) |
| Estoque atualizado | [06_estoque_atualizado.png](evidencias/06_estoque_atualizado.png) |
