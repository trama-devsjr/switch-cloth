# Decisões do projeto

Cada decisão registra o motivo e o que perdemos com ela.
Se mudarmos de ideia, não apagamos a antiga: marcamos como **substituída** e escrevemos uma nova no fim.

## 1. Vários lojistas no mesmo site

**Decisão:** a Switch Cloth é um marketplace. Lojista não é um tipo de conta, é o usuário que tem uma loja.

**Motivo:** com uma loja só, os painéis de lojista e de admin fariam quase a mesma coisa. Ligar o lojista à loja também evita uma conta marcada como "lojista" sem loja nenhuma.

**O que perdemos:** pedidos ficam mais complexos, porque podem ter peças de lojas diferentes.

## 2. Um sistema só, em Laravel com MySQL

**Decisão:** as três áreas ficam no mesmo sistema e no mesmo banco. A parte do cliente começa em HTML, CSS e JavaScript e passa para o Laravel na fase 2.

**Motivo:** as áreas usam os mesmos dados. Três sistemas separados repetiriam login, regras e publicação, trabalho demais para duas pessoas. O Laravel já traz login, permissões, migrações e testes.

**O que perdemos:** um erro grave pode afetar as três áreas de uma vez.

## 3. Dinheiro em centavos, calculado no servidor

**Decisão:** preços são números inteiros em centavos (`12990` é R$ 129,90). Na fase 2, o servidor recalcula o total de todo pedido.

**Motivo:** em JavaScript, `0.1 + 0.2` dá `0.30000000000000004`. Com inteiros, isso não acontece. E o valor que vem do navegador pode ser alterado por qualquer pessoa.

**O que perdemos:** é preciso formatar o preço sempre que ele aparece na tela.

## 4. Estoque por variação, protegido contra venda dupla

**Decisão:** o estoque fica em cada combinação de tamanho e cor. A baixa confere e desconta em um só comando, que só funciona se ainda houver estoque.

**Motivo:** se o sistema conferir primeiro e descontar depois, duas pessoas podem comprar a última peça ao mesmo tempo.

**O que perdemos:** cadastrar um produto dá mais trabalho.

## 5. O item guarda o nome e o preço da compra

**Decisão:** ao fechar o pedido, copiamos o nome e o preço do produto para o item.

**Motivo:** o lojista pode mudar o preço depois, mas o histórico do cliente não pode mudar junto.

**O que perdemos:** o mesmo dado fica em dois lugares, de propósito.

## 6. As telas não sabem de onde vêm os dados

**Decisão:** na fase 1, só os arquivos de `js/dados/` leem os produtos. As telas chamam funções desses arquivos, usando módulos do JavaScript (`import` e `export`).

**Motivo:** na fase 2, trocamos a origem dos dados em um lugar só. As contas do carrinho também podem ser testadas sem abrir o navegador.

**O que perdemos:** módulos não funcionam abrindo o arquivo com dois cliques. É preciso um servidor local, como o Live Server.
