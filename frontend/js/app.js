const INDICE_URL = "../artigos/indice.json";

const grid = document.getElementById("articles-grid");
const vazio = document.getElementById("empty-state");
const contador = document.getElementById("article-count");
const busca = document.getElementById("search-input");

let artigos = [];

function escapar(texto) {
  const div = document.createElement("div");
  div.textContent = texto ?? "";
  return div.innerHTML.replace(/"/g, "&quot;");
}

// "licitacao" encontra "licitação".
function normalizar(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function cartao(artigo) {
  const tags = artigo.tags
    .map((tag) => `<span class="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded">${escapar(tag)}</span>`)
    .join("");
  return `
    <a href="artigo.html?artigo=${encodeURIComponent(artigo.id)}"
       class="flex flex-col bg-white p-6 border border-slate-200 rounded-xl shadow-sm hover:shadow-lg transition">
      <h3 class="text-lg font-semibold text-slate-900 mb-2">${escapar(artigo.title)}</h3>
      <p class="text-slate-600 text-sm flex-grow mb-4">${escapar(artigo.resumo)}</p>
      <time class="text-xs text-slate-500 mb-3">${escapar(artigo.date.split("-").reverse().join("/"))}</time>
      <div class="flex flex-wrap gap-2">${tags}</div>
    </a>`;
}

function mostrar() {
  const termo = normalizar(busca.value.trim());
  const achados = artigos.filter((a) =>
    normalizar([a.title, a.resumo, a.categoria, ...a.tags].join(" ")).includes(termo));
  grid.innerHTML = achados.map(cartao).join("");
  vazio.classList.toggle("hidden", achados.length > 0);
  contador.textContent = `${achados.length} ${achados.length === 1 ? "artigo" : "artigos"}`;
}

async function iniciar() {
  busca.value = new URLSearchParams(location.search).get("q") ?? "";
  try {
    const resposta = await fetch(INDICE_URL);
    if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
    artigos = await resposta.json();
  } catch (erro) {
    console.error("Erro ao carregar o índice:", erro);
    contador.textContent = "Erro ao carregar a lista de artigos.";
    return;
  }
  mostrar();
  busca.addEventListener("input", mostrar);
}

iniciar();
