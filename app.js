const INDICE_URL = "artigos/indice.json";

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
    .map((tag) => `<span class="bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-medium px-2.5 py-1 rounded-full">${escapar(tag)}</span>`)
    .join("");
  return `
    <a href="artigo.html?artigo=${encodeURIComponent(artigo.id)}"
       class="flex flex-col bg-slate-900 border border-slate-800 p-6 rounded-2xl card-hover relative overflow-hidden group">
      <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 to-amber-300 opacity-0 group-hover:opacity-100 transition"></div>
      <div class="flex items-center gap-2 text-xs text-slate-400 mb-3">
        <i class="far fa-calendar-alt text-amber-400"></i>
        <time>${escapar(artigo.date.split("-").reverse().join("/"))}</time>
      </div>
      <h3 class="text-xl font-bold text-white mb-3 group-hover:text-amber-400 transition">${escapar(artigo.title)}</h3>
      <p class="text-slate-300 text-sm flex-grow mb-6 leading-relaxed">${escapar(artigo.resumo)}</p>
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
