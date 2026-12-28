const titulo = document.getElementById("tituloArtigo");
const conteudo = document.getElementById("conteudoArtigo");

function falhar(cabecalho, mensagem) {
  titulo.textContent = cabecalho;
  conteudo.textContent = mensagem;
}

async function buscar(url) {
  const resposta = await fetch(url);
  if (!resposta.ok) throw new Error(`HTTP ${resposta.status} em ${url}`);
  return resposta;
}

async function iniciar() {
  const id = new URLSearchParams(location.search).get("artigo");
  try {
    const indice = await (await buscar("artigos/indice.json")).json();
    const artigo = indice.find((a) => a.id === id);
    if (!artigo) {
      falhar("Artigo não encontrado", "Volte para a listagem e escolha um artigo.");
      return;
    }
    const markdown = (await (await buscar(`artigos/${artigo.arquivo}`)).text())
      .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "") // metadados
      .replace(/^\s*# .*\r?\n/, ""); // o título já aparece no cabeçalho

    document.title = `${artigo.title} | Licitar.MS`;
    titulo.textContent = artigo.title;
    document.getElementById("dataArtigo").textContent = artigo.date.split("-").reverse().join("/");
    document.getElementById("autorArtigo").textContent = artigo.author;
    document.getElementById("tagsContainer").replaceChildren(...artigo.tags.map((tag) => {
      const span = document.createElement("span");
      span.className = "bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-medium px-3 py-1 rounded-full";
      span.textContent = tag;
      return span;
    }));
    conteudo.innerHTML = DOMPurify.sanitize(marked.parse(markdown));
    conteudo.querySelectorAll("pre code").forEach((bloco) => hljs.highlightElement(bloco));
  } catch (erro) {
    console.error("Erro ao carregar o artigo:", erro);
    falhar("Erro ao carregar o artigo", "Não foi possível carregar o conteúdo. Tente de novo mais tarde.");
  }
}

iniciar();
