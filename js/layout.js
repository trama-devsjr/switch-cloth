// Coloca o mesmo menu e o mesmo rodapé em todas as páginas.
// Para mudar um link do menu, basta mudar a lista abaixo.

const linksDoMenu = [
  { texto: "Início", endereco: "index.html" },
  { texto: "Produtos", endereco: "produtos.html" },
  { texto: "Carrinho", endereco: "carrinho.html" },
];

// Pega o nome do arquivo aberto. Ex.: "/switch-cloth/produtos.html" vira "produtos.html".
// Se o endereço terminar em "/", o nome vem vazio e usamos a página inicial.
function pegarPaginaAtual() {
  const partes = window.location.pathname.split("/");
  return partes[partes.length - 1] || "index.html";
}

function montarCabecalho() {
  const paginaAtual = pegarPaginaAtual();

  const itens = linksDoMenu.map((link) => {
    // aria-current avisa o CSS e os leitores de tela qual é a página atual.
    const marcacao = link.endereco === paginaAtual ? 'aria-current="page"' : "";
    return `<li><a href="${link.endereco}" ${marcacao}>${link.texto}</a></li>`;
  });

  document.querySelector("#cabecalho").innerHTML = `
    <div class="conteiner">
      <a class="logo" href="index.html">
        <span class="logo-icone"></span>
        Switch Cloth
      </a>
      <nav aria-label="Menu principal">
        <ul class="menu">${itens.join("")}</ul>
      </nav>
    </div>
  `;
}

function montarRodape() {
  document.querySelector("#rodape").innerHTML = `
    <div class="conteiner">
      <p>Projeto de estudo. Nenhuma venda é real.</p>
      <a href="https://github.com/trama-devsjr/switch-cloth">Ver o código no GitHub</a>
    </div>
  `;
}

montarCabecalho();
montarRodape();
