document.addEventListener('DOMContentLoaded', async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const slug = urlParams.get('artigo');
    const container = document.getElementById('article-container');

    if (!slug) {
        container.innerHTML = `
            <div class="text-center py-12">
                <h1 class="text-2xl font-bold text-red-600 mb-2">Artigo não especificado</h1>
                <p class="text-gray-600 mb-6">Por favor, retorne à página inicial e selecione um artigo válido.</p>
                <a href="index.html" class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">Voltar ao Início</a>
            </div>
        `;
        return;
    }

    try {
        const response = await fetch(`../artigos/${slug}.md`);
        
        if (!response.ok) {
            throw new Error('Artigo não encontrado');
        }

        const markdownText = await response.text();

        // Configurar marked.js com highlight.js
        marked.setOptions({
            highlight: function(code, lang) {
                if (lang && hljs.getLanguage(lang)) {
                    return hljs.highlight(code, { language: lang }).value;
                }
                return hljs.highlightAuto(code).value;
            },
            pedantic: false,
            gfm: true,
            breaks: true,
            sanitize: false,
            smartLists: true,
            smartypants: false,
            xhtml: false
        });

        // Remover frontmatter YAML simples se existir no início do arquivo
        let cleanMarkdown = markdownText;
        if (markdownText.startsWith('---')) {
            const parts = markdownText.split('---');
            if (parts.length >= 3) {
                cleanMarkdown = parts.slice(2).join('---').trim();
            }
        }

        const htmlContent = marked.parse(cleanMarkdown);
        container.innerHTML = `<div class="markdown-body">${htmlContent}</div>`;
        
        // Atualizar o título da página se houver tag H1
        const h1 = container.querySelector('h1');
        if (h1) {
            document.title = `${h1.textContent} - Artigos Licitar`;
        }

    } catch (error) {
        console.error('Erro ao carregar artigo:', error);
        container.innerHTML = `
            <div class="text-center py-12">
                <h1 class="text-2xl font-bold text-red-600 mb-2">Erro ao carregar o artigo</h1>
                <p class="text-gray-600 mb-6">Não foi possível carregar o conteúdo solicitado. O artigo pode ter sido removido ou o link está incorreto.</p>
                <a href="index.html" class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">Voltar ao Início</a>
            </div>
        `;
    }
});
