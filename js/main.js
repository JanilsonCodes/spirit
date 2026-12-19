const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".desktop-nav");

menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));

// Animações de entrada ao entrar no ecrã.
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Controlos dos carrosséis.
document.querySelectorAll("[data-prev], [data-next]").forEach(button => {
  button.addEventListener("click", () => {
    const id = button.dataset.next || button.dataset.prev;
    const carousel = document.querySelector(`[data-carousel="${id}"]`);
    if (!carousel) return;
    const card = carousel.querySelector(".product-card");
    const amount = card ? card.getBoundingClientRect().width + 22 : 320;
    carousel.scrollBy({ left: button.hasAttribute("data-next") ? amount : -amount, behavior: "smooth" });
  });
});

// Botão voltar ao topo.
const backTop = document.getElementById("backTop");
window.addEventListener("scroll", () => {
  backTop?.classList.toggle("visible", window.scrollY > 600);
}, { passive: true });
backTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

document.getElementById("year").textContent = new Date().getFullYear();

// Instalação PWA quando o navegador disponibiliza o prompt.
let installPrompt = null;
const installButton = document.getElementById("installButton");
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  installPrompt = event;
  installButton.hidden = false;
});
installButton?.addEventListener("click", async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  installButton.hidden = true;
});
window.addEventListener("appinstalled", () => {
  installButton.hidden = true;
});

// Service worker: necessário servir o site por HTTPS ou localhost.
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(console.error);
  });
}


// Detalhes dos eventos e campanhas: conteúdo demonstrativo para substituir por dados oficiais.
const eventItems = [
  {type:"EVENTO SPIRIT",title:"SPIRIT Night Experience",description:"Uma noite dedicada à música, aos encontros e à experiência SPIRIT. Junta-te a nós para descobrir uma atmosfera especial, com momentos pensados ao detalhe.",location:"A anunciar",price:"A anunciar",date:"Data a confirmar",image:"https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1800&q=90"},
  {type:"CAMPANHA SPIRIT",title:"O sabor de celebrar",description:"Uma campanha que celebra a atitude SPIRIT e a arte de transformar momentos simples em ocasiões memoráveis.",location:"Campanha digital",price:"Entrada livre",date:"Campanha em destaque",image:"https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1800&q=90"},
  {type:"EXPERIÊNCIA SPIRIT",title:"SPIRIT Cocktail Session",description:"Uma sessão de inspiração e criatividade para descobrir novas combinações, sabores e formas de servir SPIRIT.",location:"A anunciar",price:"A anunciar",date:"Data a confirmar",image:"https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1800&q=90"}
];
const eventModal = document.getElementById("eventModal");
const closeEventModal = document.getElementById("closeEventModal");
const openEvent = index => {
  const item = eventItems[index];
  if (!item || !eventModal) return;
  document.getElementById("eventModalType").textContent = item.type;
  document.getElementById("eventModalTitle").textContent = item.title;
  document.getElementById("eventModalDescription").textContent = item.description;
  document.getElementById("eventModalLocation").textContent = item.location;
  document.getElementById("eventModalPrice").textContent = item.price;
  document.getElementById("eventModalDate").textContent = item.date;
  const modalImage = document.getElementById("eventModalImage");
  modalImage.src = item.image;
  modalImage.alt = item.title;
  eventModal.classList.add("open");
  eventModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  closeEventModal?.focus();
};
const closeEvent = () => {
  eventModal?.classList.remove("open");
  eventModal?.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
};
document.querySelectorAll(".event-card").forEach(card => {
  const activate = () => openEvent(Number(card.dataset.event));
  card.addEventListener("click", activate);
  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); activate(); }
  });
});
closeEventModal?.addEventListener("click", closeEvent);
eventModal?.addEventListener("click", event => { if (event.target === eventModal) closeEvent(); });
document.addEventListener("keydown", event => { if (event.key === "Escape" && eventModal?.classList.contains("open")) closeEvent(); });
