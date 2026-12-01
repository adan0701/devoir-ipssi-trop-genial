// ===== ENTRAÎNEMENT : MANIPULATION DU DOM =====

const PRIX_GOURDE = 12;
let quantite = 0;

const buttonMinus = document.querySelector("#moins");
const buttonPlus = document.querySelector("#plus");
const variableQuantity = document.querySelector("#quantite");
const variableTotal = document.querySelector("#total");
const variableMessage = document.querySelector("#message");

buttonPlus.addEventListener('click', () => {

    if(quantite < 10) {
        quantite = quantite + 1
        variableQuantity.textContent = quantite;
        variableTotal.textContent = quantite * PRIX_GOURDE
        variableMessage.classList.toggle("offre", quantite >= 5)
        if(quantite >= 5) {
            variableMessage.textContent = "Pack famille : livraison offerte !";
        } else {
            variableMessage.textContent = "";
        }
    }

})

buttonMinus.addEventListener('click', () => {

    if(quantite > 0) {
        quantite = quantite - 1
        variableQuantity.textContent = quantite;
        variableTotal.textContent = quantite * PRIX_GOURDE
        variableMessage.classList.toggle("offre", quantite >= 5)
        if(quantite >= 5) {
            variableMessage.textContent = "Pack famille : livraison offerte !";
        } else {
            variableMessage.textContent = "";
        }
    }

})
// Écris ton code ci-dessous
