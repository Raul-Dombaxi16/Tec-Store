// COLECAO DE PRODUTOS A SER ULIZADOS
const produtos = [
    // PRODUTOS MISTURADOS

    { nome: "MacBook Air M2", preco: 850000, stock: 5, categoria: "Computadores", avaliacao: 4.8 },
    { nome: "Logitech MX Master 3S", preco: 95000, stock: 6, categoria: "Acessórios", avaliacao: 4.9 },
    { nome: "Samsung Odyssey G5", preco: 320000, stock: 8, categoria: "Monitores", avaliacao: 4.6 },
    { nome: "iPhone 15", preco: 650000, stock: 12, categoria: "Smartphones", avaliacao: 4.8 },
    { nome: "iPad Air", preco: 480000, stock: 6, categoria: "Tablets", avaliacao: 4.7 },

    { nome: "Dell XPS 15", preco: 1200000, stock: 0, categoria: "Computadores", avaliacao: 4.5 },
    { nome: "Razer DeathAdder V3", preco: 75000, stock: 8, categoria: "Acessórios", avaliacao: 4.7 },
    { nome: "LG UltraGear 27", preco: 450000, stock: 1, categoria: "Monitores", avaliacao: 4.8 },
    { nome: "Samsung Galaxy S24 Ultra", preco: 1150000, stock: 3, categoria: "Smartphones", avaliacao: 4.9 },
    { nome: "Xiaomi Pad 6", preco: 350000, stock: 7, categoria: "Tablets", avaliacao: 4.5 },

    { nome: "HP Pavilion 15", preco: 420000, stock: 7, categoria: "Computadores", avaliacao: 4.2 },
    { nome: "Keychron K2", preco: 110000, stock: 3, categoria: "Acessórios", avaliacao: 4.9 },
    { nome: "Dell UltraSharp 24", preco: 280000, stock: 0, categoria: "Monitores", avaliacao: 4.4 },
    { nome: "Google Pixel 8 Pro", preco: 720000, stock: 2, categoria: "Smartphones", avaliacao: 4.7 },
    { nome: "Samsung Galaxy Tab S9", preco: 620000, stock: 4, categoria: "Tablets", avaliacao: 4.8 },

    { nome: "Lenovo ThinkPad E14", preco: 580000, stock: 4, categoria: "Computadores", avaliacao: 4.6 },
    { nome: "Sony WH-1000XM5", preco: 210000, stock: 5, categoria: "Acessórios", avaliacao: 4.9 },
    { nome: "ASUS TUF Gaming 27", preco: 390000, stock: 9, categoria: "Monitores", avaliacao: 4.7 },
    { nome: "Xiaomi Redmi Note 13", preco: 180000, stock: 10, categoria: "Smartphones", avaliacao: 4.3 },
    { nome: "Lenovo Tab P12", preco: 390000, stock: 5, categoria: "Tablets", avaliacao: 4.5 },

    { nome: "ASUS VivoBook 15", preco: 390000, stock: 9, categoria: "Computadores", avaliacao: 4.3 },
    { nome: "HyperX Cloud III", preco: 85000, stock: 15, categoria: "Acessórios", avaliacao: 4.8 },
    { nome: "AOC Gaming 24G2", preco: 220000, stock: 7, categoria: "Monitores", avaliacao: 4.6 },
    { nome: "OnePlus 12", preco: 780000, stock: 4, categoria: "Smartphones", avaliacao: 4.7 },
    { nome: "Huawei MatePad 11", preco: 320000, stock: 3, categoria: "Tablets", avaliacao: 4.4 },

    { nome: "Acer Aspire 5", preco: 350000, stock: 6, categoria: "Computadores", avaliacao: 4.1 },
    { nome: "JBL Tune 760NC", preco: 65000, stock: 9, categoria: "Acessórios", avaliacao: 4.5 },
    { nome: "MSI Optix G241", preco: 260000, stock: 4, categoria: "Monitores", avaliacao: 4.3 },
    { nome: "OPPO Reno 11", preco: 390000, stock: 7, categoria: "Smartphones", avaliacao: 4.4 },
    { nome: "Amazon Fire HD 10", preco: 150000, stock: 12, categoria: "Tablets", avaliacao: 4.2 },

    { nome: "Lenovo IdeaPad 3", preco: 310000, stock: 12, categoria: "Computadores", avaliacao: 4.2 },
    { nome: "Webcam Logitech C920", preco: 65000, stock: 4, categoria: "Acessórios", avaliacao: 4.6 },
    { nome: "BenQ MOBIUZ EX2710", preco: 410000, stock: 2, categoria: "Monitores", avaliacao: 4.7 },
    { nome: "Vivo X100 Pro", preco: 890000, stock: 3, categoria: "Smartphones", avaliacao: 4.8 },
    { nome: "Honor Pad 9", preco: 280000, stock: 6, categoria: "Tablets", avaliacao: 4.5 },

    { nome: "HP EliteBook 840", preco: 690000, stock: 2, categoria: "Computadores", avaliacao: 4.6 },
    { nome: "Logitech Brio 4K", preco: 180000, stock: 2, categoria: "Acessórios", avaliacao: 4.8 },
    { nome: "Samsung Smart Monitor M5", preco: 350000, stock: 5, categoria: "Monitores", avaliacao: 4.5 },
    { nome: "Motorola Edge 40", preco: 380000, stock: 6, categoria: "Smartphones", avaliacao: 4.3 },
    { nome: "OPPO Pad Air", preco: 240000, stock: 8, categoria: "Tablets", avaliacao: 4.3 },

    { nome: "Dell Inspiron 15", preco: 450000, stock: 8, categoria: "Computadores", avaliacao: 4.4 },
    { nome: "Anker USB-C Hub", preco: 55000, stock: 11, categoria: "Acessórios", avaliacao: 4.6 },
    { nome: "LG UltraWide 29", preco: 390000, stock: 3, categoria: "Monitores", avaliacao: 4.7 },
    { nome: "Huawei P60 Pro", preco: 750000, stock: 0, categoria: "Smartphones", avaliacao: 4.4 },
    { nome: "Nokia T21", preco: 190000, stock: 0, categoria: "Tablets", avaliacao: 4.0 },

    { nome: "ASUS ROG Strix G16", preco: 1350000, stock: 3, categoria: "Computadores", avaliacao: 4.9 },
    { nome: "UGREEN USB-C Adapter", preco: 18000, stock: 20, categoria: "Acessórios", avaliacao: 4.4 },
    { nome: "HP M24f Monitor", preco: 190000, stock: 12, categoria: "Monitores", avaliacao: 4.2 },
    { nome: "Nothing Phone 2", preco: 680000, stock: 2, categoria: "Smartphones", avaliacao: 4.6 },
    { nome: "Realme Pad 2", preco: 210000, stock: 9, categoria: "Tablets", avaliacao: 4.1 },

    { nome: "MSI Katana 15", preco: 1100000, stock: 5, categoria: "Computadores", avaliacao: 4.5 },
    { nome: "Samsung T7 SSD 1TB", preco: 125000, stock: 6, categoria: "Acessórios", avaliacao: 4.8 },
    { nome: "Philips 242E1GAJ", preco: 210000, stock: 6, categoria: "Monitores", avaliacao: 4.3 },
    { nome: "Realme 12 Pro+", preco: 360000, stock: 4, categoria: "Smartphones", avaliacao: 4.4 },
    { nome: "TCL Tab 11", preco: 230000, stock: 4, categoria: "Tablets", avaliacao: 4.2 },

    { nome: "Acer Nitro 5", preco: 950000, stock: 0, categoria: "Computadores", avaliacao: 4.5 },
    { nome: "SanDisk Extreme 256GB", preco: 35000, stock: 13, categoria: "Acessórios", avaliacao: 4.7 },
    { nome: "ViewSonic VX2458", preco: 230000, stock: 0, categoria: "Monitores", avaliacao: 4.1 },
    { nome: "Google Pixel 8", preco: 490000, stock: 5, categoria: "Smartphones", avaliacao: 4.6 },
    { nome: "Alcatel 3T 10", preco: 125000, stock: 7, categoria: "Tablets", avaliacao: 3.9 },

    { nome: "Lenovo Legion 5", preco: 1250000, stock: 4, categoria: "Computadores", avaliacao: 4.8 },
    { nome: "Baseus 65W Charger", preco: 32000, stock: 8, categoria: "Acessórios", avaliacao: 4.5 },
    { nome: "Dell S2722DGM", preco: 480000, stock: 4, categoria: "Monitores", avaliacao: 4.8 },
    { nome: "Samsung Galaxy S24", preco: 590000, stock: 2, categoria: "Smartphones", avaliacao: 4.5 },
    { nome: "Lenovo Tab M10", preco: 175000, stock: 11, categoria: "Tablets", avaliacao: 4.1 },

    { nome: "HP Victus 16", preco: 980000, stock: 6, categoria: "Computadores", avaliacao: 4.6 },
    { nome: "Apple Magic Mouse", preco: 115000, stock: 3, categoria: "Acessórios", avaliacao: 4.7 },
    { nome: "ASUS ProArt PA278QV", preco: 520000, stock: 2, categoria: "Monitores", avaliacao: 4.9 },
    { nome: "Xiaomi 13T Pro", preco: 520000, stock: 6, categoria: "Smartphones", avaliacao: 4.6 },
    { nome: "Samsung Galaxy Tab A9", preco: 180000, stock: 10, categoria: "Tablets", avaliacao: 4.4 },

    { nome: "Microsoft Surface Laptop 5", preco: 1050000, stock: 2, categoria: "Computadores", avaliacao: 4.7 },
    { nome: "Logitech MX Keys Mini", preco: 125000, stock: 5, categoria: "Acessórios", avaliacao: 4.8 },
    { nome: "Acer Nitro VG240Y", preco: 205000, stock: 10, categoria: "Monitores", avaliacao: 4.4 },
    { nome: "OnePlus Nord 3", preco: 350000, stock: 8, categoria: "Smartphones", avaliacao: 4.3 },
    { nome: "Xiaomi Redmi Pad SE", preco: 165000, stock: 13, categoria: "Tablets", avaliacao: 4.2 },

    { nome: "Samsung Galaxy Book3", preco: 890000, stock: 7, categoria: "Computadores", avaliacao: 4.5 },
    { nome: "Logitech G502 Hero", preco: 65000, stock: 0, categoria: "Acessórios", avaliacao: 4.3 },
    { nome: "Samsung Odyssey G7", preco: 620000, stock: 3, categoria: "Monitores", avaliacao: 4.9 },
    { nome: "Samsung Galaxy S24", preco: 590000, stock: 2, categoria: "Smartphones", avaliacao: 4.5 },
    { nome: "iPad Mini 6", preco: 420000, stock: 5, categoria: "Tablets", avaliacao: 4.6 },

    { nome: "Dell Latitude 5440", preco: 760000, stock: 3, categoria: "Computadores", avaliacao: 4.5 },
    { nome: "Kingston DataTraveler 128GB", preco: 15000, stock: 0, categoria: "Acessórios", avaliacao: 4.1 },
    { nome: "Gigabyte M27Q", preco: 440000, stock: 5, categoria: "Monitores", avaliacao: 4.7 },
    { nome: "Huawei Nova 12", preco: 320000, stock: 5, categoria: "Smartphones", avaliacao: 4.2 },
    { nome: "Huawei MatePad SE", preco: 195000, stock: 6, categoria: "Tablets", avaliacao: 4.0 },

    { nome: "ASUS ZenBook 14", preco: 920000, stock: 1, categoria: "Computadores", avaliacao: 4.6 },
    { nome: "Redragon M711 Cobra", preco: 28000, stock: 15, categoria: "Acessórios", avaliacao: 4.4 },
    { nome: "Lenovo ThinkVision T24i", preco: 275000, stock: 8, categoria: "Monitores", avaliacao: 4.3 },
    { nome: "Motorola G84", preco: 220000, stock: 11, categoria: "Smartphones", avaliacao: 4.1 },
    { nome: "Samsung Galaxy Tab S9 FE", preco: 450000, stock: 3, categoria: "Tablets", avaliacao: 4.5 },

    { nome: "Huawei MateBook D15", preco: 480000, stock: 10, categoria: "Computadores", avaliacao: 4.3 },
    { nome: "Logitech G Pro X Keyboard", preco: 145000, stock: 4, categoria: "Acessórios", avaliacao: 4.8 },
    { nome: "Xiaomi Mi Desktop Monitor 27", preco: 240000, stock: 6, categoria: "Monitores", avaliacao: 4.4 },
    { nome: "Vivo V30", preco: 410000, stock: 9, categoria: "Smartphones", avaliacao: 4.5 },
    { nome: "iPad Pro M2", preco: 950000, stock: 2, categoria: "Tablets", avaliacao: 4.8 },

    { nome: "Lenovo IdeaPad 3 Gen 8", preco: 330000, stock: 5, categoria: "Computadores", avaliacao: 4.0 },
    { nome: "Cooler Master NotePal X3", preco: 45000, stock: 7, categoria: "Acessórios", avaliacao: 4.3 },
    { nome: "AOC Agon Pro AG276QZD", preco: 780000, stock: 2, categoria: "Monitores", avaliacao: 4.9 },
    { nome: "OPPO Find X7", preco: 850000, stock: 1, categoria: "Smartphones", avaliacao: 4.7 },
    { nome: "Microsoft Surface Pro 9", preco: 1100000, stock: 1, categoria: "Tablets", avaliacao: 4.6 },

    { nome: "HP ProBook 450 G10", preco: 620000, stock: 4, categoria: "Computadores", avaliacao: 4.4 },
    { nome: "Anker Soundcore Q45", preco: 95000, stock: 5, categoria: "Acessórios", avaliacao: 4.6 },
    { nome: "Xiaomi Mi Monitor 2K", preco: 310000, stock: 3, categoria: "Monitores", avaliacao: 4.5 },
    { nome: "Huawei Nova 12 SE", preco: 270000, stock: 7, categoria: "Smartphones", avaliacao: 4.0 },
    { nome: "Honor Pad X9", preco: 250000, stock: 6, categoria: "Tablets", avaliacao: 4.4 },

    { nome: "ASUS ExpertBook B5", preco: 820000, stock: 2, categoria: "Computadores", avaliacao: 4.7 },
    { nome: "JBL Quantum 400", preco: 105000, stock: 4, categoria: "Acessórios", avaliacao: 4.5 },
    { nome: "MSI MAG 274QRF", preco: 490000, stock: 3, categoria: "Monitores", avaliacao: 4.6 },
    { nome: "Motorola Edge 50 Pro", preco: 560000, stock: 5, categoria: "Smartphones", avaliacao: 4.5 },
    { nome: "Lenovo Tab M11", preco: 220000, stock: 8, categoria: "Tablets", avaliacao: 4.3 },

    { nome: "Acer Swift Go 14", preco: 720000, stock: 3, categoria: "Computadores", avaliacao: 4.6 },
    { nome: "SteelSeries Rival 5", preco: 85000, stock: 6, categoria: "Acessórios", avaliacao: 4.7 },
    { nome: "Philips Evnia 27M2N", preco: 430000, stock: 2, categoria: "Monitores", avaliacao: 4.5 },
    { nome: "Realme GT 6", preco: 470000, stock: 4, categoria: "Smartphones", avaliacao: 4.6 },
    { nome: "Xiaomi Redmi Pad Pro", preco: 290000, stock: 7, categoria: "Tablets", avaliacao: 4.5 }
];
// FIM LISTA DE PRODUTOS

// =====================================
// REUTILIZEI A LISTA DE PRODUTOS PARA CRIAR NOVO ARRAY DE PRODUTOS
// ===========================================

    let categorias={
        computadores:0,
        monitores:0,
        acessorios:0,
        tablets:0,
        smartPhones:0
    }
let produtosNovos=produtos.map((produt,id) => {
   
    const percentual=0.1;
    const desconto=produt.preco - (produt.preco*percentual)
    let estado= produt.stock  > 0
            ? "Disponível"
            : "Indisponível";
    let stockTotal=produt.preco * produt.stock
    let img = "";



if (produt.categoria.toLowerCase() === "computadores") {
    img = `assets/img/computers/OIP (${categorias.computadores++}).webp`;
}

if (produt.categoria.toLowerCase() === "acessórios") {
    img = `assets/img/acessory/OIP (${categorias.acessorios++}).webp`;
}

if (produt.categoria.toLowerCase() === "monitores") {
    img = `assets/img/munitors/OIP (${categorias.monitores}).webp`;
}

if (produt.categoria.toLowerCase() === "tablets") {
    img = `assets/img/tablets/OIP (${categorias.tablets}).webp`;
}

if (produt.categoria.toLowerCase() === "smartphones") {
    img = `assets/img/smartphones/OIP (${categorias.smartPhones}).webp`;
}
            
    return {
        id:id,
        nome: produt.nome,
        preco: produt.preco,
        stock: produt.stock,
        categoria: produt.categoria,
        EmStock:stockTotal ,
        precoComDesconto:desconto,
        Estado: estado,
        img:img,
        aval:produt.avaliacao

    }
})

// =========================================
// FIM RECRIAÇÃO
// ========================================


// PEGUEI O CONTAINER DE PRODTUTOS NO HTML
let container=document.querySelector(".products-grid");

// INSERÇÃO DOS PRODUTOS FORMATADOS NO HTML
const produtosHTML = produtosNovos.map((produto) => {

    
    return `
        <article class="product-card" data-number=${produto.id}>

                    <div class="product-image">

                        <span class="product-badge">-10%</span>

                        <img
                            src="${produto.img}"
                            alt="${produto.nome}"
                        >

                    </div>

                    <div class="product-details">

                        <span class="product-category">
                            ${produto.categoria}
                        </span>

                        <h3>${produto.nome}</h3>

                        <div class="product-rating">
                            <i class="fa-solid fa-star"></i>
                            <span>${produto.aval}</span>
                        </div>

                        <div class="product-price">
                            <span class="current-price">${produto.precoComDesconto} Kz</span>
                            <del>${produto.preco} Kz</del>
                        </div>

                        <div class="product-actions">

                            <button class="add-cart-button" type="button" data-numero=${produto.id}>
                                Adicionar ao carrinho
                            </button>

                        </div>

                    </div>

                </article>

    `;
});



container.innerHTML = produtosHTML.join("");
// FIM RENDERIZAÇÃO


// SELECIONEI EVENTO HOVER AOS CARDS PARA APARIÇÃO DOS BOTÕES
const products=document.querySelectorAll(".product-card");

// PERCORRI CADA ELEMENTO APLICANDO O EVENTO E AÇÃO
products.forEach((arg) => {
    const btn = arg.querySelector(".product-actions button");

    arg.addEventListener("mouseenter", () => {
        btn.classList.add("visible");
    });

    arg.addEventListener("mouseleave", () => {
        btn.classList.remove("visible");
    });
});
// FIM EVENTO

// SELECAO DO CABECALHO E BOTÃO RESPONSIVO
const menuBtn = document.querySelector(".responsive-btn");
const navMenu = document.querySelector(".nav-menu");

// FUNCAO APLICADA PARA FAZER APARECER E DESAPARECER O MENU
menuBtn.addEventListener("click", () => {

    menuBtn.classList.toggle("active");
    navMenu.classList.toggle("open");

});
// FIM ACAO

// Selecionei o input para pesquisa de produtos
let search=document.querySelector("#search-product");
 

// Chequei os produtos usando filter, e mostrando na tela

let totalProdutosList=document.querySelector("#mostrar-resultado");
totalProdutosList.textContent=produtosNovos.length;

search.addEventListener("input",()=>{
    let res=search.value.toLowerCase().trim();
   
    let disp=produtosNovos.filter(b=>{
        return b.nome.toLowerCase().trim().includes(res) || b.categoria.toLowerCase().trim().includes(res) ;
    })

    let fimProdutos=disp.map(b=>{
        return `<article class="product-card">

                    <div class="product-image">

                        <span class="product-badge">-10%</span>

                        <img
                            src="${b.img}"
                            alt="${b.nome}"
                        >

                    </div>

                    <div class="product-details">

                        <span class="product-category">
                            ${b.categoria}
                        </span>

                        <h3>${b.nome}</h3>

                        <div class="product-rating">
                            <i class="fa-solid fa-star"></i>
                            <span>${b.aval}</span>
                        </div>

                        <div class="product-price">
                            <span class="current-price">${b.precoComDesconto} Kz</span>
                            <del>${b.preco} Kz</del>
                        </div>

                        <div class="product-actions">

                            <button class="add-cart-button" type="button" data-numero=${b.id}>
                                Adicionar ao carrinho
                            </button>

                        </div>

                    </div>

                </article>

    `

    })

    container.innerHTML=fimProdutos.join(" ")
function ativarHover() {
    document.querySelectorAll(".product-card").forEach((card) => {
        const btn = card.querySelector(".product-actions button");

        card.addEventListener("mouseenter", () => btn.classList.add("visible"));
        card.addEventListener("mouseleave", () => btn.classList.remove("visible"));
    });
}

ativarHover(); 

    
    totalProdutosList.innerHTML=`${disp.length} `    

})

let filtrosBtn=document.querySelectorAll("button[class=filter-button]");

filtrosBtn.forEach(b=>{
    b.addEventListener("click", () => {
        let view=b.dataset.category.toLowerCase();
        let result=produtosNovos.filter(b =>{
            return b.nome.toLowerCase().trim().includes(view) || b.categoria.toLowerCase().trim().includes(view)
        })

        container.innerHTML=result.map(b=>{
            return `<article class="product-card">

                    <div class="product-image">

                        <span class="product-badge">-10%</span>

                        <img
                            src="${b.img}"
                            alt="${b.nome}"
                        >

                    </div>

                    <div class="product-details">

                        <span class="product-category">
                            ${b.categoria}
                        </span>

                        <h3>${b.nome}</h3>

                        <div class="product-rating">
                            <i class="fa-solid fa-star"></i>
                            <span>${b.aval}</span>
                        </div>

                        <div class="product-price">
                            <span class="current-price">${b.precoComDesconto} Kz</span>
                            <del>${b.preco} Kz</del>
                        </div>

                        <div class="product-actions">

                            <button class="add-cart-button" type="button" data-numero=${b.id}>
                                Adicionar ao carrinho
                            </button>

                        </div>

                    </div>

                </article>

    `
        }).join("")

        function ativarHover() {
    document.querySelectorAll(".product-card").forEach((card) => {
        const btn = card.querySelector(".product-actions button");

        card.addEventListener("mouseenter", () => btn.classList.add("visible"));
        card.addEventListener("mouseleave", () => btn.classList.remove("visible"));
    });
}

ativarHover(); 



        
    })
})
// ============================================
// SISTEMA DO CARRINHO
// ============================================

let produtCarrinho = [];

let valorCarrinho = document.querySelector("#total");
let listaProduts = document.querySelector(".lista-produtos");

// Identificador único para cada entrada do carrinho
let proximoIdCarrinho = 1;


// ============================================
// FUNÇÃO PARA CALCULAR O TOTAL
// ============================================

function somar(valor) {
    let result = 0;

    for (let j = 0; j < valor.length; j += 1) {
        result += valor[j].precoComDesconto;
    }

    return result;
}


// ============================================
// FUNÇÃO PARA MOSTRAR OS PRODUTOS NO CARRINHO
// ============================================
let indicator=document.querySelector(".carton-count");
let indicador=document.querySelector(".cart-count");
function mostrarCarrinho() {

    listaProduts.innerHTML = produtCarrinho.map((b) => {

        return `
            <div class="produto-carrinho">

                <img src="${b.img}" alt="${b.nome}">

                <div class="produto-info">
                    <h3>${b.nome}</h3>
                    <p>${b.precoComDesconto} Kz</p>
                </div>

                <button
                    class="remover"
                    data-id-carrinho="${b.idCarrinho}"
                >
                    Remover
                </button>

            </div>
        `;

    }).join("");

    // Atualizar o valor total
    valorCarrinho.textContent = somar(produtCarrinho);
    indicador.textContent=produtCarrinho.length
    indicator.textContent=produtCarrinho.length


    
}


// ============================================
// ADICIONAR PRODUTOS AO CARRINHO
// ============================================

// Delegação de eventos no container dos produtos
container.addEventListener("click", (e) => {

    const botaoAdicionar = e.target.closest(".add-cart-button");

    if (!botaoAdicionar) {
        return;
    }

    let id = Number(botaoAdicionar.dataset.numero);

    // Procurar o produto original
    let produtoSelecionado = produtosNovos.find(p => p.id === id);

    if (!produtoSelecionado) {
        return;
    }

    // Criar um novo objeto para a entrada do carrinho
    let entradaCarrinho = {
        id: produtoSelecionado.id,
        idCarrinho: proximoIdCarrinho,
        nome: produtoSelecionado.nome,
        preco: produtoSelecionado.preco,
        precoComDesconto: produtoSelecionado.precoComDesconto,
        stock: produtoSelecionado.stock,
        categoria: produtoSelecionado.categoria,
        Estado: produtoSelecionado.Estado,
        img: produtoSelecionado.img,
        aval: produtoSelecionado.aval

    };

    // Guardar a nova entrada
    produtCarrinho.push(entradaCarrinho);
    // Preparar o próximo identificador
    proximoIdCarrinho++;
    // Atualizar o carrinho
    mostrarCarrinho();

});


// ============================================
// CONTROLAR VISIBILIDADE DO CARRINHO
// ============================================

const carrinhoCardContainer = document.querySelector(".carrinho");
const btnCarrinhoIcone = document.querySelector(".cart-button");

let visualizar = () => carrinhoCardContainer.classList.toggle("ative");

btnCarrinhoIcone.addEventListener("click", visualizar);


// ============================================
// MELHOREI FUNCIONALIDADE REMOVER PRODUTOS DO CARRINHO
// ============================================



let contentor = document.querySelector(".carrinho");


contentor.addEventListener("click", (e) => {

    // REMOVER PRODUTO
    const botaoRemover = e.target.closest(".remover");

    if (botaoRemover) {
        const idCarrinho = Number(botaoRemover.dataset.idCarrinho);

        produtCarrinho = produtCarrinho.filter(produto => {
            return produto.idCarrinho !== idCarrinho;
        });

        mostrarCarrinho();
        return;
    }

    // FINALIZAR COMPRA
    const botaoFinalizar = e.target.closest(".finalizar");

    if (botaoFinalizar) {

        const formulario = document.querySelector(".form-cliente");

        // Validar os campos obrigatórios
        if (!formulario.checkValidity()) {
            formulario.reportValidity();
            return;
        }

        // Impedir encomendas sem produtos
        if (produtCarrinho.length === 0) {
            alert("O teu carrinho está vazio!");
            return;
        }

        const dados = new FormData(formulario);

        const nomeCliente = dados.get("nome");
        const telefoneCliente = dados.get("telefone");

        const produtosTexto = produtCarrinho.map((produto, index) => {
            return `${index + 1}. ${produto.nome} - ${produto.precoComDesconto} Kz`;
        }).join("\n");

        const msg = `Olá TechStore! Sou ${nomeCliente}. O meu contacto: ${telefoneCliente}. Gostaria de encomendar:\n
        ${produtosTexto}

Total: ${valorCarrinho.textContent} Kz`;

        const url = `https://wa.me/244942252523?text=${encodeURIComponent(msg)}`;

        window.open(url, "_blank");
    }

});




