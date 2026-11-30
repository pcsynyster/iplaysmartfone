const STORAGE_KEY = "financas-matheus-v1";

const TABS = {
  fixas: {
    view: "despesas", kind: "despesa", recurring: true,
    title: "Despesa fixa", total: "Total de despesas fixas",
    empty: "Cadastre aluguel, internet, luz, assinaturas e outras contas do mês.",
    fields: [
      { key: "desc", label: "Conta", type: "text", placeholder: "Ex.: Aluguel" },
      { key: "valor", label: "Valor", type: "money" },
      { key: "dia", label: "Vence dia", type: "number", placeholder: "Ex.: 10", optional: true }
    ]
  },
  cartao: {
    view: "despesas", kind: "despesa",
    title: "Gasto no cartão", total: "Total dos cartões",
    empty: "Adicione as compras ou o valor da fatura de cada cartão.",
    fields: [
      { key: "cartao", label: "Cartão", type: "text", placeholder: "Ex.: Nubank", list: "cartoes" },
      { key: "desc", label: "Descrição", type: "text", placeholder: "Ex.: Fatura ou compra", optional: true },
      { key: "valor", label: "Valor", type: "money" }
    ]
  },
  diario: {
    view: "diario", kind: "despesa",
    title: "Gasto do dia", total: "Total de gastos diários",
    empty: "Anote aqui os gastos do dia a dia: comida, gasolina, mercado.",
    fields: [
      { key: "desc", label: "Com o quê", type: "text", placeholder: "Ex.: Almoço" },
      { key: "valor", label: "Valor", type: "money" },
      { key: "data", label: "Data", type: "date" }
    ]
  },
  fab: {
    view: "ganhos", kind: "ganho", recurring: true,
    title: "Ganho fixo", total: "Total de ganhos fixos",
    empty: "Cadastre o salário da FAB e outros valores que entram todo mês.",
    fields: [
      { key: "desc", label: "Descrição", type: "text", placeholder: "Ex.: Salário FAB" },
      { key: "valor", label: "Valor", type: "money" }
    ]
  },
  iplay: {
    view: "ganhos", kind: "ganho",
    title: "Venda iPlay", total: "Total da iPlay",
    empty: "Registre cada venda e quanto você ganhou com ela.",
    fields: [
      { key: "desc", label: "Aparelho vendido", type: "text", placeholder: "Ex.: iPhone 17 Pro Max" },
      { key: "valor", label: "Quanto você ganhou", type: "money" },
      { key: "data", label: "Data", type: "date" }
    ]
  },
  avulso: {
    view: "ganhos", kind: "ganho",
    title: "Compra e venda", total: "Lucro total dos avulsos",
    empty: "Registre o que comprou e por quanto vendeu. O lucro é calculado sozinho.",
    fields: [
      { key: "desc", label: "Produto", type: "text", placeholder: "Ex.: iPhone 13 usado" },
      { key: "compra", label: "Comprei por", type: "money" },
      { key: "venda", label: "Vendi por", type: "money" },
      { key: "data", label: "Data", type: "date" }
    ]
  }
};

const VIEW_TITLES = { resumo: "Resumo", despesas: "Despesas", diario: "Diário", ganhos: "Ganhos" };
const MONTHS = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

let state = load();
let month = monthKey(new Date());
let view = "resumo";
let activeTab = { despesas: "fixas", diario: "diario", ganhos: "fab" };
let editing = null;

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (data && data.lanc) return data;
  } catch (e) {}
  return { fixas: [], fab: [], pagos: {}, lanc: [] };
}

function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
}

function monthKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function shiftMonth(key, n) {
  const [y, m] = key.split("-").map(Number);
  return monthKey(new Date(y, m - 1 + n, 1));
}

function todayISO() {
  const d = new Date();
  return `${monthKey(d)}-${String(d.getDate()).padStart(2, "0")}`;
}

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const brl = (v) => (v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const esc = (s) => String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function parseMoney(str) {
  let s = String(str || "").replace(/[^\d,.-]/g, "");
  if (s.includes(",")) s = s.replace(/\./g, "").replace(",", ".");
  else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
  const n = parseFloat(s);
  return isNaN(n) ? 0 : Math.round(n * 100) / 100;
}

function moneyInput(v) {
  return v ? brl(v) : "";
}

function itemsOf(tab, m = month) {
  if (TABS[tab].recurring) {
    return state[tab].filter((i) => i.inicio <= m && (!i.fim || i.fim >= m));
  }
  return state.lanc.filter((i) => i.tab === tab && i.mes === m);
}

function valueOf(tab, item) {
  return tab === "avulso" ? (item.venda || 0) - (item.compra || 0) : item.valor || 0;
}

function totalOf(tab, m = month) {
  return itemsOf(tab, m).reduce((s, i) => s + valueOf(tab, i), 0);
}

function isPaid(id) {
  return !!(state.pagos[id] && state.pagos[id][month]);
}

function formatDay(iso) {
  if (!iso) return "";
  const [, m, d] = iso.split("-");
  return `${d}/${m}`;
}

function renderHeader() {
  const [y, m] = month.split("-").map(Number);
  document.getElementById("monthLabel").textContent = `${MONTHS[m - 1]} ${y}`;
  document.getElementById("pageTitle").textContent = VIEW_TITLES[view];
  const h = new Date().getHours();
  document.getElementById("hello").textContent = `${h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite"}, Matheus`;
}

function rowHtml(tab, item) {
  const v = valueOf(tab, item);
  let sub = "";
  let lead = "";
  if (tab === "fixas") {
    const paid = isPaid(item.id);
    lead = `<button class="check${paid ? " on" : ""}" data-pay="${item.id}" aria-label="Marcar como paga"><svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></button>`;
    sub = item.dia ? `Vence dia ${item.dia}${paid ? " · Paga" : ""}` : paid ? "Paga" : "Em aberto";
  } else if (tab === "cartao") {
    sub = item.desc || "";
  } else if (tab === "avulso") {
    sub = `${formatDay(item.data)} · comprei ${brl(item.compra)} · vendi ${brl(item.venda)}`;
  } else if (tab === "fab") {
    sub = "Todo mês";
  } else {
    sub = formatDay(item.data);
  }
  const title = tab === "cartao" ? item.desc || item.cartao : item.desc;
  const cls = TABS[tab].kind === "ganho" ? (v < 0 ? "neg" : "pos") : "";
  return `
    <div class="row" data-edit="${item.id}">
      ${lead}
      <div class="row-main">
        <strong>${esc(tab === "cartao" ? item.desc || "Fatura" : title)}</strong>
        ${sub && tab !== "cartao" ? `<span>${esc(sub)}</span>` : ""}
      </div>
      <b class="${cls}">${brl(v)}</b>
    </div>`;
}

function renderTab(tab) {
  const box = document.getElementById(`list-${tab}`);
  const items = itemsOf(tab);
  if (!items.length) {
    box.innerHTML = `<div class="empty"><p>${TABS[tab].empty}</p><button class="btn" data-add="${tab}">Adicionar</button></div>`;
    return;
  }

  if (tab === "cartao") {
    const groups = {};
    items.forEach((i) => (groups[i.cartao || "Outro"] = groups[i.cartao || "Outro"] || []).push(i));
    box.innerHTML = Object.keys(groups).sort().map((name) => {
      const sum = groups[name].reduce((s, i) => s + i.valor, 0);
      return `<div class="group-head"><span>${esc(name)}</span><b>${brl(sum)}</b></div>
        <div class="list-card">${groups[name].map((i) => rowHtml(tab, i)).join("")}</div>`;
    }).join("");
    return;
  }

  if (tab === "diario") {
    const groups = {};
    [...items].sort((a, b) => b.data.localeCompare(a.data)).forEach((i) => (groups[i.data] = groups[i.data] || []).push(i));
    box.innerHTML = Object.keys(groups).map((day) => {
      const sum = groups[day].reduce((s, i) => s + i.valor, 0);
      const [y, m, d] = day.split("-").map(Number);
      const label = new Date(y, m - 1, d).toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
      return `<div class="group-head"><span>${label}</span><b>${brl(sum)}</b></div>
        <div class="list-card">${groups[day].map((i) => rowHtml(tab, { ...i, data: "" })).join("")}</div>`;
    }).join("");
    return;
  }

  let sorted = [...items];
  if (tab === "fixas") sorted.sort((a, b) => (a.dia || 99) - (b.dia || 99));
  else if (tab !== "fab") sorted.sort((a, b) => (b.data || "").localeCompare(a.data || ""));

  let extra = "";
  if (tab === "fixas") {
    const paid = items.filter((i) => isPaid(i.id));
    const open = items.filter((i) => !isPaid(i.id)).reduce((s, i) => s + i.valor, 0);
    extra = `<p class="hint top">${paid.length} de ${items.length} pagas · falta pagar ${brl(open)}</p>`;
  }
  if (tab === "iplay") {
    extra = `<p class="hint top">${items.length} ${items.length === 1 ? "venda" : "vendas"} neste mês</p>`;
  }
  box.innerHTML = `${extra}<div class="list-card">${sorted.map((i) => rowHtml(tab, i)).join("")}</div>`;
}

function renderResumo() {
  const g = ["fab", "iplay", "avulso"];
  const d = ["fixas", "cartao", "diario"];
  const names = { fab: "Fixos FAB", iplay: "iPlay Smartphones", avulso: "Avulsos (lucro)", fixas: "Despesas fixas", cartao: "Cartões", diario: "Gastos diários" };
  const sumG = g.reduce((s, t) => s + totalOf(t), 0);
  const sumD = d.reduce((s, t) => s + totalOf(t), 0);
  const saldo = sumG - sumD;

  document.getElementById("sumGanhos").textContent = brl(sumG);
  document.getElementById("sumDespesas").textContent = brl(sumD);
  const saldoEl = document.getElementById("saldo");
  saldoEl.textContent = brl(saldo);
  saldoEl.classList.toggle("neg", saldo < 0);

  const row = (t, total) => {
    const v = totalOf(t);
    const pct = total > 0 ? Math.round((v / total) * 100) : 0;
    return `<button class="row res" data-jump="${t}">
      <div class="row-main"><strong>${names[t]}</strong><i class="bar"><em class="${TABS[t].kind}" style="width:${pct}%"></em></i></div>
      <b>${brl(v)}</b><span class="chev">&rsaquo;</span>
    </button>`;
  };
  document.getElementById("resumoGanhos").innerHTML = g.map((t) => row(t, sumG)).join("");
  document.getElementById("resumoDespesas").innerHTML = d.map((t) => row(t, sumD)).join("");
}

function renderTotal() {
  const bar = document.getElementById("totalBar");
  if (view === "resumo") {
    bar.hidden = true;
    return;
  }
  const tab = activeTab[view];
  bar.hidden = false;
  document.getElementById("totalLabel").textContent = TABS[tab].total;
  document.getElementById("totalValue").textContent = brl(totalOf(tab));
}

function render() {
  renderHeader();
  Object.keys(TABS).forEach(renderTab);
  renderResumo();
  renderTotal();
}

function go(v, tab) {
  view = v;
  if (tab) activeTab[v] = tab;
  document.querySelectorAll(".view").forEach((s) => s.classList.toggle("active", s.dataset.view === v));
  document.querySelectorAll(".tabbar button").forEach((b) => b.classList.toggle("active", b.dataset.go === v));
  const seg = document.querySelector(`.seg[data-seg="${v}"]`);
  if (seg) {
    seg.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b.dataset.tab === activeTab[v]));
    document.querySelectorAll(`[data-view="${v}"] .tab-body`).forEach((b) => (b.hidden = b.dataset.tabBody !== activeTab[v]));
  }
  render();
  window.scrollTo(0, 0);
}

const sheet = document.getElementById("sheet");
const form = document.getElementById("form");
const fieldsBox = document.getElementById("fields");

function cardNames() {
  return [...new Set(state.lanc.filter((i) => i.tab === "cartao" && i.cartao).map((i) => i.cartao))];
}

function openForm(tab, id) {
  const cfg = TABS[tab];
  const item = id ? (cfg.recurring ? state[tab] : state.lanc).find((i) => i.id === id) : null;
  editing = { tab, id: item ? item.id : null };
  document.getElementById("formTitle").textContent = item ? "Editar" : cfg.title;
  document.getElementById("deleteBtn").hidden = !item;

  fieldsBox.innerHTML = cfg.fields.map((f) => {
    let val = item ? item[f.key] : "";
    if (f.type === "money") val = moneyInput(item ? item[f.key] : 0);
    if (f.type === "date" && !val) val = month === monthKey(new Date()) ? todayISO() : `${month}-01`;
    const type = f.type === "money" ? "text" : f.type;
    const mode = f.type === "money" ? ' inputmode="decimal"' : f.type === "number" ? ' inputmode="numeric" min="1" max="31"' : "";
    const list = f.list ? ` list="${f.list}"` : "";
    return `<label class="field">
      <span>${f.label}</span>
      <input name="${f.key}" type="${type}"${mode}${list} placeholder="${f.placeholder || (f.type === "money" ? "R$ 0,00" : "")}" value="${esc(val)}" ${f.optional || f.type === "date" ? "" : "required"}>
    </label>`;
  }).join("") + (tab === "cartao" ? `<datalist id="cartoes">${cardNames().map((c) => `<option value="${esc(c)}">`).join("")}</datalist>` : "")
    + (tab === "avulso" ? '<p class="lucro" id="lucroPreview"></p>' : "")
    + (cfg.recurring ? '<p class="hint">Este valor se repete todo mês a partir de agora.</p>' : "");

  fieldsBox.querySelectorAll('input[inputmode="decimal"]').forEach((inp) => {
    inp.addEventListener("blur", () => { inp.value = moneyInput(parseMoney(inp.value)); });
  });

  if (tab === "avulso") {
    const upd = () => {
      const l = parseMoney(form.venda.value) - parseMoney(form.compra.value);
      document.getElementById("lucroPreview").innerHTML = `Lucro: <b class="${l < 0 ? "neg" : "pos"}">${brl(l)}</b>`;
    };
    form.compra.addEventListener("input", upd);
    form.venda.addEventListener("input", upd);
    upd();
  }

  sheet.classList.add("open");
  sheet.setAttribute("aria-hidden", "false");
  document.body.classList.add("lock");
  if (!item) setTimeout(() => form.querySelector("input").focus(), 300);
}

function closeForm() {
  sheet.classList.remove("open");
  sheet.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lock");
  document.activeElement && document.activeElement.blur();
  editing = null;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const { tab, id } = editing;
  const cfg = TABS[tab];
  const data = {};
  cfg.fields.forEach((f) => {
    const raw = form[f.key].value.trim();
    data[f.key] = f.type === "money" ? parseMoney(raw) : f.type === "number" ? (raw ? Number(raw) : "") : raw;
  });
  if (cfg.fields.some((f) => f.type === "money" && !f.optional) && tab !== "avulso" && !data.valor) {
    form.valor.focus();
    return;
  }

  if (cfg.recurring) {
    const list = state[tab];
    const item = list.find((i) => i.id === id);
    if (item) Object.assign(item, data);
    else list.push({ id: uid(), inicio: month, ...data });
  } else {
    if (data.data) data.mes = data.data.slice(0, 7);
    const item = state.lanc.find((i) => i.id === id);
    if (item) Object.assign(item, data);
    else state.lanc.push({ id: uid(), tab, mes: month, ...data });
  }
  save();
  closeForm();
  render();
});

document.getElementById("deleteBtn").addEventListener("click", () => {
  const { tab, id } = editing;
  if (TABS[tab].recurring) {
    const list = state[tab];
    const item = list.find((i) => i.id === id);
    if (!confirm("Apagar a partir deste mês? Os meses anteriores continuam com esse valor.")) return;
    item.fim = shiftMonth(month, -1);
    if (item.fim < item.inicio) state[tab] = list.filter((i) => i.id !== id);
  } else {
    if (!confirm("Apagar este lançamento?")) return;
    state.lanc = state.lanc.filter((i) => i.id !== id);
  }
  save();
  closeForm();
  render();
});

document.addEventListener("click", (e) => {
  const t = e.target;
  const pay = t.closest("[data-pay]");
  if (pay) {
    const id = pay.dataset.pay;
    state.pagos[id] = state.pagos[id] || {};
    if (state.pagos[id][month]) delete state.pagos[id][month];
    else state.pagos[id][month] = true;
    save();
    render();
    return;
  }
  const edit = t.closest("[data-edit]");
  if (edit) {
    const v = edit.closest(".view");
    openForm(activeTab[v.dataset.view], edit.dataset.edit);
    return;
  }
  const add = t.closest("[data-add]");
  if (add) return openForm(add.dataset.add);
  const jump = t.closest("[data-jump]");
  if (jump) return go(TABS[jump.dataset.jump].view, jump.dataset.jump);
  const nav = t.closest("[data-go]");
  if (nav) return go(nav.dataset.go);
  const segBtn = t.closest(".seg button");
  if (segBtn) return go(view, segBtn.dataset.tab);
  if (t.closest("[data-close]")) closeForm();
});

document.getElementById("addBtn").addEventListener("click", () => openForm(activeTab[view]));
document.getElementById("prevMonth").addEventListener("click", () => { month = shiftMonth(month, -1); render(); });
document.getElementById("nextMonth").addEventListener("click", () => { month = shiftMonth(month, 1); render(); });

document.getElementById("exportBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `financas-matheus-${todayISO()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
});

document.getElementById("importInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!data.lanc) throw new Error();
      if (!confirm("Isso vai substituir os dados atuais pela cópia. Continuar?")) return;
      state = data;
      save();
      render();
    } catch (err) {
      alert("Arquivo inválido.");
    }
  };
  reader.readAsText(file);
  e.target.value = "";
});

render();
