const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach((item) => revealObserver.observe(item));

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    const opened = navLinks.classList.toggle("mobile-open");
    menuToggle.setAttribute("aria-expanded", String(opened));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("mobile-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const filterButtons = document.querySelectorAll(".filter-button");
const frameCards = document.querySelectorAll(".frame-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;
    frameCards.forEach((card) => {
      const matches = filter === "all" || card.dataset.type === filter;
      card.classList.toggle("is-hidden", !matches);
    });
  });
});

const modal = document.querySelector(".modal");
const modalPreview = document.querySelector(".modal-preview");
const modalTitle = document.querySelector(".modal-title");
const modalSubtitle = document.querySelector(".modal-subtitle");

function makePreview(type, title) {
  const preview = document.createElement("div");
  preview.className = "modal-preview-inner";

  const base = `
    width:100%;height:100%;min-height:430px;padding:38px;
    background:linear-gradient(145deg,#151c27,#0b0f15);
    display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;
  `;
  preview.setAttribute("style", base);

  const panel = document.createElement("div");
  panel.setAttribute("style", `
    width:${type === "mobile" ? "230px" : "88%"};
    height:${type === "mobile" ? "360px" : "320px"};
    border:1px solid rgba(255,255,255,.12);
    border-radius:24px;background:#111823;position:relative;
    box-shadow:0 30px 80px rgba(0,0,0,.4);
  `);

  panel.innerHTML = `
    <div style="position:absolute;inset:0;padding:24px">
      <div style="height:12px;width:32%;border-radius:8px;background:#354154"></div>
      <div style="height:54px;width:72%;margin-top:34px;border-radius:14px;background:#1a2534"></div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:18px">
        <span style="height:72px;border-radius:12px;background:#18212c;border:1px solid rgba(255,255,255,.08)"></span>
        <span style="height:72px;border-radius:12px;background:#1b315b;border:1px solid rgba(91,140,255,.3)"></span>
        <span style="height:72px;border-radius:12px;background:#18212c;border:1px solid rgba(255,255,255,.08)"></span>
      </div>
      <div style="position:absolute;left:24px;right:24px;bottom:34px;height:72px;display:flex;align-items:end;gap:8px">
        <i style="height:38%;flex:1;background:#31445f;border-radius:6px 6px 0 0"></i>
        <i style="height:62%;flex:1;background:#3f5d86;border-radius:6px 6px 0 0"></i>
        <i style="height:48%;flex:1;background:#5b8cff;border-radius:6px 6px 0 0"></i>
        <i style="height:82%;flex:1;background:#7b99cc;border-radius:6px 6px 0 0"></i>
        <i style="height:70%;flex:1;background:#3d536f;border-radius:6px 6px 0 0"></i>
      </div>
    </div>
  `;

  preview.appendChild(panel);
  return preview;
}

frameCards.forEach((card) => {
  card.addEventListener("click", () => {
    modalTitle.textContent = card.dataset.title;
    modalSubtitle.textContent = card.dataset.subtitle;
    modalPreview.replaceChildren(makePreview(card.dataset.type, card.dataset.title));
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});

document.querySelectorAll("[data-close-modal]").forEach((element) => {
  element.addEventListener("click", closeModal);
});

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) {
    closeModal();
  }
});
