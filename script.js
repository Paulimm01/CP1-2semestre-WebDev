const inicial = [
  {
    nome: "Andressa Alves",
    posicao: "Meio-campo",
    clube: "Corinthians",
    foto: document.getElementById("imagem").innerHTML = '<img src="/img/andressa.jpg"',
    gols: 15,
    assistencias: 10,
    jogos: 28,
    favorita: false
  },
  {
    nome: "Dayana Rodríguez",
    posicao: "Meio-campo",
    clube: "Corinthians",
    foto: "",
    gols: 5,
    assistencias: 12,
    jogos: 30,
    favorita: false
  },
  {
    nome: "Mariza",
    posicao: "Zagueira",
    clube: "Corinthians",
    foto: "",
    gols: 2,
    assistencias: 1,
    jogos: 32,
    favorita: false
  },
  {
    nome: "Thaís Regina",
    posicao: "Zagueira",
    clube: "Corinthians",
    foto: "",
    gols: 1,
    assistencias: 2,
    jogos: 25,
    favorita: false
  },
  {
    nome: "Letícia Teles",
    posicao: "Zagueira",
    clube: "Corinthians",
    foto: "",
    gols: 0,
    assistencias: 0,
    jogos: 18,
    favorita: false
  }
];

if (!localStorage.getItem("jogadoras")) {
  localStorage.setItem("jogadoras", JSON.stringify(inicial));
}

function getJogadoras() {
  return JSON.parse(localStorage.getItem("jogadoras")) || [];
}

function setJogadoras(jogadoras) {
  localStorage.setItem("jogadoras", JSON.stringify(jogadoras));
}

function renderJogadoras() {
  const container = document.getElementById("jogadoras");
  container.innerHTML = "";
  getJogadoras().forEach((jogadora, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${jogadora.foto}" alt="${jogadora.nome}">
      <h3>${jogadora.nome}</h3>
      <p>${jogadora.posicao} - ${jogadora.clube}</p>
      <p>Gols: ${jogadora.gols} | Assistências: ${jogadora.assistencias} | Jogos: ${jogadora.jogos}</p>
      <div class="botoes">
        <button onclick="editarJogadora(${index})">✏️</button>
        <button onclick="removerJogadora(${index})">🗑️</button>
        <button onclick="favoritarJogadora(${index})">${jogadora.favorita ? "⭐" : "☆"}</button>
      </div>
    `;
    container.appendChild(card);
  });
}

function adicionarJogadora(e) {
  e.preventDefault();
  const nome = document.getElementById("nome").value.trim();
  const posicao = document.getElementById("posicao").value.trim();
  const clube = document.getElementById("clube").value.trim();
  const foto = document.getElementById("foto").value.trim();

  if (!nome || !posicao || !clube || !foto) return;

  const jogadoras = getJogadoras();
  jogadoras.push({ nome, posicao, clube, foto, gols: 0, assistencias: 0, jogos: 0, favorita: false });
  setJogadoras(jogadoras);
  renderJogadoras();
  document.getElementById("form-jogadora").reset();
  alert("Jogadora adicionada com sucesso!");
}

function editarJogadora(index) {
  const jogadoras = getJogadoras();
  const j = jogadoras[index];
  const novoNome = prompt("Nome:", j.nome);
  const novaPosicao = prompt("Posição:", j.posicao);
  const novoClube = prompt("Clube:", j.clube);
  const novaFoto = prompt("URL da Foto:", j.foto);
  if (novoNome && novaPosicao && novoClube && novaFoto) {
    jogadoras[index] = { ...j, nome: novoNome, posicao: novaPosicao, clube: novoClube, foto: novaFoto };
    setJogadoras(jogadoras);
    renderJogadoras();
    alert("Jogadora editada com sucesso!");
  }
}

function removerJogadora(index) {
  const jogadoras = getJogadoras();
  jogadoras.splice(index, 1);
  setJogadoras(jogadoras);
  renderJogadoras();
  alert("Jogadora removida com sucesso!");
}

function favoritarJogadora(index) {
  const jogadoras = getJogadoras();
  jogadoras[index].favorita = !jogadoras[index].favorita;
  setJogadoras(jogadoras);
  renderJogadoras();
}

document.getElementById("form-jogadora").addEventListener("submit", adicionarJogadora);

renderJogadoras();
