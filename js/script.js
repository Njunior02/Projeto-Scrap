const bubble = document.getElementById("speechBubble");

const mensagemPadrao =
"👋 Olá! Eu sou o Q-Lear. Passe o mouse pelos itens da página para saber mais.";

bubble.textContent = mensagemPadrao;

document.querySelectorAll("[data-qlear]").forEach(item => {

    item.addEventListener("mouseenter", () => {

        bubble.style.opacity = "0";

        setTimeout(() => {

            bubble.textContent = item.dataset.qlear;

            bubble.style.opacity = "1";

        }, 150);

    });

    item.addEventListener("mouseleave", () => {

        bubble.style.opacity = "0";

        setTimeout(() => {

            bubble.textContent = mensagemPadrao;

            bubble.style.opacity = "1";

        }, 150);

    });

});