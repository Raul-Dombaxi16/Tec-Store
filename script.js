 
const criar = () => {
    const nome = prompt("Informe o nome do produto");
    const preco = Number(prompt("Informe o preço"));
    const categoria = prompt("Diga a categoria");
    const stock = Number(prompt("Informe o valor do stock"));

    

    return {
        nome: nome,
        preco: preco,
        stock: stock,
        categoria: categoria
    };
}

const produtos = [
    { nome: "Portátil", preco: 250000, stock: 8, categoria: "Computadores" },
    { nome: "Rato", preco: 5000, stock: 2, categoria: "Acessórios" },
    { nome: "Teclado", preco: 12000, stock: 15, categoria: "Acessórios" },
    { nome: "Monitor", preco: 85000, stock: 0, categoria: "Monitores" }
];


const containerHTML = document.querySelector("#produtos");


function adicionar() {
    const novo = criar();

    produtos.push(novo);
    renderizarProdutos();
}


function renderizarProdutos() {

    const novoProduto = produtos.map((produt) => {
        const desconto = produt.preco * 0.15;
        const precoComDesconto = produt.preco - desconto;
        const precoEmStock = produt.stock * produt.preco;

        const estado = produt.stock > 0
            ? "Disponível"
            : "Indisponível";

        return {
            nome: produt.nome,
            preco: produt.preco,
            stock: produt.stock,
            categoria: produt.categoria,
            EmStock: precoEmStock,
            precoComDesconto,
            Estado: estado
        };
    });

    const produtoHTML = novoProduto.map((produt) => {

        const classeEstado = produt.stock > 0
            ? "estado"
            : "estado sem-stock";

        return `
            <div class="card">

                <h3>${produt.nome}</h3>

                <h4 class="categoria">
                    ${produt.categoria}
                </h4>

                <p class="preco-antigo">
                    Preço antigo: ${produt.preco} Kz
                </p>

                <p class="preco-novo">
                    Preço novo: ${produt.precoComDesconto} Kz
                </p>

                <p>
                    Valor em stock: ${produt.EmStock} Kz
                </p>

                <span class="${classeEstado}">
                    ${produt.Estado}
                </span>

                <button class="add-button">
                    Adicionar ao carrinho
                </button>

            </div>
        `;
    });

    containerHTML.innerHTML = produtoHTML.join("");
}

// Seleccionar o botão
const btn = document.querySelector(".user-button");

btn.addEventListener("click", adicionar);

renderizarProdutos();
