const WHATSAPP = "5584921789490";

const waLink = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

// Especificações de referência: revisar com a loja antes de publicar
const MODELS = [
  {
    id: "18pm",
    name: "iPhone 18 Pro Max",
    line: "18",
    tag: "Lançamento",
    img: "assets/iphone-18-pro-max.jpg",
    storage: "256 GB",
    price: 9899.99,
    colors: ["#2b2b2d", "#ecebe7", "#7a1a3c", "#b9c8f0"],
    colorNames: ["Preto", "Prata", "Vinho", "Azul-claro"],
    specs: {
      tela: ["6,9\"", "Super Retina XDR, ProMotion 120 Hz"],
      chip: ["A20 Pro", "2 nm com câmara de vapor"],
      ram: ["12 GB", "Memória RAM"],
      cameras: ["48 + 48 + 48 MP", "Fusion com abertura variável"],
      frontal: ["18 MP", "Center Stage"],
      zoom: ["Até 8x", "Qualidade óptica"],
      bateria: ["5.567 mAh", "A maior já colocada num iPhone"],
      ilha: ["Menor", "Dynamic Island redesenhada"],
      armaz: ["256 GB a 2 TB", "Opções de armazenamento"]
    }
  },
  {
    id: "18p",
    name: "iPhone 18 Pro",
    line: "18",
    tag: "Lançamento",
    img: "assets/iphone-18-pro.jpg",
    storage: "256 GB",
    price: 8399.99,
    colors: ["#c9c3ee", "#7a1a3c", "#2b2b2d"],
    colorNames: ["Lavanda", "Vinho", "Preto"],
    specs: {
      tela: ["6,3\"", "Super Retina XDR, ProMotion 120 Hz"],
      chip: ["A20 Pro", "2 nm com câmara de vapor"],
      ram: ["12 GB", "Memória RAM"],
      cameras: ["48 + 48 + 48 MP", "Fusion com abertura variável"],
      frontal: ["18 MP", "Center Stage"],
      zoom: ["Até 8x", "Qualidade óptica"],
      bateria: ["4.288 mAh", "Mais autonomia que o 17 Pro"],
      ilha: ["Menor", "Dynamic Island redesenhada"],
      armaz: ["256 GB a 2 TB", "Opções de armazenamento"]
    }
  },
  {
    id: "17pm",
    name: "iPhone 17 Pro Max",
    line: "17",
    tag: "Mais vendido",
    img: "assets/iphone-17-pro-max.jpg",
    storage: "256 GB",
    price: 7999.99,
    colors: ["#2f3f8f", "#e3e4e6", "#e8742c"],
    colorNames: ["Azul profundo", "Prata", "Laranja cósmico"],
    specs: {
      tela: ["6,9\"", "Super Retina XDR, ProMotion 120 Hz"],
      chip: ["A19 Pro", "3 nm com câmara de vapor"],
      ram: ["12 GB", "Memória RAM"],
      cameras: ["48 + 48 + 48 MP", "Fusion, Ultra-angular e Teleobjetiva"],
      frontal: ["18 MP", "Center Stage"],
      zoom: ["Até 8x", "Qualidade óptica"],
      bateria: ["5.088 mAh", "Versão eSIM"],
      ilha: ["Padrão", "Dynamic Island"],
      armaz: ["256 GB a 2 TB", "Opções de armazenamento"]
    }
  },
  {
    id: "17p",
    name: "iPhone 17 Pro",
    line: "17",
    tag: "",
    img: "assets/iphone-17-pro-max.jpg",
    storage: "256 GB",
    price: null,
    hideInCatalog: true,
    colors: ["#2f3f8f", "#e3e4e6", "#e8742c"],
    colorNames: ["Azul profundo", "Prata", "Laranja cósmico"],
    specs: {
      tela: ["6,3\"", "Super Retina XDR, ProMotion 120 Hz"],
      chip: ["A19 Pro", "3 nm com câmara de vapor"],
      ram: ["12 GB", "Memória RAM"],
      cameras: ["48 + 48 + 48 MP", "Fusion, Ultra-angular e Teleobjetiva"],
      frontal: ["18 MP", "Center Stage"],
      zoom: ["Até 8x", "Qualidade óptica"],
      bateria: ["4.252 mAh", "Versão eSIM"],
      ilha: ["Padrão", "Dynamic Island"],
      armaz: ["256 GB a 1 TB", "Opções de armazenamento"]
    }
  },
  {
    id: "17",
    name: "iPhone 17",
    line: "17",
    tag: "Custo-benefício",
    img: "assets/iphone-17.jpg",
    storage: "256 GB",
    price: 5799.99,
    colors: ["#2b2b2d", "#5b6fc4", "#ecebe7", "#c8bfe7"],
    colorNames: ["Preto", "Azul", "Branco", "Lavanda"],
    specs: {
      tela: ["6,3\"", "Super Retina XDR, ProMotion 120 Hz"],
      chip: ["A19", "3 nm"],
      ram: ["8 GB", "Memória RAM"],
      cameras: ["48 + 48 MP", "Fusion e Ultra-angular"],
      frontal: ["18 MP", "Center Stage"],
      zoom: ["Até 2x", "Qualidade óptica"],
      bateria: ["3.692 mAh", "Bateria para o dia todo"],
      ilha: ["Padrão", "Dynamic Island"],
      armaz: ["256 GB ou 512 GB", "Opções de armazenamento"]
    }
  }
];

const SPEC_LABELS = {
  tela: "Tela",
  chip: "Chip",
  ram: "Memória",
  cameras: "Câmeras traseiras",
  frontal: "Câmera frontal",
  zoom: "Zoom",
  bateria: "Bateria",
  ilha: "Dynamic Island",
  armaz: "Armazenamento"
};

const ACCESSORIES = [
  { name: "Capas", desc: "Silicone, transparente e MagSafe" },
  { name: "Películas", desc: "Vidro 3D, privacidade e cerâmica" },
  { name: "Carregadores", desc: "Fontes USB-C de 20W e 35W" },
  { name: "MagSafe", desc: "Carregadores magnéticos e baterias" },
  { name: "AirPods", desc: "Fones originais e cases" },
  { name: "Cabos", desc: "USB-C e Lightning" }
];

const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function renderProducts(filter = "todos") {
  const grid = document.getElementById("products");
  const list = MODELS.filter((m) => !m.hideInCatalog && (filter === "todos" || m.line === filter));
  grid.innerHTML = list.map((m) => `
    <article class="card reveal">
      <div class="card-img"><img src="${m.img}" alt="${m.name}" loading="lazy"></div>
      <div class="card-body">
        ${m.tag ? `<span class="card-tag">${m.tag}</span>` : ""}
        <h3>${m.name}</h3>
        <p class="card-spec">${m.storage} · Lacrado · 1 ano de garantia Apple</p>
        <div class="swatches">${m.colors.map((c) => `<i style="background:${c}"></i>`).join("")}</div>
        <p class="card-price">${brl(m.price)}<small>à vista</small></p>
        <div class="card-actions">
          <a class="btn btn-primary" target="_blank" rel="noopener" href="${waLink(`Olá! Tenho interesse no ${m.name} ${m.storage} por ${brl(m.price)}. Está disponível?`)}">Comprar</a>
          <button class="btn-link" data-detail="${m.id}">Ver detalhes</button>
        </div>
      </div>
    </article>
  `).join("");
  observeReveal();
}

function renderAccessories() {
  document.getElementById("accList").innerHTML = ACCESSORIES.map((a) => `
    <li>
      <div><strong>${a.name}</strong><span>${a.desc}</span></div>
      <a target="_blank" rel="noopener" href="${waLink(`Olá! Quero ver opções de ${a.name.toLowerCase()} para o meu iPhone.`)}">Consultar &rsaquo;</a>
    </li>
  `).join("");
}

const wheelTrack = document.getElementById("wheelTrack");
const wheelItems = wheelTrack.children;
let wheelIndex = 2;

function moveWheel() {
  const h = wheelItems[0].offsetHeight;
  const center = document.getElementById("wheel").offsetHeight / 2 - h / 2;
  wheelTrack.style.transform = `translateY(${center - wheelIndex * h}px)`;
  [...wheelItems].forEach((el, i) => el.classList.toggle("on", i === wheelIndex));
}

moveWheel();
setInterval(() => {
  wheelIndex = (wheelIndex + 1) % wheelItems.length;
  moveWheel();
}, 2200);
window.addEventListener("resize", moveWheel);

const selA = document.getElementById("selA");
const selB = document.getElementById("selB");

function fillSelects() {
  const opts = MODELS.map((m) => `<option value="${m.id}">${m.name}</option>`).join("");
  selA.innerHTML = opts;
  selB.innerHTML = opts;
  selA.value = "18pm";
  selB.value = "17pm";
}

function renderCompare() {
  const a = MODELS.find((m) => m.id === selA.value);
  const b = MODELS.find((m) => m.id === selB.value);

  document.getElementById("imgA").src = a.img;
  document.getElementById("imgA").alt = a.name;
  document.getElementById("imgB").src = b.img;
  document.getElementById("imgB").alt = b.name;
  document.getElementById("priceA").textContent = a.price ? `${brl(a.price)} à vista` : "Consulte o preço";
  document.getElementById("priceB").textContent = b.price ? `${brl(b.price)} à vista` : "Consulte o preço";

  document.getElementById("compareTable").innerHTML = Object.keys(SPEC_LABELS).map((key) => {
    const va = a.specs[key][0];
    const vb = b.specs[key][0];
    return `<div class="r${va !== vb ? " diff" : ""}"><em>${SPEC_LABELS[key]}</em><b>${va}</b><b>${vb}</b></div>`;
  }).join("");
}

document.getElementById("onlyDiff").addEventListener("change", (e) => {
  document.getElementById("compareTable").classList.toggle("only", e.target.checked);
});

let revealObserver;
function observeReveal() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          revealObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
  }
  document.querySelectorAll(".reveal:not(.in)").forEach((el) => revealObserver.observe(el));
}

document.getElementById("filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  renderProducts(btn.dataset.filter);
});

const sheet = document.getElementById("sheet");
const sheetBody = document.getElementById("sheetBody");

function openDetails(id) {
  const m = MODELS.find((x) => x.id === id);
  if (!m) return;
  const priceHtml = m.price ? `${brl(m.price)}<small>à vista</small>` : "Consulte o preço";
  sheetBody.innerHTML = `
    <div class="sheet-img"><img src="${m.img}" alt="${m.name}"></div>
    <div class="sheet-info">
      ${m.tag ? `<span class="card-tag">${m.tag}</span>` : ""}
      <h3 id="sheetTitle">${m.name}</h3>
      <p class="sheet-price">${priceHtml}</p>
      <div class="sheet-badges"><span>${m.storage}</span><span>Lacrado</span><span>1 ano de garantia Apple</span><span>Melhor taxa no cartão</span></div>
      <p class="sheet-label">Cor</p>
      <div class="color-pick">${m.colors.map((c, i) => `<button style="background:${c}" data-i="${i}" class="${i === 0 ? "on" : ""}" aria-label="${m.colorNames[i]}"></button>`).join("")}</div>
      <p class="color-name" id="colorName">${m.colorNames[0]}</p>
      <div class="sheet-actions">
        <a class="btn btn-primary" id="sheetBuy" target="_blank" rel="noopener">Comprar pelo WhatsApp</a>
        <button class="btn-link" id="sheetCompare">Comparar com outro <span>&rsaquo;</span></button>
      </div>
      <p class="sheet-label">Especificações</p>
      <ul class="sheet-specs">${Object.keys(SPEC_LABELS).map((k) => `<li><span>${SPEC_LABELS[k]}</span><strong>${m.specs[k][0]}</strong></li>`).join("")}</ul>
    </div>
  `;

  const buy = document.getElementById("sheetBuy");
  const setBuy = (i) => {
    const preco = m.price ? ` por ${brl(m.price)}` : "";
    buy.href = waLink(`Olá! Tenho interesse no ${m.name} ${m.storage} na cor ${m.colorNames[i]}${preco}. Está disponível?`);
  };
  setBuy(0);

  sheetBody.querySelectorAll(".color-pick button").forEach((btn) => {
    btn.addEventListener("click", () => {
      sheetBody.querySelectorAll(".color-pick button").forEach((b) => b.classList.remove("on"));
      btn.classList.add("on");
      document.getElementById("colorName").textContent = m.colorNames[btn.dataset.i];
      setBuy(btn.dataset.i);
    });
  });

  document.getElementById("sheetCompare").addEventListener("click", () => {
    selA.value = m.id;
    if (selB.value === selA.value) selB.value = MODELS.find((x) => x.id !== m.id).id;
    renderCompare();
    closeDetails();
    document.getElementById("comparar").scrollIntoView({ behavior: "smooth" });
  });

  sheet.classList.add("open");
  sheet.setAttribute("aria-hidden", "false");
  document.body.classList.add("lock");
}

function closeDetails() {
  sheet.classList.remove("open");
  sheet.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lock");
}

document.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-detail]");
  if (trigger) {
    e.preventDefault();
    openDetails(trigger.dataset.detail);
  }
  if (e.target.closest("[data-close]")) closeDetails();
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDetails(); });

const hero = document.getElementById("inicio");
const slides = [...hero.querySelectorAll(".slide")];
const tabs = [...hero.querySelectorAll(".tab")];
let current = 0;
let heroPaused = false;
let heroVisible = true;

function goTo(i) {
  slides[current].querySelector("video").pause();
  slides[current].classList.remove("active");
  tabs[current].classList.remove("active");
  tabs[current].querySelector("b").style.width = "0";
  current = i;
  const video = slides[current].querySelector("video");
  slides[current].classList.add("active");
  tabs[current].classList.add("active");
  video.currentTime = 0;
  if (!heroPaused && heroVisible) video.play().catch(() => {});
}

slides.forEach((slide, i) => {
  const video = slide.querySelector("video");
  video.addEventListener("timeupdate", () => {
    if (i === current && video.duration) tabs[i].querySelector("b").style.width = `${(video.currentTime / video.duration) * 100}%`;
  });
  video.addEventListener("ended", () => { if (i === current) goTo((current + 1) % slides.length); });
});

tabs.forEach((tab, i) => tab.addEventListener("click", () => { if (i !== current) goTo(i); }));

document.getElementById("heroPause").addEventListener("click", () => {
  heroPaused = !heroPaused;
  hero.classList.toggle("paused", heroPaused);
  const video = slides[current].querySelector("video");
  heroPaused ? video.pause() : video.play().catch(() => {});
});

new IntersectionObserver(([entry]) => {
  heroVisible = entry.isIntersecting;
  const video = slides[current].querySelector("video");
  if (heroVisible && !heroPaused) video.play().catch(() => {});
  else video.pause();
}, { threshold: 0.2 }).observe(hero);

const duoPlayer = document.getElementById("duoPlayer");
const duoVideo = document.getElementById("duoVideo");
let duoUserPaused = false;

function syncDuo() {
  duoPlayer.classList.toggle("paused", duoVideo.paused);
}

duoVideo.addEventListener("play", syncDuo);
duoVideo.addEventListener("pause", syncDuo);
duoVideo.addEventListener("timeupdate", () => {
  if (duoVideo.duration) document.querySelector("#duoBar b").style.width = `${(duoVideo.currentTime / duoVideo.duration) * 100}%`;
});
duoVideo.addEventListener("ended", () => { duoVideo.currentTime = 0; duoVideo.play(); });

document.getElementById("duoToggle").addEventListener("click", () => {
  duoUserPaused = !duoVideo.paused;
  duoVideo.paused ? duoVideo.play() : duoVideo.pause();
});
document.getElementById("duoBar").addEventListener("click", (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  if (duoVideo.duration) duoVideo.currentTime = ((e.clientX - r.left) / r.width) * duoVideo.duration;
});

new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting && !duoUserPaused) duoVideo.play().catch(() => {});
  else if (!entry.isIntersecting) duoVideo.pause();
}, { threshold: 0.5 }).observe(duoPlayer);

syncDuo();
goTo(0);

selA.addEventListener("change", renderCompare);
selB.addEventListener("change", renderCompare);

document.querySelectorAll("[data-wa]").forEach((el) => {
  el.href = waLink(el.dataset.wa);
  el.target = "_blank";
  el.rel = "noopener";
});

const nav = document.getElementById("nav");
document.getElementById("navToggle").addEventListener("click", () => nav.classList.toggle("open"));
document.querySelectorAll(".nav-links a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));

document.querySelectorAll(".section-head, .manut, .acc-list li, .perk")
  .forEach((el) => el.classList.add("reveal"));

document.getElementById("year").textContent = new Date().getFullYear();

renderProducts();
renderAccessories();
fillSelects();
renderCompare();
observeReveal();
