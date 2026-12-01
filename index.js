// ===== ENTRAÎNEMENT : MANIPULATION DU DOM =====

const PRIX_GOURDE = 12;
let quantite = 0;

const buttonMinus = document.querySelector("#moins");
const buttonPlus = document.querySelector("#plus");
const variableQuantity = document.querySelector("#quantite");
const variableTotal = document.querySelector("#total");
const variableMessage = document.querySelector("#message");
const variableQuantityInput = document.querySelector("#quantiteInput");
const variableTotalInput = document.querySelector("#totalInput");

function updateQuantity() {
    const total = quantite * PRIX_GOURDE;

    variableQuantity.textContent = quantite;
    variableTotal.textContent = total;
    variableQuantityInput.value = quantite;
    variableTotalInput.value = total;
    variableMessage.classList.toggle("offre", quantite >= 5);
    variableMessage.textContent = quantite >= 5
        ? "Pack famille : livraison offerte !"
        : "";
}

updateQuantity();

buttonPlus.addEventListener('click', () => {
    if (quantite < 10) {
        quantite += 1;
        updateQuantity();
    }
});

buttonMinus.addEventListener('click', () => {
    if (quantite > 0) {
        quantite -= 1;
        updateQuantity();
    }
});
// Écris ton code ci-dessous
