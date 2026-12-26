let btn = document.querySelectorAll(".product-actions button");
let count = document.querySelector(".cart-count");

let soma = 0;

btn.forEach((b) => {
    b.addEventListener("click", () => {

        soma += 1;

        count.textContent = soma;

    });
});