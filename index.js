const express = require('express');
const app = express();
const port = 3000;

// Middleware essencial para que o Express consiga ler os dados enviados via formulário POST (req.body)
app.use(express.urlencoded({ extended: true }));

// Array em memória para armazenar os feedbacks
let feedbacks = [];

// ==========================================
// ROTA 1: Página Inicial (Formulário)
// ==========================================
app.get('/', (req, res) => {
    const html = `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <title>Coleta de Feedbacks</title>
            <style>body { font-family: Arial, sans-serif; padding: 20px; }</style>
        </head>
        <body>
            <h2>Deixe seu Feedback</h2>
            <form action="/feedbacks/enviar" method="POST">
                <label for="nome">Nome:</label><br>
                <input type="text" id="nome" name="nome" required><br><br>
                
                <label for="comentario">Comentário:</label><br>
                <textarea id="comentario" name="comentario" rows="4" required></textarea><br><br>
                
                <button type="submit">Enviar Feedback</button>
            </form>
            <br>
            <a href="/feedbacks/lista">Ver todos os feedbacks</a>
        </body>
        </html>
    `;
    res.send(html);
});

// ==========================================
// ROTA 2: Cadastro de Feedbacks
// ==========================================
app.post('/feedbacks/enviar', (req, res) => {
    const { nome, comentario } = req.body;
    
    // Criamos um ID único baseado no timestamp atual para facilitar a remoção depois
    const novoFeedback = {
        id: Date.now().toString(),
        nome: nome,
        comentario: comentario
    };
    
    feedbacks.push(novoFeedback);
    
    // Redireciona o usuário para a página de listagem
    res.redirect('/feedbacks/lista');
});

// ==========================================
// ROTA 3: Listagem de Feedbacks
// ==========================================
app.get('/feedbacks/lista', (req, res) => {
    // Mapeia o array de feedbacks para criar os itens da lista HTML
    const listaHtml = feedbacks.map(f => `
        <li style="margin-bottom: 15px;">
            <strong>${f.nome}</strong> diz: <br>
            <em>"${f.comentario}"</em>
            <br>
            <form action="/feedbacks/remover" method="POST" style="display:inline; margin-top: 5px;">
                <input type="hidden" name="id" value="${f.id}">
                <button type="submit" style="color: red;">Remover</button>
            </form>
        </li>
    `).join('');

    const html = `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <title>Lista de Feedbacks</title>
            <style>body { font-family: Arial, sans-serif; padding: 20px; }</style>
        </head>
        <body>
            <h2>Feedbacks dos Alunos</h2>
            <ul>
                ${feedbacks.length > 0 ? listaHtml : '<p>Nenhum feedback recebido ainda.</p>'}
            </ul>
            <br>
            <a href="/">Voltar para a página inicial</a>
        </body>
        </html>
    `;
    res.send(html);
});

// ==========================================
// ROTA 4: Remoção de Feedback
// ==========================================
app.post('/feedbacks/remover', (req, res) => {
    const { id } = req.body;
    
    // Filtra o array, mantendo apenas os feedbacks que NÃO possuem o ID enviado
    feedbacks = feedbacks.filter(f => f.id !== id);
    
    // Atualiza a página redirecionando novamente para a lista
    res.redirect('/feedbacks/lista');
});

// ==========================================
// Iniciando o Servidor
// ==========================================
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});