// ===== ENTRAÎNEMENT : MANIPULATION DU DOM =====

const PRIX_GOURDE = 12;
let quantite = 0;

const boutonMoins = document.querySelector("#moins");
const boutonPlus = document.querySelector("#plus");
const affichageQuantite = document.querySelector("#quantite");
const affichageTotal = document.querySelector("#total");
const messageOffre = document.querySelector("#message");
const champQuantite = document.querySelector("#quantiteInput");
const champTotal = document.querySelector("#totalInput");

function updateQuantity() {
    const montantTotal = quantite * PRIX_GOURDE;

    affichageQuantite.textContent = quantite;
    affichageTotal.textContent = montantTotal;
    champQuantite.value = quantite;
    champTotal.value = montantTotal;
    messageOffre.classList.toggle("offre", quantite >= 5);
    messageOffre.textContent = quantite >= 5
        ? "Pack famille : livraison offerte !"
        : "";
}

updateQuantity();

boutonPlus.addEventListener('click', () => {
    if (quantite < 10) {
        quantite += 1;
        updateQuantity();
    }
});

boutonMoins.addEventListener('click', () => {
    if (quantite > 0) {
        quantite -= 1;
        updateQuantity();
    }
});
// Écris ton code ci-dessous
