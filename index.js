// WhatsApp do Anderson (formato 55 + DDD + número). Número provisório: troque aqui e nos links wa.me do index.html.
const WA_NUMBER = "5512900000000";
const DEFAULT_MSG = "Olá, Anderson! Vim pelo site e gostaria de um orçamento.";
const waLink = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
const hasIO = "IntersectionObserver" in window;

document.querySelectorAll("[data-wa]").forEach((a) => {
  a.href = waLink(a.dataset.wa || DEFAULT_MSG);
  a.target = "_blank";
  a.rel = "noopener";
});

// Navbar transparente sobre o hero; fundo branco depois dele
const header = document.querySelector("[data-header]");
const hero = document.getElementById("inicio");
if (header && hero && hasIO) {
  new IntersectionObserver(([entry]) => header.classList.toggle("solid", !entry.isIntersecting), {
    rootMargin: "-72px 0px 0px 0px",
  }).observe(hero);
} else if (header) {
  header.classList.add("solid");
}

// Menu móvel: fecha ao escolher um destino, clicar fora ou pressionar Escape
const navMenu = document.querySelector("[data-nav-menu]");
if (navMenu) {
  const summary = navMenu.querySelector("summary");
  navMenu.addEventListener("click", (e) => {
    if (e.target.closest("a")) navMenu.open = false;
  });
  document.addEventListener("click", (e) => {
    if (navMenu.open && !navMenu.contains(e.target)) navMenu.open = false;
  });
  navMenu.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navMenu.open) {
      navMenu.open = false;
      summary?.focus();
    }
  });
}

// Solicitação de orçamento: situação + cidade geram a mensagem do WhatsApp
const SERVICES = {
  reg: { title: "Regularização na prefeitura", msg: "preciso regularizar um imóvel" },
  proj: { title: "Projeto estrutural", msg: "vou construir/ampliar e preciso de projeto estrutural" },
  laudo: { title: "Laudo técnico de trincas", msg: "tenho trincas/rachaduras e quero uma avaliação" },
  obra: { title: "Acompanhamento de obra", msg: "minha obra começou e quero acompanhamento técnico" },
  outro: { title: "Conversa de orientação", msg: "tenho outra situação e gostaria de uma orientação" },
};

const form = document.getElementById("diag");

if (form) {
  const group = document.getElementById("situacao-group");
  const city = document.getElementById("cidade");
  const send = document.getElementById("send");
  const hint = document.getElementById("msg");
  const result = document.getElementById("result");
  const rLabel = document.getElementById("r-label");
  const rTitle = document.getElementById("r-title");
  const defaultHint = hint.textContent;
  const choice = () => form.querySelector("input[name=s]:checked");

  const clearError = () => {
    hint.className = "msg";
    hint.setAttribute("role", "status");
    hint.textContent = defaultHint;
    group?.removeAttribute("aria-invalid");
    group?.removeAttribute("aria-describedby");
    city.removeAttribute("aria-invalid");
    city.removeAttribute("aria-describedby");
  };

  const showError = (text, target) => {
    hint.className = "msg err";
    hint.setAttribute("role", "alert");
    hint.textContent = text;
    if (target === "situacao") {
      group?.setAttribute("aria-invalid", "true");
      group?.setAttribute("aria-describedby", "msg");
      document.getElementById("o1")?.focus();
    } else {
      city.setAttribute("aria-invalid", "true");
      city.setAttribute("aria-describedby", "msg");
      city.focus();
    }
  };

  const syncForm = () => {
    const s = choice();
    if (s) {
      result.classList.add("on");
      rLabel.textContent = "Serviço indicado";
      rTitle.textContent = SERVICES[s.value].title;
      group?.removeAttribute("aria-invalid");
      group?.removeAttribute("aria-describedby");
    } else {
      result.classList.remove("on");
      rLabel.textContent = "Serviço indicado: selecione acima";
      rTitle.textContent = "";
    }
    if (city.value) {
      city.removeAttribute("aria-invalid");
      city.removeAttribute("aria-describedby");
    }
    if (s && city.value) {
      send.href = waLink(`Olá, Anderson! Vim pelo site: ${SERVICES[s.value].msg} em ${city.value}.`);
      send.target = "_blank";
      send.rel = "noopener";
      clearError();
    } else {
      send.href = waLink(DEFAULT_MSG);
      send.removeAttribute("target");
      send.removeAttribute("rel");
    }
  };

  const validate = () => {
    const s = choice();
    if (!s) {
      showError("Selecione uma situação (A a E).", "situacao");
      return false;
    }
    if (!city.value) {
      showError("Selecione a cidade do imóvel.", "cidade");
      return false;
    }
    syncForm();
    return true;
  };

  form.addEventListener("change", syncForm);
  window.addEventListener("pageshow", syncForm);
  syncForm();

  // O botão nunca fica desabilitado: se faltar algo, diz o quê e leva até o campo
  send.addEventListener("click", (e) => {
    if (!validate()) e.preventDefault();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (validate()) window.open(send.href, "_blank", "noopener");
  });

  // Barra fixa do celular some enquanto o formulário está na tela
  const sticky = document.querySelector(".sticky");
  if (sticky && hasIO) {
    new IntersectionObserver(([entry]) => sticky.classList.toggle("hide", entry.isIntersecting), {
      threshold: 0.02,
    }).observe(form);
  }
}
