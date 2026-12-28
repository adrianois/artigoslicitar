const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/contratacoes', async (req, res) => {
    try {
        const { dataInicial, dataFinal, uf, cidade, cnpjOrgao } = req.query;
        const axios = require('axios');

        let url = `https://pncp.gov.br/api/search/v1/contratacoes?dataInicial=${dataInicial || ''}&dataFinal=${dataFinal || ''}`;
        if (uf) url += `&uf=${uf}`;
        if (cidade) url += `&municipio=${encodeURIComponent(cidade)}`;
        if (cnpjOrgao) url += `&cnpjOrgao=${cnpjOrgao}`;

        const response = await axios.get(url);
        res.json(response.data);
    } catch (error) {
        console.error('Erro ao buscar dados do PNCP:', error.message);
        res.status(500).json({ error: 'Erro interno ao consultar o PNCP.' });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
