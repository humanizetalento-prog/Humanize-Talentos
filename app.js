const WHATSAPP_NUMBER = "5551992189873";

const jobs = [
  {
    title: "Auxiliar de Limpeza",
    type: "Operacional",
    category: "operacional",
    description: "Atuação com limpeza, conservação de ambientes e organização dos espaços.",
    items: ["Responsabilidade", "Pontualidade", "Experiência será diferencial"]
  },
  {
    title: "Vendedor com Experiência",
    type: "Comercial",
    category: "comercial",
    description: "Atendimento ao cliente, negociação, prospecção e fechamento de vendas.",
    items: ["Experiência em vendas", "Boa comunicação", "Foco em resultados"]
  },
  {
    title: "Operador de Caixa",
    type: "Comercial",
    category: "comercial",
    description: "Operação de caixa, atendimento ao cliente e apoio nas rotinas do estabelecimento.",
    items: ["Atenção", "Organização", "Agilidade no atendimento"]
  },
  {
    title: "Vigilante",
    type: "Operacional",
    category: "operacional",
    description: "Atuação com segurança patrimonial, controle de acesso e monitoramento.",
    items: ["Responsabilidade", "Atenção", "Postura profissional"]
  },
  {
    title: "Serralheiro",
    type: "Operacional",
    category: "operacional",
    description: "Execução de serviços de serralheria, montagem, cortes, ajustes e acabamentos.",
    items: ["Experiência na função", "Conhecimento em ferramentas", "Capricho no acabamento"]
  },
  {
    title: "Auxiliar Contábil",
    type: "Administrativo",
    category: "administrativo",
    description: "Apoio em lançamentos, organização de documentos e rotinas contábeis.",
    items: ["Organização", "Conhecimento básico em contabilidade", "Atenção aos detalhes"]
  },
  {
    title: "Auxiliar Financeiro",
    type: "Administrativo",
    category: "administrativo",
    description: "Apoio em contas a pagar, contas a receber, controles e rotinas financeiras.",
    items: ["Conhecimento em planilhas", "Organização", "Perfil analítico"]
  },
  {
    title: "Auxiliar de Crédito",
    type: "Administrativo",
    category: "administrativo",
    description: "Apoio em análise de crédito, cadastro de clientes e conferência de informações.",
    items: ["Atenção", "Boa comunicação", "Organização"]
  },
  {
    title: "Vendedor Interno",
    type: "Comercial",
    category: "comercial",
    description: "Vendas internas, atendimento, relacionamento com clientes e acompanhamento de pedidos.",
    items: ["Experiência em vendas", "Comunicação clara", "Proatividade"]
  },
  {
    title: "Faxineira",
    type: "Operacional",
    category: "operacional",
    description: "Limpeza e conservação de ambientes, organização e apoio às rotinas do local.",
    items: ["Comprometimento", "Capricho", "Pontualidade"]
  },
  {
    title: "Atendente de Padaria",
    type: "Comercial",
    category: "comercial",
    description: "Atendimento ao cliente, organização do balcão e apoio nas rotinas da padaria.",
    items: ["Simpatia", "Agilidade", "Boa comunicação"]
  }
];

const header = document.getElementById("siteHeader");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const jobsGrid = document.getElementById("jobsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const cursorGlow = document.querySelector(".cursor-glow");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
});

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

document.addEventListener("mousemove", (event) => {
  cursorGlow.style.left = event.clientX + "px";
  cursorGlow.style.top = event.clientY + "px";
});

function renderJobs(filter = "todas") {
  const filteredJobs = filter === "todas"
    ? jobs
    : jobs.filter((job) => job.category === filter);

  jobsGrid.innerHTML = filteredJobs.map((job) => `
    <article class="job-card">
      <span class="job-type">${job.type}</span>
      <h3>${job.title}</h3>
      <p>${job.description}</p>
      <ul>
        ${job.items.map((item) => `<li>${item}</li>`).join("")}
      </ul>
      <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá, Humanize Talentos! Tenho interesse na vaga: " + job.title)}" target="_blank">
        Tenho interesse →
      </a>
    </article>
  `).join("");
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    renderJobs(button.dataset.filter);
  });
});

renderJobs();

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const counters = document.querySelectorAll("[data-counter]");
let countersStarted = false;

function startCounters() {
  if (countersStarted) return;
  const metrics = document.querySelector(".hero-metrics");
  const rect = metrics.getBoundingClientRect();

  if (rect.top < window.innerHeight && rect.bottom > 0) {
    countersStarted = true;

    counters.forEach((counter) => {
      const target = Number(counter.dataset.counter);
      let current = 0;
      const increment = Math.max(1, Math.floor(target / 55));

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        counter.textContent = current;
      }, 24);
    });
  }
}

window.addEventListener("scroll", startCounters);
window.addEventListener("load", startCounters);

const form = document.getElementById("talentForm");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = document.getElementById("nome").value;
  const whatsapp = document.getElementById("whatsapp").value;
  const cidade = document.getElementById("cidade").value;
  const area = document.getElementById("area").value;
  const experiencia = document.getElementById("experiencia").value;

  const message =
    "Olá, Humanize Talentos! Quero cadastrar meu currículo.\n\n" +
    "Nome: " + nome + "\n" +
    "WhatsApp: " + whatsapp + "\n" +
    "Cidade: " + cidade + "\n" +
    "Área de interesse: " + area + "\n" +
    "Experiência: " + experiencia + "\n\n" +
    "Vou enviar meu currículo em anexo nesta conversa.";

  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message), "_blank");
});

const accordionButtons = document.querySelectorAll(".accordion-item");

accordionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const content = button.nextElementSibling;
    const isOpen = content.classList.contains("open");

    document.querySelectorAll(".accordion-content").forEach((item) => item.classList.remove("open"));
    document.querySelectorAll(".accordion-item strong").forEach((icon) => icon.textContent = "+");

    if (!isOpen) {
      content.classList.add("open");
      button.querySelector("strong").textContent = "−";
    }
  });
});
