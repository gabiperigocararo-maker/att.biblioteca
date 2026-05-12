const prompt = require('prompt-sync')();
const Livro = require('./Livro');

const livros = [];

let opcao = null;

while (opcao != 0) {

    console.log("\n--- BIBLIOTECA ---");
    console.log("1 - Cadastrar livro");
    console.log("2 - Listar livros");
    console.log("3 - Alterar livro");
    console.log("4 - Estatísticas");
    console.log("0 - Sair");

    opcao = parseInt(prompt("Opção: "));

    if (isNaN(opcao)) {
        console.log("Digite um número válido!");
        continue;
    }

    switch (opcao) {

        case 1:

            let titulo = prompt("Título: ");
            let autor = prompt("Autor: ");
            let genero = prompt("Gênero: ");
            let anoPub = parseInt(prompt("Ano de publicação: "));
            let numPaginas = parseInt(prompt("Número de páginas: "));

            let novoLivro = new Livro(
                titulo,
                autor,
                genero,
                anoPub,
                numPaginas
            );

            livros.push(novoLivro);

            console.log("Livro cadastrado!");
            break;

        case 2:

            if (livros.length === 0) {

                console.log("Nenhum livro cadastrado!");

            } else {

                console.log("\n--- LIVROS ---");

                livros.forEach((livro, indice) => {

                    console.log(
                        `[${indice}] ${livro.getInfo()}`
                    );

                });

            }

            break;

        case 3:

            if (livros.length === 0) {

                console.log("Nenhum livro cadastrado!");
                break;

            }

            console.log("\n--- LIVROS DISPONÍVEIS ---");

            livros.forEach((livro, indice) => {

                console.log(
                    `[${indice}] ${livro.getInfo()}`
                );

            });

            let indice = parseInt(
                prompt("Digite o índice do livro: ")
            );

            if (
                isNaN(indice) ||
                indice < 0 ||
                indice >= livros.length
            ) {

                console.log("Índice inválido!");
                break;

            }

            let livroSelecionado = livros[indice];

            let novoTitulo = prompt(
                `Título (${livroSelecionado.titulo}): `
            );

            if (novoTitulo.trim() !== "") {

                livroSelecionado.titulo = novoTitulo;

            }

            let novoAutor = prompt(
                `Autor (${livroSelecionado.autor}): `
            );

            if (novoAutor.trim() !== "") {

                livroSelecionado.autor = novoAutor;

            }

            let novoGenero = prompt(
                `Gênero (${livroSelecionado.genero}): `
            );

            if (novoGenero.trim() !== "") {

                livroSelecionado.genero = novoGenero;

            }

            let novoAno = prompt(
                `Ano (${livroSelecionado.anoPub}): `
            );

            if (novoAno.trim() !== "") {

                livroSelecionado.anoPub =
                    parseInt(novoAno);

            }

            let novasPaginas = prompt(
                `Páginas (${livroSelecionado.numPaginas}): `
            );

            if (novasPaginas.trim() !== "") {

                livroSelecionado.numPaginas =
                    parseInt(novasPaginas);

            }

            console.log("Livro alterado!");
            break;

        case 4:

            if (livros.length === 0) {

                console.log("Nenhum livro cadastrado!");
                break;

            }

            let auxiliar = new Livro();

            let generos =
                auxiliar.contarPorGenero(livros);

            console.log("\n--- QUANTIDADE POR GÊNERO ---");

            for (let genero in generos) {

                console.log(
                    `${genero}: ${generos[genero]}`
                );

            }

            let media =
                auxiliar.mediaNumPaginas(livros);

            console.log(
                `\nMédia de páginas: ${media.toFixed(2)}`
            );

            break;

        case 0:

            console.log("Programa encerrado!");
            break;

        default:

            console.log("Opção inválida!");

    }

}