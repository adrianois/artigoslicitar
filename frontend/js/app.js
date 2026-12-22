import { renderArticleList, filterArticleList } from "./reader.js";

const ARTICLES_INDEX_URL = "../artigos/indice.json";

let allArticles = [];

/**
 * Fetch the articles index JSON.
 */
async function fetchArticlesIndex() {
  try {
    const response = await fetch(ARTICLES_INDEX_URL);
    if (!response.ok) {
      throw new Error(`Failed to load articles index: ${response.status}`);
    }
    const data = await response.json();
    allArticles = data;
    renderArticleList(allArticles);
  } catch (error) {
    console.error(error);
    const container = document.getElementById("articles-container");
    if (container) {
      container.innerHTML = `<p class="text-red-600">Erro ao carregar a lista de artigos.</p>`;
    }
  }
}

/**
 * Initialize the search input to filter articles in real time.
 */
function initSearch() {
  const searchInput = document.getElementById("search-input");
  if (!searchInput) return;

  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.trim().toLowerCase();
    const filtered = filterArticleList(allArticles, query);
    renderArticleList(filtered);
  });
}

/**
 * Attach click handlers to article cards after they are rendered.
 */
function attachCardEvents() {
  const cards = document.querySelectorAll(".article-card");
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const articleFile = card.dataset.file;
      // Redirect to the article viewer page with a query string.
      window.location.href = `artigo.html?file=${encodeURIComponent(articleFile)}`;
    });
  });
}

/**
 * Render the list of articles and then bind events.
 * This function is called by reader.js after it builds the HTML.
 */
function renderAndBind(articles) {
  renderArticleList(articles);
  attachCardEvents();
}

/**
 * Main entry point.
 */
document.addEventListener("DOMContentLoaded", async () => {
  await fetchArticlesIndex();
  initSearch();

  // Re‑bind after the first render (in case renderArticleList replaces the container)
  attachCardEvents();
});

/* -------------------------------------------------------------------------- */
/* Helper functions that could be reused elsewhere (optional)                */
/* -------------------------------------------------------------------------- */

/**
 * Filters an array of article objects based on a search query.
 * The query matches title, summary, tags or date.
 *
 * @param {Array<Object>} articles
 * @param {string} query
 * @returns {Array<Object>}
 */
export function filterArticleList(articles, query) {
  if (!query) return articles;
  return articles.filter((article) => {
    const searchable = [
      article.title,
      article.summary,
      article.date,
      ...(article.tags || []),
    ]
      .join(" ")
      .toLowerCase();
    return searchable.includes(query);
  });
}

/**
 * Generates HTML for a single article card.
 *
 * @param {Object} article
 * @returns {string}
 */
export function articleCardHTML(article) {
  const tagsHTML = (article.tags || [])
    .map((tag) => `<span class="badge bg-gray-200 text-gray-800 mr-1">${tag}</span>`)
    .join("");
  return `
    <div class="article-card cursor-pointer p-4 border rounded-lg shadow hover:shadow-lg transition"
         data-file="${article.file}"
         style="display:flex;flex-direction:column;justify-content:space-between;">
      <h3 class="text-xl font-semibold mb-2">${article.title}</h3>
      <p class="text-gray-600 flex-grow mb-3">${article.summary || ""}</p>
      <div class="text-sm text-gray-500 mb-2">${article.date}</div>
      <div class="flex flex-wrap">${tagsHTML}</div>
    </div>
  `;
}

/**
 * Renders a list of article cards into the container with id "articles-container".
 *
 * @param {Array<Object>} articles
 */
export function renderArticleList(articles) {
  const container = document.getElementById("articles-container");
  if (!container) return;
  if (!articles || articles.length === 0) {
    container.innerHTML = `<p class="text-gray-500">Nenhum artigo encontrado.</p>`;
    return;
  }
  const gridHTML = articles.map(articleCardHTML).join("");
  container.innerHTML = `<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">${gridHTML}</div>`;
}

/* -------------------------------------------------------------------------- */
/* Export for potential external usage (e.g., testing)                        */
/* -------------------------------------------------------------------------- */
export { fetchArticlesIndex, initSearch, attachCardEvents, renderAndBind };
