const jogadorasIniciais = [
  {
    nome: "Andressa Alves",
    posicao: "Meio-campo",
    clube: "Corinthians",
    foto: "https://example.com/andressa.jpg",
    gols: 15,
    assistencias: 10,
    jogos: 28,
    favorita: false
  },
  {
    nome: "Dayana Rodríguez",
    posicao: "Meio-campo",
    clube: "Corinthians",
    foto: "https://example.com/dayana.jpg",
    gols: 5,
    assistencias: 12,
    jogos: 30,
    favorita: false
  },
  {
    nome: "Mariza",
    posicao: "Zagueira",
    clube: "Corinthians",
    foto: "https://example.com/mariza.jpg",
    gols: 2,
    assistencias: 1,
    jogos: 32,
    favorita: false
  },
  {
    nome: "Thaís Regina",
    posicao: "Zagueira",
    clube: "Corinthians",
    foto: "https://example.com/thais.jpg",
    gols: 1,
    assistencias: 2,
    jogos: 25,
    favorita: false
  },
  {
    nome: "Letícia Teles",
    posicao: "Zagueira",
    clube: "Corinthians",
    foto: "https://example.com/leticia.jpg",
    gols: 0,
    assistencias: 0,
    jogos: 18,
    favorita: false
  }
];

if (!localStorage.getItem("jogadoras")) {
  localStorage.setItem("jogadoras", JSON.stringify(jogadorasIniciais));
}

function getJogadoras() {
  return JSON.parse(localStorage.getItem("jogadoras"));
}

function salvarJogadoras(lista) {
  localStorage.setItem("jogadoras", JSON.stringify(lista));
}

function renderizarJogadoras() {
  const container = document.getElementById("cardsContainer");
  container.innerHTML = "";
  const jogadoras = getJogadoras();
  jogadoras.forEach((jogadora, index) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${jogadora.foto}" alt="${jogadora.nome}">
      <h3>${jogadora.nome}</h3>
      <p><b>Posição:</b> ${jogadora.posicao}</p>
      <p><b>Clube:</b> ${jogadora.clube}</p>
      <p>⚽ Gols: ${jogadora.gols} | 🎯 Assistências: ${jogadora.assistencias} | 🏟 Jogos: ${jogadora.jogos}</p>
      <div class="acoes">
        <button class="btn btn-favorito">${jogadora.favorita ? "★" : "☆"}</button>
        <button class="btn btn-editar">✏️</button>
        <button class="btn btn-excluir">🗑️</button>
      </div>
    `;
    card.querySelector(".btn-favorito").addEventListener("click", () => {
      jogadora.favorita = !jogadora.favorita;
      salvarJogadoras(jogadoras);
      renderizarJogadoras();
    });
    card.querySelector(".btn-excluir").addEventListener("click", () => {
      if (confirm("Deseja excluir esta jogadora?")) {
        jogadoras.splice(index, 1);
        salvarJogadoras(jogadoras);
        alert("Jogadora removida com sucesso!");
        renderizarJogadoras();
      }
    });
    card.querySelector(".btn-editar").addEventListener("click", () => {
      const novoNome = prompt("Novo nome:", jogadora.nome);
      if (novoNome) jogadora.nome = novoNome;
      const novaPosicao = prompt("Nova posição:", jogadora.posicao);
      if (novaPosicao) jogadora.posicao = novaPosicao;
      const novoClube = prompt("Novo clube:", jogadora.clube);
      if (novoClube) jogadora.clube = novoClube;
      const novosGols = prompt("Gols:", jogadora.gols);
      if (novosGols !== null) jogadora.gols = Number(novosGols);
      const novasAssist = prompt("Assistências:", jogadora.assistencias);
      if (novasAssist !== null) jogadora.assistencias = Number(novasAssist);
      const novosJogos = prompt("Jogos:", jogadora.jogos);
      if (novosJogos !== null) jogadora.jogos = Number(novosJogos);
      const novaFoto = prompt("URL da nova foto:", jogadora.foto);
      if (novaFoto) jogadora.foto = novaFoto;
      salvarJogadoras(jogadoras);
      alert("Jogadora editada com sucesso!");
      renderizarJogadoras();
    });
    container.appendChild(card);
  });
}

document.getElementById("formJogadora").addEventListener("submit", (e) => {
  e.preventDefault();
  const jogadoras = getJogadoras();
  const novaJogadora = {
    nome: document.getElementById("nome").value,
    posicao: document.getElementById("posicao").value,
    clube: document.getElementById("clube").value,
    gols: Number(document.getElementById("gols").value),
    assistencias: Number(document.getElementById("assistencias").value),
    jogos: Number(document.getElementById("jogos").value),
    foto: document.getElementById("foto").value,
    favorita: false
  };
  jogadoras.push(novaJogadora);
  salvarJogadoras(jogadoras);
  alert("Jogadora adicionada com sucesso!");
  e.target.reset();
  renderizarJogadoras();
});

renderizarJogadoras();
