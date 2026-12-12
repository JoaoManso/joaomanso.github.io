"use strict";

// O Bootstrap gerencia a abertura do menu e dos painéis de objetivos.
const navigation = document.getElementById("menu-principal");
const menuButton = document.querySelector(".navbar-toggler");
const navigationLinks = navigation.querySelectorAll(".nav-link");

function closeMobileMenu() {
  if (navigation.classList.contains("show") && window.matchMedia("(max-width: 991.98px)").matches) {
    bootstrap.Collapse.getOrCreateInstance(navigation, { toggle: false }).hide();
  }
}

navigationLinks.forEach((link) => link.addEventListener("click", (event) => {
  if (!navigation.classList.contains("show") || !window.matchMedia("(max-width: 991.98px)").matches) return;
  const target = document.getElementById(link.hash.slice(1));
  if (!target) return;

  // Aguarda o menu fechar para calcular a posição correta da seção.
  event.preventDefault();
  navigation.addEventListener("hidden.bs.collapse", () => {
    if (window.location.hash !== link.hash) window.history.pushState(null, "", link.hash);
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "start" });
  }, { once: true });
  closeMobileMenu();
}));
navigation.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("show")) {
    closeMobileMenu();
    menuButton.focus();
  }
});

// O e-mail continua acessível como texto e link, mesmo sem JavaScript.
const emailLink = document.getElementById("email-contato");
const copyButton = document.getElementById("copiar-email");
const feedbackToast = document.getElementById("aviso-contato");
const feedbackMessage = document.getElementById("mensagem-contato");

copyButton.hidden = false;
copyButton.addEventListener("click", async () => {
  copyButton.disabled = true;
  try {
    if (!navigator.clipboard?.writeText) throw new Error("Cópia automática indisponível");
    const email = emailLink.getAttribute("href").slice("mailto:".length);
    await navigator.clipboard.writeText(email);
    feedbackMessage.textContent = "E-mail copiado. Você já pode colá-lo onde desejar.";
  } catch {
    feedbackMessage.textContent = "Não foi possível copiar automaticamente. Selecione o e-mail exibido na seção de contato e copie-o manualmente.";
  } finally {
    copyButton.disabled = false;
    bootstrap.Toast.getOrCreateInstance(feedbackToast).show();
  }
});
