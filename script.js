// Troque pelo número real, com 55 + DDD + número (só dígitos)
const WHATSAPP = "55SEUNUMERO";

// "preco" é opcional: deixe null para não mostrar valor
// "categoria" alimenta os filtros: doces, festa ou joias
const produtos = [
  { nome: "Forminhas para brigadeiro", categoria: "doces", preco: null,
    descricao: "Forminhas em várias cores para brigadeiros, beijinhos e cajuzinhos, com acabamento de confeitaria." },
  { nome: "Forminhas para bem-casado", categoria: "doces", preco: null,
    descricao: "Forminhas e papéis para dar um acabamento elegante aos bem-casados." },
  { nome: "Caixinhas para doces", categoria: "doces", preco: null,
    descricao: "Caixinhas e embalagens para presentear com doces de forma bonita e prática." },
  { nome: "Lembrancinhas personalizadas", categoria: "festa", preco: null,
    descricao: "Mimos para aniversários, casamentos e chás, feitos na quantidade e no tema que você escolher." },
  { nome: "Kits de festa", categoria: "festa", preco: null,
    descricao: "Conjuntos de itens combinando para decorar e presentear os convidados." },
  { nome: "Brincos folheados", categoria: "joias", preco: null,
    descricao: "Brincos com banho dourado, delicados para o dia a dia e marcantes para eventos." },
  { nome: "Colares e pingentes", categoria: "joias", preco: null,
    descricao: "Colares e pingentes em semijoia para compor looks simples ou sofisticados." },
  { nome: "Pulseiras e anéis", categoria: "joias", preco: null,
    descricao: "Pulseiras e anéis folheados para combinar entre si ou usar sozinhos." }
];

const categorias = [
  { id: "todos", rotulo: "Todos" },
  { id: "doces", rotulo: "Forminhas e doces" },
  { id: "festa", rotulo: "Festa" },
  { id: "joias", rotulo: "Folheados e semijoias" }
];

function linkWhatsApp(mensagem) {
  return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(mensagem);
}

// Cria um card reutilizável para cada produto
function criarCard(produto) {
  const card = document.createElement("article");
  card.className = "card";


  const nome = document.createElement("h3");
  nome.textContent = produto.nome;

  const detalhes = document.createElement("div");
  detalhes.className = "detalhes";
  const conteudo = document.createElement("div");
  conteudo.className = "detalhes-conteudo";
  const descricao = document.createElement("p");
  descricao.textContent = produto.descricao;
  conteudo.appendChild(descricao);
  detalhes.appendChild(conteudo);

  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = "Ver detalhes";
  botao.setAttribute("aria-expanded", "false");
  botao.addEventListener("click", function () {
    const aberto = detalhes.classList.toggle("aberto");
    botao.textContent = aberto ? "Ocultar detalhes" : "Ver detalhes";
    botao.setAttribute("aria-expanded", aberto);
  });

  const pedir = document.createElement("a");
  pedir.className = "btn-pedir";
  pedir.textContent = "Pedir no WhatsApp";
  pedir.href = linkWhatsApp("Olá! Quero saber mais sobre: " + produto.nome);
  pedir.target = "_blank";
  pedir.rel = "noopener";

  card.append(nome);

  if (produto.preco !== null) {
    const preco = document.createElement("p");
    preco.className = "preco";
    preco.textContent = produto.preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    card.appendChild(preco);
  }

  card.append(detalhes, botao, pedir);
  return card;
}

// Mostra os cards da categoria escolhida
function mostrarProdutos(categoria) {
  const lista = document.getElementById("lista-produtos");
  lista.innerHTML = "";
  produtos
    .filter(function (p) { return categoria === "todos" || p.categoria === categoria; })
    .forEach(function (p) { lista.appendChild(criarCard(p)); });
}

// Cria os botões de filtro
function criarFiltros() {
  const area = document.getElementById("filtros");
  categorias.forEach(function (cat) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = cat.rotulo;
    b.className = "filtro" + (cat.id === "todos" ? " ativo" : "");
    b.setAttribute("aria-pressed", cat.id === "todos");
    b.addEventListener("click", function () {
      area.querySelectorAll(".filtro").forEach(function (x) {
        x.classList.remove("ativo");
        x.setAttribute("aria-pressed", "false");
      });
      b.classList.add("ativo");
      b.setAttribute("aria-pressed", "true");
      mostrarProdutos(cat.id);
    });
    area.appendChild(b);
  });
}

// Botão de contato e formulário
document.getElementById("btn-whatsapp").href =
  linkWhatsApp("Olá! Vim pelo site e gostaria de um orçamento.");

document.getElementById("form-contato").addEventListener("submit", function (e) {
  e.preventDefault();
  const nome = document.getElementById("f-nome").value.trim();
  const tel = document.getElementById("f-tel").value.trim();
  const msg = document.getElementById("f-msg").value.trim();
  const texto = "Olá! Meu nome é " + nome + (tel ? " (" + tel + ")" : "") + ". " + msg;
  window.open(linkWhatsApp(texto), "_blank", "noopener");
});

criarFiltros();
mostrarProdutos("todos");

const Contagem = {
  titulo: "Faltam para o Natal",
  data: new Date(2026, 11, 25, 0, 0, 0),
  mensagemFim: "Feliz Natal a todos! Obrigado por escolher a Aurora."
};

const elTitulo = document.getElementById("contagem-titulo");
const elRelogio = document.getElementById("contagem-relogio");

function doisDigitos(n) {
  return String(n).padStart(2, "0");
}

function atualizarContagem() {
  const falta = Contagem.data - new Date();
  if (falta <= 0) {
    elTitulo.textContent = Contagem.mensagemFim;
    elRelogio.hidden = true;
    clearInterval(temporizador);
    return;
  }
 // contagem corrigida 
  const totalSegundos = Math.floor(falta / 1000);
  const dias = Math.floor(totalSegundos / 86400);
  const horas = Math.floor((totalSegundos % 86400) /3600);
  const minutos = Math.floor((totalSegundos % 3600) / 60);
  const segundos = totalSegundos % 60;

  document.getElementById("c-dias").textContent = doisDigitos(dias);
  document.getElementById("c-horas").textContent = doisDigitos(horas);
  document.getElementById("c-minutos").textContent = doisDigitos(minutos);
  document.getElementById("c-segundos").textContent = doisDigitos(segundos);
}

elTitulo.textContent = Contagem.titulo;
atualizarContagem();
const temporizador = setInterval(atualizarContagem, 1000);