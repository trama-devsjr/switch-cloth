# Como trabalhamos

## Rodar o projeto

1. Instale a extensão **Live Server** no VS Code.
2. Clique com o botão direito em `index.html` e escolha **Open with Live Server**.

## Fazer uma tarefa

1. Volte para a `main` e atualize: `git switch main` e `git pull`.
2. Crie a branch antes de editar: `git switch -c nome-da-tarefa`.
3. Faça commits pequenos. A mensagem diz o que o commit faz: `Adiciona o filtro por categoria`.
4. Envie a branch e abra um pull request para a `main`.
5. Depois do merge, apague a branch.

Um pull request resolve um assunto só. Se a descrição precisar de "e também", provavelmente são dois.

## Revisar

- Baixe a branch e teste. Ler o código não basta.
- Faça pelo menos uma pergunta ou sugestão.
- Só aprove o que você conseguiria explicar para outra pessoa.
- Comente o código, não quem escreveu.

## Padrões do código

- Nomes em português e sem acentos: `precoCentavos`, `listarProdutos`.
- Arquivos com letras minúsculas e hífen: `lista-de-produtos.js`.
- Cores e fontes vêm das variáveis de `css/base.css`.
- Comentário explica o motivo. O que o código faz deve ficar claro nos nomes.

## Segurança

O repositório é público, e o que entra no histórico pode ser visto mesmo depois de apagado.

- Nunca envie senhas, chaves ou dados de pessoas reais.
- Configurações secretas ficam no arquivo `.env`, que o Git ignora.
- Se algo secreto for enviado por engano, troque a senha ou a chave na hora.
