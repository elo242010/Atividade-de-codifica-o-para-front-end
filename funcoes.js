const fs = require("fs");

const caminho = "./livros.json";

function lerLivros() {
    const dados = fs.readFileSync(caminho, "utf-8");
    return JSON.parse(dados);
}

function salvarLivros(livros) {
    fs.writeFileSync(caminho, JSON.stringify(livros, null, 2));
}

function cadastrarLivro(id, titulo, autor, ano) {
    const livros = lerLivros();

    const livroExistente = livros.find((livro) => livro.id === id);

    if (livroExistente) {
        return {
            sucesso: false,
            mensagem: "Já existe um livro com esse ID."
        };
    }

    const livro = {
        id,
        titulo,
        autor,
        ano
    };

    livros.push(livro);

    salvarLivros(livros);

    return {
        sucesso: true,
        mensagem: "Livro cadastrado com sucesso!",
        livro
    };
}

function listarLivros() {
    return lerLivros();
}

function buscarLivro(id) {
    const livros = lerLivros();
    return livros.find((livro) => livro.id === id);
}

function removerLivro(id) {
    const livros = lerLivros();

    const indice = livros.findIndex((livro) => livro.id === id);

    if (indice === -1) {
        return {
            sucesso: false,
            mensagem: "Livro não encontrado."
        };
    }

    livros.splice(indice, 1);

    salvarLivros(livros);

    return {
        sucesso: true,
        mensagem: "Livro removido com sucesso!"
    };
}

module.exports = {
    cadastrarLivro,
    listarLivros,
    buscarLivro,
    removerLivro
};
