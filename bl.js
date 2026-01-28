document.addEventListener("DOMContentLoaded", () => {

    // ===== PESQUISA =====
    window.pesquisar = function () {
        const input = document.getElementById("searchInput");
        const produtos = document.querySelectorAll(".dish");

        if (!input) return;

        const filtro = input.value.toLowerCase();

        produtos.forEach(produto => {
            const texto = produto.innerText.toLowerCase();
            produto.style.display = texto.includes(filtro) ? "block" : "none";
        });
    };

    // ===== MODAL DE IMAGEM =====
    window.abrirModal = function (img) {
        const modal = document.getElementById("imageModal");
        const modalImg = document.getElementById("modalImg");

        if (!modal || !modalImg) return;

        modal.style.display = "flex";
        modalImg.src = img.src;
    };

    window.fecharModal = function () {
        const modal = document.getElementById("imageModal");
        if (modal) modal.style.display = "none";
    };

    // ===== CARRINHO =====
    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    function atualizarContador() {
        const contador = document.querySelector(".cart-count");
        if (!contador) return;

        const total = carrinho.reduce((soma, item) => soma + item.qtd, 0);
        contador.textContent = total;
    }

    document.querySelectorAll(".add-cart").forEach(botao => {
        botao.addEventListener("click", () => {

            const id = botao.dataset.id;
            const nome = botao.dataset.name;
            const preco = parseFloat(botao.dataset.price);
            const img = botao.dataset.img || "";

            const existente = carrinho.find(p => p.id === id);

            if (existente) {
                existente.qtd++;
            } else {
                carrinho.push({
                    id,
                    nome,
                    preco,
                    img,
                    qtd: 1
                });
            }

            localStorage.setItem("carrinho", JSON.stringify(carrinho));
            atualizarContador();

            botao.textContent = "Adicionado ✓";
            botao.disabled = true;

            setTimeout(() => {
                botao.textContent = "Comprar";
                botao.disabled = false;
            }, 1000);
        });
    });

    atualizarContador();
});
