
const navToggle = document.querySelector("#navToggle");
const navLinks = document.querySelector("#navLinks");

function fecharMenu() {
    navLinks.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Abrir menu");
}

navToggle.addEventListener("click", () => {
    const menuAberto = navLinks.classList.toggle("is-open");

    navToggle.setAttribute("aria-expanded", menuAberto);
    navToggle.setAttribute(
        "aria-label",
        menuAberto ? "Fechar menu" : "Abrir menu"
    );
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", fecharMenu);
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        fecharMenu();
    }
});
