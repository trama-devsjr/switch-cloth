# Arquitetura

A Switch Cloth é um marketplace de streetwear: vários lojistas vendem no mesmo site.
Este documento mostra onde queremos chegar. O motivo de cada escolha está em [decisoes.md](decisoes.md).

## As três áreas

| Área | Quem usa | Para quê |
|---|---|---|
| Cliente | Qualquer pessoa | Ver produtos, montar o carrinho e acompanhar pedidos |
| Lojista | Quem tem uma loja | Cuidar dos próprios produtos, do estoque e dos pedidos |
| Admin | Quem cuida da plataforma | Aprovar e suspender lojas, cuidar das categorias |

## Quem pode fazer o quê

| Ação | Visitante | Cliente | Lojista | Admin |
|---|---|---|---|---|
| Ver produtos e montar o carrinho | Sim | Sim | Sim | Sim |
| Finalizar um pedido | Não | Sim | Sim | Não |
| Ver um pedido | Não | Só os seus | Só a parte da sua loja e as suas compras | Todos |
| Criar e editar produtos | Não | Não | Só os da sua loja | Não |
| Mudar o status de um envio | Não | Não | Só os da sua loja | Não |
| Aprovar ou suspender uma loja | Não | Não | Não | Sim |

O servidor confere essas regras em todas as ações. Esconder um botão ajuda quem usa, mas não protege nada.

## Dados principais

```mermaid
erDiagram
    USUARIO ||--o| LOJA : "é dono de"
    USUARIO ||--o{ PEDIDO : faz
    LOJA ||--o{ PRODUTO : vende
    CATEGORIA ||--o{ PRODUTO : agrupa
    PRODUTO ||--|{ VARIACAO : "tem tamanho e cor"
    PEDIDO ||--|{ ENVIO : "é dividido em"
    LOJA ||--o{ ENVIO : prepara
    ENVIO ||--|{ ITEM : contém
    VARIACAO ||--o{ ITEM : "é comprada em"

    USUARIO {
        int id
        string nome
        string email
        string senha_hash
        bool admin
    }
    LOJA {
        int id
        int dono_id
        string nome
        string status
    }
    CATEGORIA {
        int id
        string nome
    }
    PRODUTO {
        int id
        int loja_id
        int categoria_id
        string nome
        int preco_centavos
        bool ativo
    }
    VARIACAO {
        int id
        int produto_id
        string tamanho
        string cor
        int estoque
    }
    PEDIDO {
        int id
        int cliente_id
        string status_pagamento
        int total_centavos
    }
    ENVIO {
        int id
        int pedido_id
        int loja_id
        string status
    }
    ITEM {
        int id
        int envio_id
        int variacao_id
        string nome_produto
        int preco_centavos
        int quantidade
    }
```

## Como um pedido funciona

O cliente paga uma vez só, mas cada loja prepara a sua parte. Por isso, um **pedido** se divide em **envios**, um por loja.

1. O navegador manda só as variações e as quantidades. O servidor busca os preços e calcula o total.
2. O servidor cria o pedido, os envios e os itens e baixa o estoque, tudo em uma transação. Se faltar uma peça, nada é salvo.
3. O pagamento simulado responde. Se for recusado, os envios são cancelados e o estoque volta.
4. Com o pagamento aprovado, cada lojista cuida do próprio envio.

| O quê | Status possíveis |
|---|---|
| Pagamento do pedido | `aguardando` → `aprovado` ou `recusado` |
| Envio | `aguardando` → `em_separacao` → `enviado` → `entregue` |
| Envio cancelado | `cancelado`, só antes de `enviado`. O estoque volta. |
| Loja | `pendente` → `ativa` ↔ `suspensa` |

Só os produtos de lojas `ativa` aparecem no site. Uma loja suspensa para de vender, mas ainda precisa entregar o que já foi pago.

## Fora desta versão

Pagamento real, frete, comissão da plataforma, cupons, avaliações e mais de uma pessoa cuidando da mesma loja.
O projeto é de estudo: usamos só dados inventados.
