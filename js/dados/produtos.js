const produtos = [
  {
    id: 1,
    lojaId: 1,
    nome: "Camisa Oversized Asfalto",
    categoria: "Camisas",
    descricao: "Camisetas oversized de algodão com estampa frontal.",
    precoCentavos: 8990,
    variacoes: [
      { id: 1, cor: "Preto", tamanho: "P", estoque: 5 },
      { id: 2, cor: "Preto", tamanho: "M", estoque: 8 },
      { id: 3, cor: "Branca", tamanho: "M", estoque: 0 },
    ],
  },
];

console.log(produtos[0].lojaId);
console.log(produtos[0].categoria);
console.log(produtos[0].variacoes[2].cor);
