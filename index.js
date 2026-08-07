const express = require("express");

const {
    cadastrarLivro,
    listarLivros,
    buscarLivro,
    removerLivro
} = require("./funcoes");

const app = express();

app.use(express.json());

app.post("/livros", (req, res) => {

    const { id, titulo, autor, ano } = req.body;

    if (
        id === undefined ||
        !titulo ||
        !autor ||
        ano === undefined
    ) {
        return res.status(400).json({
            erro: "Todos os campos (id, titulo, autor e ano) são obrigatórios."
        });
    }

    const resultado = cadastrarLivro(id, titulo, autor, ano);

    if (!resultado.sucesso) {
        return res.status(400).json({
            erro: resultado.mensagem
        });
    }

    res.status(201).json(resultado);
});

app.get("/livros", (req, res) => {
    res.json(listarLivros());
});

app.get("/livros/:id", (req, res) => {

    const id = Number(req.params.id);

    const livro = buscarLivro(id);

    if (!livro) {
        return res.status(404).json({
            erro: "Livro não encontrado."
        });
    }

    res.json(livro);
});

app.delete("/livros/:id", (req, res) => {

    const id = Number(req.params.id);

    const resultado = removerLivro(id);

    if (!resultado.sucesso) {
        return res.status(404).json({
            erro: resultado.mensagem
        });
    }

    res.json(resultado);
});

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});
