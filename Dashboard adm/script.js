const appState = {
  currentSection: "dashboard",
  globalPeriod: "month",
  globalSearch: "",
  filters: {
    faturamento: { period: "Mês", category: "Todos", payment: "Todos", status: "Todos", search: "", page: 1 },
    pedidos: { search: "", delivery: "all", payment: "all", urgentOnly: false },
    clientes: { search: "", classification: "Todos", sort: "name" },
    produtos: { search: "", category: "Todos", sort: "Mais vendido", activeOnly: false },
    relatorios: { period: "month", type: "Faturamento", compareA: "Jan", compareB: "Fev" },
    configuracoes: { alerts: true, autoPrint: false, darkSidebar: true }
  },
  ui: { openModal: null }
};

const periodMap = {
  today: { label: "Hoje", multiplier: 0.18 },
  week: { label: "Esta semana", multiplier: 0.52 },
  month: { label: "Este mês", multiplier: 1 },
  year: { label: "Este ano", multiplier: 11.2 }
};

const baseData = {
  monthlyRevenue: [11200, 13400, 12800, 16900, 15600, 18420],
  revenueMeta: [12000, 12800, 13000, 15000, 16000, 22000],
  categoryBreakdown: [
    { label: "Bolos", percent: 38, value: 7000, color: "#D4688A" },
    { label: "Cupcakes", percent: 24, value: 4420, color: "#E8A4B8" },
    { label: "Tortas", percent: 18, value: 3316, color: "#C9A96E" },
    { label: "Doces", percent: 13, value: 2395, color: "#D4956A" },
    { label: "Outros", percent: 7, value: 1289, color: "#7A9CC0" }
  ],
  paymentBreakdown: [
    { label: "PIX", value: 45, icon: "📱" },
    { label: "Cartão Crédito", value: 28, icon: "💳" },
    { label: "Cartão Débito", value: 15, icon: "💳" },
    { label: "Dinheiro", value: 12, icon: "💵" }
  ],
  productsTop: [
    { name: "Bolo de Chocolate Belga", emoji: "🎂", units: 48, revenue: 4320, category: "Bolos", status: "Ativo", rating: 4.9, trend: [4, 6, 5, 8, 7, 9, 9] },
    { name: "Cupcakes Sortidos (cx12)", emoji: "🧁", units: 61, revenue: 3660, category: "Cupcakes", status: "Ativo", rating: 4.8, trend: [5, 6, 8, 7, 9, 11, 10] },
    { name: "Torta de Morango", emoji: "🍰", units: 29, revenue: 2610, category: "Tortas", status: "Ativo", rating: 4.7, trend: [2, 4, 4, 5, 4, 6, 4] },
    { name: "Brigadeiros Gourmet (cx20)", emoji: "🍫", units: 74, revenue: 2220, category: "Doces", status: "Ativo", rating: 4.9, trend: [7, 8, 9, 10, 12, 14, 14] },
    { name: "Bolo Red Velvet", emoji: "🎂", units: 22, revenue: 2090, category: "Bolos", status: "Ativo", rating: 4.8, trend: [2, 2, 3, 4, 5, 3, 3] },
    { name: "Pudim Premium", emoji: "🍮", units: 35, revenue: 1750, category: "Sobremesas", status: "Ativo", rating: 4.6, trend: [3, 5, 4, 5, 6, 6, 6] },
    { name: "Bolo de Morango", emoji: "🎂", units: 25, revenue: 2122, category: "Bolos", status: "Ativo", rating: 4.6, trend: [2, 3, 3, 3, 4, 5, 5] },
    { name: "Bolo Naked Cake", emoji: "🎂", units: 18, revenue: 2158, category: "Bolos", status: "Temporariamente Indisponível", rating: 4.9, trend: [1, 2, 2, 3, 2, 4, 4] },
    { name: "Cupcakes Temáticos (cx6)", emoji: "🧁", units: 40, revenue: 1596, category: "Cupcakes", status: "Ativo", rating: 4.5, trend: [3, 4, 6, 5, 7, 7, 8] },
    { name: "Torta de Limão", emoji: "🍰", units: 21, revenue: 1677, category: "Tortas", status: "Ativo", rating: 4.4, trend: [2, 2, 3, 4, 3, 4, 3] },
    { name: "Trufas (cx12)", emoji: "🍬", units: 37, revenue: 1661, category: "Doces", status: "Ativo", rating: 4.7, trend: [4, 5, 5, 4, 6, 6, 7] },
    { name: "Bolo de Aniversário Personalizado", emoji: "🎂", units: 16, revenue: 2398, category: "Especiais", status: "Fora de Linha", rating: 4.9, trend: [1, 1, 2, 2, 3, 3, 4] }
  ],
  birthdays: [
    { name: "Marina Costa", initials: "MC", date: "03 Abr", city: "Salvador" },
    { name: "Lívia Nascimento", initials: "LN", date: "04 Abr", city: "Feira de Santana" },
    { name: "Carlos Dias", initials: "CD", date: "05 Abr", city: "Camaçari" },
    { name: "Rafaela Souza", initials: "RS", date: "07 Abr", city: "Lauro de Freitas" },
    { name: "Paulo Mendes", initials: "PM", date: "08 Abr", city: "Ilhéus" }
  ]
};

baseData.orders = [
  { id: "#0234", customer: "Marina Costa", initials: "MC", dateTime: "02 Abr · 09:15", deliveryDate: "02 Abr", deliveryTone: "urgent", value: 289.9, payment: "PIX", paymentStatus: "Pago", status: "Novos", notes: "Sem lactose no recheio.", items: ["Bolo Red Velvet · Médio · 1x", "Cupcakes Temáticos · 2x"], timeline: ["09:05 Pedido recebido", "09:15 Pagamento confirmado"], edits: ["Alterado tema para floral às 09:22"] },
  { id: "#0235", customer: "Júlia Ferraz", initials: "JF", dateTime: "02 Abr · 10:40", deliveryDate: "03 Abr", deliveryTone: "urgent", value: 164.8, payment: "Cartão", paymentStatus: "Pago", status: "Novos", notes: "", items: ["Torta de Morango · Grande · 1x", "Trufas · 1x"], timeline: ["10:40 Pedido recebido"], edits: ["Observação adicionada às 10:48"] },
  { id: "#0231", customer: "Beatriz Prado", initials: "BP", dateTime: "01 Abr · 14:20", deliveryDate: "04 Abr", deliveryTone: "week", value: 349.9, payment: "Transferência", paymentStatus: "Pendente", status: "Em Produção", notes: "Topo dourado personalizado.", items: ["Bolo de Aniversário Personalizado · Grande · 1x"], timeline: ["14:20 Pedido recebido", "16:00 Em produção"], edits: ["Arte confirmada às 16:14"] },
  { id: "#0228", customer: "Daniel Rocha", initials: "DR", dateTime: "31 Mar · 16:10", deliveryDate: "06 Abr", deliveryTone: "week", value: 119.8, payment: "Dinheiro", paymentStatus: "Pendente", status: "Em Produção", notes: "", items: ["Cupcakes Sortidos · 2x"], timeline: ["31 Mar Pedido recebido", "01 Abr Em produção"], edits: [] },
  { id: "#0229", customer: "Camila Nunes", initials: "CN", dateTime: "31 Mar · 17:25", deliveryDate: "03 Abr", deliveryTone: "urgent", value: 249.9, payment: "PIX", paymentStatus: "Pago", status: "Em Produção", notes: "Entregar até 11h.", items: ["Bolo de Chocolate Belga · Médio · 1x", "Brigadeiros Gourmet · 2x"], timeline: ["17:25 Pedido recebido", "18:10 Pagamento confirmado", "01 Abr Produção iniciada"], edits: [] },
  { id: "#0224", customer: "Renata Lima", initials: "RL", dateTime: "30 Mar · 11:00", deliveryDate: "02 Abr", deliveryTone: "urgent", value: 89.9, payment: "PIX", paymentStatus: "Pago", status: "Prontos", notes: "", items: ["Torta de Limão · 1x"], timeline: ["30 Mar Pedido recebido", "01 Abr Finalizado"], edits: [] },
  { id: "#0221", customer: "Mateus Alves", initials: "MA", dateTime: "29 Mar · 13:14", deliveryDate: "05 Abr", deliveryTone: "week", value: 59.9, payment: "Cartão", paymentStatus: "Pago", status: "Prontos", notes: "Velas inclusas.", items: ["Cupcakes Sortidos · 1x"], timeline: ["29 Mar Pedido recebido", "30 Mar Produção", "01 Abr Finalizado"], edits: [] },
  { id: "#0218", customer: "Larissa Pires", initials: "LP", dateTime: "28 Mar · 09:55", deliveryDate: "29 Mar", deliveryTone: "calm", value: 179.8, payment: "PIX", paymentStatus: "Pago", status: "Entregues", notes: "", items: ["Pudim Premium · 2x", "Trufas · 1x"], timeline: ["28 Mar Pedido recebido", "29 Mar Entregue"], edits: [] },
  { id: "#0215", customer: "Thiago Souza", initials: "TS", dateTime: "27 Mar · 18:08", deliveryDate: "28 Mar", deliveryTone: "calm", value: 149.9, payment: "Cartão", paymentStatus: "Pago", status: "Entregues", notes: "Retirada no balcão.", items: ["Bolo de Aniversário Personalizado · 1x"], timeline: ["27 Mar Pedido recebido", "28 Mar Entregue"], edits: ["Confirmação de retirada às 17:40"] },
  { id: "#0212", customer: "Aline Barbosa", initials: "AB", dateTime: "27 Mar · 08:30", deliveryDate: "30 Mar", deliveryTone: "calm", value: 94.9, payment: "Transferência", paymentStatus: "Pago", status: "Entregues", notes: "", items: ["Bolo Red Velvet · Pequeno · 1x"], timeline: ["27 Mar Pedido recebido", "30 Mar Entregue"], edits: [] }
];

baseData.recentOrdersTable = [
  ["#0234", "Marina Costa", "Bolo Red Velvet", "02/04/2026", 289.9, "Pendente"],
  ["#0235", "Júlia Ferraz", "Torta de Morango", "03/04/2026", 164.8, "Em Produção"],
  ["#0231", "Beatriz Prado", "Bolo Personalizado", "04/04/2026", 349.9, "Pendente"],
  ["#0229", "Camila Nunes", "Bolo de Chocolate", "03/04/2026", 249.9, "Em Produção"],
  ["#0224", "Renata Lima", "Torta de Limão", "02/04/2026", 89.9, "Pronto"],
  ["#0221", "Mateus Alves", "Cupcakes Sortidos", "05/04/2026", 59.9, "Entregue"],
  ["#0218", "Larissa Pires", "Pudim Premium", "29/03/2026", 179.8, "Entregue"],
  ["#0208", "Pedro Martins", "Brigadeiros Gourmet", "26/03/2026", 74.9, "Cancelado"]
];

baseData.transactions = Array.from({ length: 20 }, (_, index) => {
  const samples = [
    ["02/04/2026", "#0234", "Marina Costa", "Bolos", "Bolo Red Velvet", 1, 289.9, "PIX", "Pago"],
    ["02/04/2026", "#0235", "Júlia Ferraz", "Tortas", "Torta de Morango", 1, 164.8, "Cartão", "Pago"],
    ["01/04/2026", "#0231", "Beatriz Prado", "Especiais", "Bolo Personalizado", 1, 349.9, "Transferência", "Pendente"],
    ["31/03/2026", "#0229", "Camila Nunes", "Bolos", "Bolo de Chocolate Belga", 1, 249.9, "PIX", "Pago"],
    ["31/03/2026", "#0228", "Daniel Rocha", "Cupcakes", "Cupcakes Sortidos", 2, 119.8, "Dinheiro", "Pendente"]
  ];
  return samples[index % samples.length];
});

baseData.clients = [
  { name: "Marina Costa", initials: "MC", phone: "(71) 99912-3456", email: "marina.costa@email.com", city: "Salvador", orders: 8, total: 1480.3, last: "30/03/2026", birthday: "03/04", classification: "VIP", notes: "Prefere sabores com frutas vermelhas." },
  { name: "Júlia Ferraz", initials: "JF", phone: "(75) 98877-1098", email: "jferraz@email.com", city: "Feira de Santana", orders: 4, total: 524.7, last: "02/04/2026", birthday: "15/08", classification: "Novo", notes: "" },
  { name: "Beatriz Prado", initials: "BP", phone: "(71) 99123-5678", email: "beatriz.prado@email.com", city: "Lauro de Freitas", orders: 6, total: 1042.8, last: "01/04/2026", birthday: "19/10", classification: "VIP", notes: "Eventos corporativos frequentes." },
  { name: "Camila Nunes", initials: "CN", phone: "(77) 98123-1144", email: "camila.n@email.com", city: "Vitória da Conquista", orders: 7, total: 980.4, last: "31/03/2026", birthday: "11/05", classification: "Fiel", notes: "" },
  { name: "Daniel Rocha", initials: "DR", phone: "(71) 99666-1414", email: "d.rocha@email.com", city: "Camaçari", orders: 5, total: 618.2, last: "31/03/2026", birthday: "23/09", classification: "Fiel", notes: "" },
  { name: "Renata Lima", initials: "RL", phone: "(73) 99988-4455", email: "renata.l@email.com", city: "Ilhéus", orders: 3, total: 289.4, last: "30/03/2026", birthday: "12/12", classification: "Novo", notes: "" },
  { name: "Mateus Alves", initials: "MA", phone: "(71) 99876-2211", email: "mateus.alves@email.com", city: "Salvador", orders: 9, total: 1128.9, last: "29/03/2026", birthday: "02/02", classification: "VIP", notes: "" },
  { name: "Larissa Pires", initials: "LP", phone: "(71) 99770-9090", email: "larissa.p@email.com", city: "Salvador", orders: 5, total: 688.3, last: "28/03/2026", birthday: "07/04", classification: "Fiel", notes: "Cliente de datas comemorativas." },
  { name: "Thiago Souza", initials: "TS", phone: "(74) 99911-2233", email: "thiago.s@email.com", city: "Juazeiro", orders: 2, total: 204.8, last: "27/03/2026", birthday: "18/07", classification: "Novo", notes: "" },
  { name: "Aline Barbosa", initials: "AB", phone: "(71) 99555-7878", email: "aline.b@email.com", city: "Salvador", orders: 10, total: 1324.9, last: "27/03/2026", birthday: "30/11", classification: "VIP", notes: "" },
  { name: "Carlos Dias", initials: "CD", phone: "(75) 99789-6644", email: "carlos.dias@email.com", city: "Feira de Santana", orders: 1, total: 94.9, last: "20/02/2026", birthday: "05/04", classification: "Novo", notes: "" },
  { name: "Rafaela Souza", initials: "RS", phone: "(71) 99443-2121", email: "rafa.s@email.com", city: "Lauro de Freitas", orders: 11, total: 1678.1, last: "25/03/2026", birthday: "07/04", classification: "VIP", notes: "" },
  { name: "Paulo Mendes", initials: "PM", phone: "(73) 99331-1122", email: "paulo.m@email.com", city: "Ilhéus", orders: 6, total: 710.2, last: "01/02/2026", birthday: "08/04", classification: "Inativo", notes: "Não compra há mais de 60 dias." },
  { name: "Lívia Nascimento", initials: "LN", phone: "(71) 99612-9000", email: "livia.n@email.com", city: "Salvador", orders: 7, total: 874.5, last: "26/03/2026", birthday: "04/04", classification: "Fiel", notes: "" },
  { name: "Pedro Martins", initials: "PM", phone: "(77) 99109-3030", email: "pedro.m@email.com", city: "Barreiras", orders: 3, total: 190.1, last: "12/01/2026", birthday: "17/06", classification: "Inativo", notes: "" }
];

const elements = {
  appContent: document.getElementById("appContent"),
  breadcrumb: document.getElementById("breadcrumb"),
  globalPeriod: document.getElementById("globalPeriod"),
  globalSearch: document.getElementById("globalSearch"),
  modalOverlay: document.getElementById("modalOverlay"),
  modalBody: document.getElementById("modalBody"),
  modalClose: document.getElementById("modalClose"),
  toastStack: document.getElementById("toastStack")
};

document.addEventListener("DOMContentLoaded", () => {
  bindTopLevelEvents();
  renderApp();
  queueInitialToasts();
});

function bindTopLevelEvents() {
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.addEventListener("click", () => {
      appState.currentSection = button.dataset.section;
      document.querySelectorAll(".nav-item").forEach((item) => item.classList.toggle("is-active", item === button));
      renderApp();
    });
  });

  elements.globalPeriod.addEventListener("change", (event) => {
    appState.globalPeriod = event.target.value;
    renderApp();
    toast("info", `Período global alterado para ${periodMap[appState.globalPeriod].label}.`);
  });

  elements.globalSearch.addEventListener("input", (event) => {
    appState.globalSearch = event.target.value.trim().toLowerCase();
    renderApp();
  });

  elements.modalClose.addEventListener("click", closeModal);
  elements.modalOverlay.addEventListener("click", (event) => {
    if (event.target === elements.modalOverlay) closeModal();
  });
}

function renderApp() {
  elements.breadcrumb.textContent = buildBreadcrumb();
  elements.appContent.innerHTML = renderSection();
  bindSectionEvents();
  applyDynamicStyles(elements.appContent);
}

function buildBreadcrumb() {
  const labels = {
    dashboard: "Dashboard",
    faturamento: "Dashboard > Faturamento",
    pedidos: "Dashboard > Pedidos",
    clientes: "Dashboard > Clientes",
    produtos: "Dashboard > Produtos",
    relatorios: "Dashboard > Relatórios",
    configuracoes: "Dashboard > Configurações"
  };
  return labels[appState.currentSection];
}

function getMultiplier() {
  return periodMap[appState.globalPeriod].multiplier;
}

function scaledValue(value) {
  return value * getMultiplier();
}

function formatCurrency(value) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}

function renderSection() {
  const renderers = {
    dashboard: renderDashboard,
    faturamento: renderFaturamento,
    pedidos: renderPedidos,
    clientes: renderClientes,
    produtos: renderProdutos,
    relatorios: renderRelatorios,
    configuracoes: renderConfiguracoes
  };
  return renderers[appState.currentSection]();
}

function renderPageHeader(title, subtitle, actions = "") {
  return `
    <header class="page-header">
      <div>
        <h2 class="page-title">${title}</h2>
        <p class="page-subtitle">${subtitle}</p>
        <div class="decor-line"></div>
      </div>
      ${actions}
    </header>
  `;
}

function renderDashboard() {
  const revenue = scaledValue(18420);
  const orders = Math.round(scaledValue(187));
  const clients = Math.max(12, Math.round(scaledValue(94)));
  const ticket = scaledValue(98.5) / Math.max(getMultiplier(), 0.35);
  const goalPercent = Math.min(100, (revenue / scaledValue(22000)) * 100);
  const productTotal = baseData.productsTop.reduce((sum, product) => sum + product.revenue, 0);

  return `
    <section class="page-section">
      ${renderPageHeader("Sweet Dashboard", "Visão geral delicada do desempenho da confeitaria, com foco em vendas, pedidos e experiência do cliente.")}
      <div class="print-only print-header">
        <strong>Sweet Confeitaria</strong>
        <div>Relatório impresso em ${new Date().toLocaleDateString("pt-BR")} · Período ${periodMap[appState.globalPeriod].label}</div>
      </div>
      <div class="kpi-grid">
        ${renderKpiCard("Faturamento do Mês", formatCurrency(revenue), "+14,2% vs mês anterior", "gold", "💰", [8, 12, 9, 14, 13, 16, 18], false)}
        ${renderKpiCard("Pedidos do Mês", `${orders} pedidos`, "+8,5%", "rose", "🛍️", [9, 8, 10, 13, 12, 14, 16], false)}
        ${renderKpiCard("Clientes Ativos", `${clients} clientes`, "+5 novos este mês", "blush", "👥", [5, 5, 6, 7, 8, 8, 9], false)}
        ${renderKpiCard("Ticket Médio", formatCurrency(ticket), "-3,1%", "terracotta", "🎯", [7, 8, 8, 7, 7, 6, 6], true)}
      </div>
      <div class="small-kpi-grid">
        <article class="metric-card">
          <div class="metric-card__top"><div><div class="metric-card__title">Pedidos Pendentes</div><div class="metric-card__value">12</div></div><span class="badge warning pulse">Urgentes</span></div>
        </article>
        <article class="metric-card">
          <div class="metric-card__top"><div><div class="metric-card__title">Avaliação Média</div><div class="metric-card__value">4.8 ⭐</div></div><span class="badge info">143 avaliações</span></div>
        </article>
        <article class="metric-card">
          <div class="metric-card__top"><div><div class="metric-card__title">Meta do Mês</div><div class="metric-card__value">${goalPercent.toFixed(1)}%</div></div><span class="badge pink">${formatCurrency(revenue)} de ${formatCurrency(scaledValue(22000))}</span></div>
          <div class="progress"><span data-progress="${goalPercent}"></span></div>
        </article>
      </div>
      <div class="dashboard-panels">
        <article class="panel">
          <div class="panel-header"><div><h3 class="panel-title">Faturamento dos Últimos 6 Meses</h3><p class="panel-subtitle">Crescimento consistente com destaque para eventos e encomendas personalizadas.</p></div></div>
          ${barChartSvg(baseData.monthlyRevenue.map((value) => scaledValue(value)), ["Set", "Out", "Nov", "Dez", "Jan", "Fev"], scaledValue(14600))}
        </article>
        <article class="panel">
          <div class="panel-header"><div><h3 class="panel-title">🎂 Top Produtos</h3><p class="panel-subtitle">Mix campeão do período selecionado.</p></div></div>
          <div class="ranking-list">
            ${baseData.productsTop.slice(0, 6).map((product, index) => {
              const percent = (product.revenue / productTotal) * 100;
              return `<div class="ranking-item"><span class="ranking-index">${index + 1}º</span><div class="ranking-item__body"><strong>${product.emoji} ${product.name}</strong><div class="text-muted">${product.units} un · ${formatCurrency(scaledValue(product.revenue))}</div><div class="product-progress"><div class="progress"><span class="${index % 2 ? "alt" : ""}" data-progress="${percent}"></span></div></div></div></div>`;
            }).join("")}
          </div>
        </article>
      </div>
      <div class="bottom-panels">
        <article class="panel">
          <div class="panel-header"><div><h3 class="panel-title">Pedidos Recentes</h3><p class="panel-subtitle">Acompanhamento rápido dos próximos envios.</p></div></div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>#Pedido</th><th>Cliente</th><th>Produto</th><th>Data Entrega</th><th>Valor</th><th>Status</th><th>Ações</th></tr></thead>
              <tbody>
                ${baseData.recentOrdersTable.map(([id, client, product, delivery, value, status]) => `<tr><td>${id}</td><td>${client}</td><td>${product}</td><td>${delivery}</td><td>${formatCurrency(scaledValue(value))}</td><td>${statusBadge(status)}</td><td><button class="table-action" data-action="open-order" data-order="${id}">Ver</button></td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        </article>
        <article class="panel">
          <div class="panel-header"><div><h3 class="panel-title">🎉 Datas Importantes</h3><p class="panel-subtitle">Aniversários dos próximos 7 dias.</p></div></div>
          <div class="birthday-list">
            ${baseData.birthdays.map((person) => `<div class="birthday-item"><div class="birthday-avatar">${person.initials}</div><div class="birthday-item__body"><strong>${person.name}</strong><div class="text-muted">${person.date} · ${person.city}</div></div><button class="ghost-button" data-action="message" data-name="${person.name}">Enviar mensagem</button></div>`).join("")}
          </div>
        </article>
      </div>
    </section>
  `;
}

function renderKpiCard(title, value, change, tone, icon, sparkData, negative) {
  return `
    <article class="metric-card">
      <div class="metric-card__top">
        <div>
          <div class="metric-card__title">${title}</div>
          <div class="metric-card__value">${value}</div>
          <div class="metric-card__change ${negative ? "negative" : ""}">${negative ? "▼" : "▲"} ${change}</div>
        </div>
        <div class="metric-icon ${tone}">${icon}</div>
      </div>
      <div class="sparkline">${sparklineSvg(sparkData)}</div>
    </article>
  `;
}

function renderFaturamento() {
  const filters = appState.filters.faturamento;
  const filteredTransactions = getFilteredTransactions();
  const pageSize = 10;
  const pagedItems = filteredTransactions.slice((filters.page - 1) * pageSize, filters.page * pageSize);
  const totalPages = Math.max(1, Math.ceil(filteredTransactions.length / pageSize));
  const totalPeriod = filteredTransactions.reduce((sum, tx) => sum + tx[6], 0) * getMultiplier();
  const popularPayment = baseData.paymentBreakdown[0];
  const bestSale = baseData.transactions.reduce((best, tx) => (tx[6] > best[6] ? tx : best), baseData.transactions[0]);

  return `
    <section class="page-section">
      ${renderPageHeader("Faturamento", "Controle completo de receita, metas e transações do período selecionado.", `<button class="ghost-button" data-action="export-transactions">⬇ Exportar</button>`)}
      <div class="filters-grid">
        ${selectField("Período", "fat-period", ["Hoje", "Semana", "Mês", "Trimestre", "Ano", "Personalizado"], filters.period)}
        ${selectField("Categoria", "fat-category", ["Todos", "Bolos", "Cupcakes", "Tortas", "Doces", "Outros"], filters.category)}
        ${textField("Buscar", "fat-search", "Cliente ou produto", filters.search)}
        ${selectField("Forma Pgto", "fat-payment", ["Todos", "Cartão", "PIX", "Dinheiro", "Transferência"], filters.payment)}
      </div>
      <div class="faturamento-grid">
        <article class="panel">
          <div class="panel-header"><div><h3 class="panel-title">Receita vs Meta</h3><p class="panel-subtitle">Linha rosa para receita real e dourado tracejado para meta.</p></div></div>
          ${lineChartSvg(baseData.monthlyRevenue.map((value) => scaledValue(value)), baseData.revenueMeta.map((value) => scaledValue(value)), ["Set", "Out", "Nov", "Dez", "Jan", "Fev"])}
          <div class="legend-row"><span><span class="legend-dot" data-color="#D4688A"></span> Receita real</span><span><span class="legend-dot" data-color="#C9A96E"></span> Meta mensal</span></div>
        </article>
        <article class="panel">
          <div class="panel-header"><div><h3 class="panel-title">Receita por Categoria</h3><p class="panel-subtitle">Distribuição do total do período em SVG puro.</p></div></div>
          <div class="modal-grid">
            <div>${donutChartSvg(baseData.categoryBreakdown, totalPeriod)}</div>
            <div class="transaction-legend">
              ${baseData.categoryBreakdown.map((item) => `<div class="ranking-item"><span class="legend-dot" data-color="${item.color}"></span><div class="ranking-item__body"><strong>${item.label}</strong><div class="text-muted">${item.percent}% · ${formatCurrency(scaledValue(item.value))}</div></div></div>`).join("")}
            </div>
          </div>
        </article>
      </div>
      <div class="insights-grid">
        <article class="stat-card"><div class="metric-card__title">Maior venda do período</div><div class="stat-card__value">${formatCurrency(scaledValue(bestSale[6]))}</div><div class="text-muted">${bestSale[4]} · ${bestSale[2]}</div></article>
        <article class="stat-card"><div class="metric-card__title">Forma de pagamento mais usada</div><div class="stat-card__value">${popularPayment.icon} ${popularPayment.label}</div><div class="progress"><span data-progress="${popularPayment.value}"></span></div></article>
        <article class="stat-card"><div class="metric-card__title">Dias com maior faturamento</div>${weekHeatmapSvg([28, 35, 42, 48, 68, 91, 77])}</article>
        <article class="stat-card"><div class="metric-card__title">Taxa de cancelamento</div><div class="stat-card__value">2,8%</div><div class="badge success">Abaixo do limite</div></article>
      </div>
      <article class="panel">
        <div class="table-controls"><div class="section-toolbar">${selectField("Status", "fat-status", ["Todos", "Pago", "Pendente", "Cancelado", "Estornado"], filters.status)}</div><div class="text-muted">${filteredTransactions.length} transações encontradas</div></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Data</th><th>Nº Pedido</th><th>Cliente</th><th>Categoria</th><th>Produto</th><th>Qtd</th><th>Valor</th><th>Forma Pgto</th><th>Status</th></tr></thead>
            <tbody>${pagedItems.map((tx) => `<tr><td>${tx[0]}</td><td>${tx[1]}</td><td>${tx[2]}</td><td>${tx[3]}</td><td>${tx[4]}</td><td>${tx[5]}</td><td>${formatCurrency(scaledValue(tx[6]))}</td><td>${paymentLabel(tx[7])}</td><td>${statusBadge(tx[8])}</td></tr>`).join("")}</tbody>
          </table>
        </div>
        <div class="section-toolbar"><span class="text-muted">Página ${filters.page} de ${totalPages}</span><div><button class="ghost-button" data-action="fat-prev">Anterior</button><button class="ghost-button" data-action="fat-next">Próxima</button></div></div>
      </article>
    </section>
  `;
}

function renderPedidos() {
  const columns = [
    { key: "Novos", title: "Novos 🔔", tone: "new" },
    { key: "Em Produção", title: "Em Produção 🔄", tone: "progress" },
    { key: "Prontos", title: "Prontos ✅", tone: "ready" },
    { key: "Entregues", title: "Entregues 🏁", tone: "done" }
  ];
  const filters = appState.filters.pedidos;

  return `
    <section class="page-section">
      ${renderPageHeader("Pedidos", "Fluxo operacional em formato kanban, com foco em prazo, pagamento e produção.")}
      <div class="filters-grid">
        ${textField("Busca", "ped-search", "Cliente ou número", filters.search)}
        ${selectField("Entrega", "ped-delivery", ["all", "Hoje", "Esta semana", "Próximos dias"], filters.delivery)}
        ${selectField("Pagamento", "ped-payment", ["all", "PIX", "Cartão", "Dinheiro", "Transferência"], filters.payment)}
        <div class="field"><label>Urgência</label><button class="ghost-button" data-action="toggle-urgent">${filters.urgentOnly ? "Mostrar todos" : "Mostrar apenas urgentes"}</button></div>
      </div>
      <div class="kanban-board">
        ${columns.map((column) => {
          const orders = getFilteredOrders().filter((order) => order.status === column.key);
          return `<article class="kanban-column" data-tone="${column.tone}"><div class="kanban-header"><h3 class="panel-title">${column.title}</h3><span class="badge pink">${orders.length}</span></div><div class="kanban-list">${orders.map(renderOrderCard).join("") || `<div class="text-muted">Nenhum pedido aqui.</div>`}</div></article>`;
        }).join("")}
      </div>
    </section>
  `;
}

function renderOrderCard(order) {
  const urgency = {
    urgent: `<span class="badge danger">🔴 Urgente</span>`,
    week: `<span class="badge warning">🟡 Esta semana</span>`,
    calm: `<span class="badge success">🟢 Tranquilo</span>`
  };

  return `
    <article class="order-card" data-action="open-order" data-order="${order.id}">
      <div class="order-card__header"><div><strong>${order.id}</strong><div class="text-muted">${order.dateTime}</div></div>${urgency[order.deliveryTone]}</div>
      <div class="customer-hero"><div class="birthday-avatar">${order.initials}</div><div class="ranking-item__body"><strong>${order.customer}</strong><div class="text-muted">Entrega ${order.deliveryDate}</div></div></div>
      <div class="order-items">${order.items.map((item) => `<div>${item}</div>`).join("")}</div>
      <div class="order-card__meta"><div><strong>${formatCurrency(order.value * getMultiplier())}</strong></div><div class="text-muted">${paymentLabel(order.payment)} · ${order.paymentStatus === "Pago" ? "Pago ✓" : "Pendente !"}</div>${order.notes ? `<em>${order.notes}</em>` : ""}</div>
      <div class="order-card__actions">
        <button class="mini-button" data-action="advance-order" data-order="${order.id}" title="Avançar status">→</button>
        <button class="mini-button" data-action="open-order" data-order="${order.id}" title="Editar">✏️</button>
        <button class="mini-button" data-action="cancel-order" data-order="${order.id}" title="Cancelar">✕</button>
      </div>
    </article>
  `;
}

function renderClientes() {
  const clients = getFilteredClients();
  return `
    <section class="page-section">
      ${renderPageHeader("Clientes", "Relacionamento, recorrência e histórico de compra em um só lugar.")}
      <div class="metrics-row">
        <article class="metric-card"><div class="metric-card__title">Total de Clientes</div><div class="metric-card__value">94</div></article>
        <article class="metric-card"><div class="metric-card__title">Novos este mês</div><div class="metric-card__value">11</div></article>
        <article class="metric-card"><div class="metric-card__title">Clientes Recorrentes</div><div class="metric-card__value">67 <span class="text-muted">(71,3%)</span></div></article>
      </div>
      <div class="filters-grid">
        ${textField("Busca", "client-search", "Nome, telefone ou e-mail", appState.filters.clientes.search)}
        ${selectField("Classificação", "client-classification", ["Todos", "VIP", "Fiel", "Novo", "Inativo"], appState.filters.clientes.classification)}
        ${selectField("Ordenar por", "client-sort", ["name", "total", "last", "orders"], appState.filters.clientes.sort, { labels: { name: "Nome", total: "Total gasto", last: "Último pedido", orders: "Nº pedidos" } })}
      </div>
      <article class="panel">
        <div class="table-wrap">
          <table>
            <thead><tr><th>Avatar+Nome</th><th>Telefone</th><th>E-mail</th><th>Cidade</th><th>Total Pedidos</th><th>Total Gasto</th><th>Última Compra</th><th>Classificação</th><th>Ações</th></tr></thead>
            <tbody>
              ${clients.map((client) => `<tr><td><div class="ranking-item"><div class="client-avatar">${client.initials}</div><div class="ranking-item__body"><strong>${client.name}</strong><div class="text-muted">${client.city}</div></div></div></td><td>${client.phone}</td><td>${client.email}</td><td>${client.city}</td><td>${client.orders}</td><td>${formatCurrency(client.total * getMultiplier())}</td><td>${client.last}</td><td>${classificationBadge(client.classification)}</td><td><button class="table-action" data-action="open-client" data-client="${client.name}">Ver perfil</button><button class="table-action" data-action="open-client" data-client="${client.name}">Histórico</button><button class="table-action" data-action="message" data-name="${client.name}">Enviar mensagem</button></td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </article>
    </section>
  `;
}

function renderProdutos() {
  const products = getFilteredProducts();
  return `
    <section class="page-section">
      ${renderPageHeader("Produtos", "Portfólio mais vendido, com performance, avaliação e disponibilidade.")}
      <div class="filters-grid">
        ${textField("Busca", "prod-search", "Nome do produto", appState.filters.produtos.search)}
        ${selectField("Categoria", "prod-category", ["Todos", "Bolos", "Cupcakes", "Tortas", "Doces", "Sobremesas", "Especiais"], appState.filters.produtos.category)}
        ${selectField("Ordenação", "prod-sort", ["Mais vendido", "Maior receita", "Melhor avaliação", "Alfabético"], appState.filters.produtos.sort)}
        <div class="field"><label>Status</label><button class="ghost-button" data-action="toggle-active">${appState.filters.produtos.activeOnly ? "Mostrar todos" : "Mostrar apenas ativos"}</button></div>
      </div>
      <article class="panel">
        <div class="panel-header"><div><h3 class="panel-title">Top 10 produtos mais vendidos</h3><p class="panel-subtitle">Barras horizontais com destaque para participação no período.</p></div></div>
        ${horizontalBarsSvg(products.slice(0, 10))}
      </article>
      <div class="products-grid">
        ${products.map((product) => `<article class="product-card"><div class="section-toolbar"><div class="product-hero">${product.emoji}</div>${productStatusBadge(product.status)}</div><h3 class="panel-title">${product.name}</h3><div class="badge pink">${product.category}</div><div class="product-card__meta">${formatCurrency(getProductPrice(product.name))}</div><div class="text-muted">Total vendido: ${Math.round(product.units * getMultiplier())} un · ${formatCurrency(product.revenue * getMultiplier())}</div><div class="text-muted">Avaliação média: ${"★".repeat(Math.round(product.rating))} <span>${product.rating.toFixed(1)}</span></div><div class="mini-line">${sparklineSvg(product.trend)}</div><div class="section-toolbar"><button class="ghost-button" data-action="product-edit" data-product="${product.name}">Editar</button><button class="ghost-button" data-action="product-history" data-product="${product.name}">Ver histórico</button></div></article>`).join("")}
      </div>
    </section>
  `;
}

function renderRelatorios() {
  const filters = appState.filters.relatorios;
  const topClients = [...baseData.clients].sort((a, b) => b.total - a.total).slice(0, 5);
  return `
    <section class="page-section">
      ${renderPageHeader("Relatórios", "Análises visuais para acompanhar faturamento, produtos, clientes e comparativos.", `<button class="primary-button" data-action="print-report">Gerar Relatório PDF</button>`)}
      <div class="filters-grid">
        ${selectField("Período", "rel-period", ["week", "month", "quarter", "semester", "year"], filters.period, { labels: { week: "Semana", month: "Mês", quarter: "Trimestre", semester: "Semestre", year: "Ano" } })}
        ${selectField("Tipo", "rel-type", ["Faturamento", "Produtos", "Clientes", "Comparativo"], filters.type)}
        ${selectField("Comparar A", "rel-compare-a", ["Jan", "Fev", "Mar", "Abr"], filters.compareA)}
        ${selectField("Comparar B", "rel-compare-b", ["Fev", "Mar", "Abr", "Mai"], filters.compareB)}
      </div>
      <div class="report-grid">
        <article class="panel"><h3 class="panel-title">Evolução Mensal</h3>${areaChartSvg(baseData.monthlyRevenue.map((value) => scaledValue(value)), ["Set", "Out", "Nov", "Dez", "Jan", "Fev"])}</article>
        <article class="panel"><h3 class="panel-title">Ano Atual vs Ano Anterior</h3>${groupedBarsSvg(baseData.monthlyRevenue.map((value) => scaledValue(value)), [9800, 11500, 11000, 12900, 13800, 14900].map((value) => scaledValue(value)), ["Set", "Out", "Nov", "Dez", "Jan", "Fev"])}</article>
      </div>
      <div class="report-grid">
        <article class="panel"><h3 class="panel-title">Receita por Dia da Semana</h3>${simpleBarsSvg([["Seg", 6], ["Ter", 9], ["Qua", 11], ["Qui", 14], ["Sex", 28], ["Sáb", 24], ["Dom", 8]])}</article>
        <article class="panel"><h3 class="panel-title">Formas de Pagamento</h3>${simpleHorizontalSvg(baseData.paymentBreakdown)}</article>
      </div>
      <article class="panel">
        <div class="section-toolbar"><div><h3 class="panel-title">Relatório de Produtos</h3><p class="panel-subtitle">Tabela exportável em CSV com os principais indicadores.</p></div><button class="ghost-button" data-action="export-csv">Exportar CSV</button></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Produto</th><th>Qtd vendida</th><th>Receita</th><th>% do total</th><th>Ticket médio</th><th>Avaliação</th></tr></thead>
            <tbody>${baseData.productsTop.map((product) => `<tr><td>${product.name}</td><td>${Math.round(product.units * getMultiplier())}</td><td>${formatCurrency(product.revenue * getMultiplier())}</td><td>${((product.revenue / 16650) * 100).toFixed(1)}%</td><td>${formatCurrency((product.revenue / product.units) * getMultiplier())}</td><td>${product.rating.toFixed(1)}</td></tr>`).join("")}</tbody>
          </table>
        </div>
      </article>
      <div class="report-grid">
        <article class="panel"><h3 class="panel-title">Relatório de Clientes</h3>${simpleBarsSvg([["Jan", 8], ["Fev", 11], ["Mar", 9], ["Abr", 13], ["Mai", 10], ["Jun", 12]])}<div class="legend-row"><span>Retenção: 67 retornaram</span><span>Únicos: 27</span></div>${simpleHorizontalSvg([{ label: "Salvador", value: 42 }, { label: "Feira de Santana", value: 16 }, { label: "Lauro de Freitas", value: 14 }, { label: "Ilhéus", value: 11 }, { label: "Outras", value: 17 }])}</article>
        <article class="panel"><h3 class="panel-title">Top 5 clientes por valor gasto</h3><div class="customer-top-list">${topClients.map((client, index) => `<div class="customer-rank-item"><div class="birthday-avatar">${client.initials}</div><div class="customer-rank-body"><strong>${index + 1}. ${client.name}</strong><div class="text-muted">${client.city} · ${formatCurrency(client.total * getMultiplier())}</div></div></div>`).join("")}</div></article>
      </div>
      <article class="panel">
        <div class="section-toolbar"><div><h3 class="panel-title">Relatório Comparativo</h3><p class="panel-subtitle">Comparação lado a lado entre dois períodos.</p></div></div>
        <div class="compare-grid compare-grid--four">
          ${[{ label: "Faturamento", current: 18420, previous: 15600 }, { label: "Pedidos", current: 187, previous: 172 }, { label: "Ticket Médio", current: 98.5, previous: 101.6 }, { label: "Clientes Ativos", current: 94, previous: 86 }].map((item) => {
            const diff = item.current - item.previous;
            const positive = diff >= 0;
            const percent = (diff / item.previous) * 100;
            return `<article class="stat-card"><div class="metric-card__title">${item.label}</div><div class="compare-card__value">${item.label === "Faturamento" || item.label === "Ticket Médio" ? formatCurrency(item.current * getMultiplier()) : Math.round(item.current * getMultiplier())}</div><div class="${positive ? "badge success" : "badge danger"}">${positive ? "▲" : "▼"} ${Math.abs(percent).toFixed(1)}% · ${Math.abs(diff).toFixed(1)}</div></article>`;
          }).join("")}
        </div>
      </article>
    </section>
  `;
}

function renderConfiguracoes() {
  return `
    <section class="page-section">
      ${renderPageHeader("Configurações", "Ajustes rápidos para operação, alertas e experiência do painel.")}
      <div class="report-grid">
        <article class="settings-card">
          <h3 class="panel-title">Preferências gerais</h3>
          <div class="settings-row"><div><strong>Alertas inteligentes</strong><div class="text-muted">Avisos proativos sobre prazos, meta e pedidos críticos.</div></div><button class="switch ${appState.filters.configuracoes.alerts ? "active" : ""}" data-setting="alerts" aria-label="Alternar alertas"></button></div>
          <div class="settings-row"><div><strong>Atalho para impressão</strong><div class="text-muted">Abrir impressão rápida ao gerar relatórios.</div></div><button class="switch ${appState.filters.configuracoes.autoPrint ? "active" : ""}" data-setting="autoPrint" aria-label="Alternar impressão"></button></div>
          <div class="settings-row"><div><strong>Sidebar premium escura</strong><div class="text-muted">Manter a estética rosé premium com contraste alto.</div></div><button class="switch ${appState.filters.configuracoes.darkSidebar ? "active" : ""}" data-setting="darkSidebar" aria-label="Alternar sidebar"></button></div>
        </article>
        <article class="settings-card">
          <h3 class="panel-title">Resumo do sistema</h3>
          <ul class="settings-list"><li><strong>Live Server:</strong> Compatível com abertura direta no navegador.</li><li><strong>Arquivos:</strong> index.html, style.css e script.js separados.</li><li><strong>Gráficos:</strong> Todos em SVG puro, sem bibliotecas externas.</li><li><strong>Interatividade:</strong> Filtros, navegação, toasts, modais e exportação ativos.</li></ul>
          <button class="primary-button" data-action="save-settings">Salvar preferências</button>
        </article>
      </div>
    </section>
  `;
}

function bindSectionEvents() {
  bindField("fat-period", (value) => updateFilter("faturamento", "period", value));
  bindField("fat-category", (value) => updateFilter("faturamento", "category", value));
  bindField("fat-payment", (value) => updateFilter("faturamento", "payment", value));
  bindField("fat-status", (value) => updateFilter("faturamento", "status", value));
  bindField("fat-search", (value) => updateFilter("faturamento", "search", value));
  bindField("ped-search", (value) => updateFilter("pedidos", "search", value));
  bindField("ped-delivery", (value) => updateFilter("pedidos", "delivery", value));
  bindField("ped-payment", (value) => updateFilter("pedidos", "payment", value));
  bindField("client-search", (value) => updateFilter("clientes", "search", value));
  bindField("client-classification", (value) => updateFilter("clientes", "classification", value));
  bindField("client-sort", (value) => updateFilter("clientes", "sort", value));
  bindField("prod-search", (value) => updateFilter("produtos", "search", value));
  bindField("prod-category", (value) => updateFilter("produtos", "category", value));
  bindField("prod-sort", (value) => updateFilter("produtos", "sort", value));
  bindField("rel-period", (value) => updateFilter("relatorios", "period", value));
  bindField("rel-type", (value) => updateFilter("relatorios", "type", value));
  bindField("rel-compare-a", (value) => updateFilter("relatorios", "compareA", value));
  bindField("rel-compare-b", (value) => updateFilter("relatorios", "compareB", value));

  [elements.appContent, elements.modalBody].forEach((scope) => {
    scope.querySelectorAll("[data-action], [data-setting]").forEach((element) => {
      element.addEventListener("click", handleActionClick);
    });
  });

  const modalTextarea = elements.modalBody.querySelector("[data-modal-notes]");
  if (modalTextarea) {
    modalTextarea.addEventListener("input", (event) => {
      const order = baseData.orders.find((item) => item.id === appState.ui.openModal);
      if (order) order.notes = event.target.value;
    });
  }
}

function bindField(id, callback) {
  const field = document.getElementById(id);
  if (!field) return;
  field.addEventListener("input", (event) => callback(event.target.value));
  field.addEventListener("change", (event) => callback(event.target.value));
}

function updateFilter(section, key, value) {
  appState.filters[section][key] = value;
  if (section === "faturamento" && key !== "page") appState.filters.faturamento.page = 1;
  renderApp();
}

function handleActionClick(event) {
  event.stopPropagation();
  const target = event.currentTarget;
  const action = target.dataset.action;
  const id = target.dataset.order;
  const client = target.dataset.client;
  const name = target.dataset.name;
  const product = target.dataset.product;
  const setting = target.dataset.setting;

  if (action === "open-order" && id) openOrderModal(id);
  if (action === "open-client" && client) openClientModal(client);
  if (action === "message") toast("pink", `Mensagem preparada para ${name}.`);
  if (action === "advance-order" && id) advanceOrderStatus(id);
  if (action === "cancel-order" && id) cancelOrder(id);
  if (action === "toggle-urgent") {
    appState.filters.pedidos.urgentOnly = !appState.filters.pedidos.urgentOnly;
    renderApp();
  }
  if (action === "toggle-active") {
    appState.filters.produtos.activeOnly = !appState.filters.produtos.activeOnly;
    renderApp();
  }
  if (action === "fat-prev") {
    appState.filters.faturamento.page = Math.max(1, appState.filters.faturamento.page - 1);
    renderApp();
  }
  if (action === "fat-next") {
    const totalPages = Math.max(1, Math.ceil(getFilteredTransactions().length / 10));
    appState.filters.faturamento.page = Math.min(totalPages, appState.filters.faturamento.page + 1);
    renderApp();
  }
  if (action === "export-csv") exportProductsCsv();
  if (action === "export-transactions") exportTransactionsCsv();
  if (action === "print-report") {
    toast("info", "Relatório gerado com sucesso");
    window.print();
  }
  if (action === "product-edit") toast("info", `Editor rápido aberto para ${product}.`);
  if (action === "product-history") toast("info", `Histórico do produto ${product} carregado.`);
  if (action === "save-settings") toast("success", "Preferências salvas com sucesso.");
  if (action === "mark-paid" && id) {
    const order = baseData.orders.find((item) => item.id === id);
    if (order) {
      order.paymentStatus = "Pago";
      toast("success", "Pagamento confirmado com sucesso.");
      openOrderModal(id);
    }
  }
  if (setting) toggleSetting(setting);
}

function openOrderModal(orderId) {
  const order = baseData.orders.find((item) => item.id === orderId);
  if (!order) return;
  appState.ui.openModal = orderId;
  elements.modalBody.innerHTML = `
    <div class="modal-section">
      <h2 class="modal-title" id="modalTitle">Detalhes do Pedido ${order.id}</h2>
      <p class="page-subtitle">${order.customer} · entrega em ${order.deliveryDate} · ${formatCurrency(order.value * getMultiplier())}</p>
    </div>
    <div class="modal-grid">
      <section class="modal-section">
        <div class="info-card"><strong>Itens do pedido</strong>${order.items.map((item) => `<div>${item}</div>`).join("")}</div>
        <div class="info-card"><strong>Status e pagamento</strong><div>${statusBadge(order.status)}</div><div>${paymentLabel(order.payment)} · ${order.paymentStatus}</div><div>${urgencyText(order.deliveryTone)}</div></div>
        <div class="info-card"><strong>Observações</strong><div class="field"><textarea data-modal-notes>${order.notes || ""}</textarea></div></div>
      </section>
      <section class="modal-section">
        <div class="info-card"><strong>Timeline de status</strong><div class="timeline">${order.timeline.map((item) => `<div class="timeline-item"><div class="legend-dot" data-color="#D4688A"></div><div class="timeline-item__body">${item}</div></div>`).join("")}</div></div>
        <div class="info-card"><strong>Histórico de edições</strong><div class="timeline">${(order.edits.length ? order.edits : ["Nenhuma edição registrada."]).map((item) => `<div class="timeline-item"><div class="legend-dot" data-color="#C9A96E"></div><div class="timeline-item__body">${item}</div></div>`).join("")}</div></div>
      </section>
    </div>
    <div class="modal-footer"><button class="ghost-button" data-action="print-report">Imprimir comanda</button><button class="ghost-button" data-action="mark-paid" data-order="${order.id}">Marcar como pago</button></div>
  `;
  elements.modalOverlay.classList.remove("hidden");
  bindSectionEvents();
  applyDynamicStyles(elements.modalBody);
}

function openClientModal(clientName) {
  const client = baseData.clients.find((item) => item.name === clientName);
  if (!client) return;
  const clientOrders = baseData.orders.filter((order) => order.customer === client.name);
  elements.modalBody.innerHTML = `
    <div class="modal-section"><div class="customer-hero"><div class="profile-card__avatar profile-card__avatar--lg">${client.initials}</div><div><h2 class="modal-title" id="modalTitle">${client.name}</h2><div>${classificationBadge(client.classification)}</div></div></div></div>
    <div class="profile-grid">
      <section class="modal-section">
        <div class="info-card"><strong>Dados completos</strong><div>Telefone: ${client.phone}</div><div>E-mail: ${client.email}</div><div>Aniversário: ${client.birthday}</div><div>Cidade: ${client.city}</div></div>
        <div class="client-metrics client-metrics--four"><div class="stat-card"><div class="metric-card__title">Total gasto</div><div class="stat-card__value">${formatCurrency(client.total * getMultiplier())}</div></div><div class="stat-card"><div class="metric-card__title">Pedidos</div><div class="stat-card__value">${client.orders}</div></div><div class="stat-card"><div class="metric-card__title">Ticket médio</div><div class="stat-card__value">${formatCurrency((client.total / client.orders) * getMultiplier())}</div></div><div class="stat-card"><div class="metric-card__title">Última compra</div><div class="stat-card__value">${client.last}</div></div></div>
        <div class="info-card"><strong>Observações internas</strong><div class="field"><textarea>${client.notes || "Sem observações internas registradas."}</textarea></div></div>
      </section>
      <section class="modal-section">
        <div class="info-card"><strong>Linha do tempo de pedidos</strong><div class="timeline">${clientOrders.length ? clientOrders.map((order) => `<div class="timeline-item"><div class="legend-dot" data-color="#D4688A"></div><div class="timeline-item__body"><strong>${order.id}</strong><div>${order.items.join(", ")}</div><div class="text-muted">${order.deliveryDate} · ${formatCurrency(order.value * getMultiplier())} · ${order.status}</div></div></div>`).join("") : `<div class="text-muted">Nenhum pedido recente cadastrado.</div>`}</div></div>
      </section>
    </div>
    <div class="modal-footer"><button class="primary-button" data-action="message" data-name="${client.name}">Novo Pedido para este Cliente</button></div>
  `;
  elements.modalOverlay.classList.remove("hidden");
  bindSectionEvents();
  applyDynamicStyles(elements.modalBody);
}

function closeModal() {
  elements.modalOverlay.classList.add("hidden");
  elements.modalBody.innerHTML = "";
  appState.ui.openModal = null;
}

function advanceOrderStatus(orderId) {
  const flow = ["Novos", "Em Produção", "Prontos", "Entregues"];
  const order = baseData.orders.find((item) => item.id === orderId);
  if (!order) return;
  const currentIndex = flow.indexOf(order.status);
  order.status = flow[Math.min(flow.length - 1, currentIndex + 1)];
  order.timeline.push(`${new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })} Status alterado para ${order.status}`);
  renderApp();
  toast("success", "Status do pedido atualizado!");
}

function cancelOrder(orderId) {
  const order = baseData.orders.find((item) => item.id === orderId);
  if (!order) return;
  order.status = "Novos";
  order.paymentStatus = "Pendente";
  toast("error", `Pedido ${order.id} marcado para revisão/cancelamento.`);
  renderApp();
}

function toggleSetting(key) {
  appState.filters.configuracoes[key] = !appState.filters.configuracoes[key];
  renderApp();
}

function getFilteredTransactions() {
  const filters = appState.filters.faturamento;
  return baseData.transactions.filter((tx) => {
    const matchesSearch = `${tx[2]} ${tx[4]}`.toLowerCase().includes((filters.search || "").toLowerCase());
    const matchesCategory = filters.category === "Todos" || tx[3] === filters.category;
    const matchesPayment = filters.payment === "Todos" || tx[7] === filters.payment;
    const matchesStatus = filters.status === "Todos" || tx[8] === filters.status;
    const matchesGlobal = !appState.globalSearch || `${tx.join(" ")}`.toLowerCase().includes(appState.globalSearch);
    return matchesSearch && matchesCategory && matchesPayment && matchesStatus && matchesGlobal;
  });
}

function getFilteredOrders() {
  const filters = appState.filters.pedidos;
  return baseData.orders.filter((order) => {
    const matchesSearch = `${order.customer} ${order.id}`.toLowerCase().includes(filters.search.toLowerCase());
    const matchesPayment = filters.payment === "all" || order.payment === filters.payment;
    const matchesDelivery = filters.delivery === "all" || (filters.delivery === "Hoje" && order.deliveryTone === "urgent") || (filters.delivery === "Esta semana" && order.deliveryTone !== "calm") || (filters.delivery === "Próximos dias" && order.deliveryTone === "calm");
    const matchesUrgency = !filters.urgentOnly || order.deliveryTone === "urgent";
    const matchesGlobal = !appState.globalSearch || `${order.customer} ${order.id} ${order.items.join(" ")}`.toLowerCase().includes(appState.globalSearch);
    return matchesSearch && matchesPayment && matchesDelivery && matchesUrgency && matchesGlobal;
  });
}

function getFilteredClients() {
  const filters = appState.filters.clientes;
  const list = baseData.clients.filter((client) => {
    const target = `${client.name} ${client.phone} ${client.email}`.toLowerCase();
    const matchesSearch = target.includes(filters.search.toLowerCase());
    const matchesClassification = filters.classification === "Todos" || client.classification === filters.classification;
    const matchesGlobal = !appState.globalSearch || target.includes(appState.globalSearch);
    return matchesSearch && matchesClassification && matchesGlobal;
  });
  const sorters = {
    name: (a, b) => a.name.localeCompare(b.name),
    total: (a, b) => b.total - a.total,
    last: (a, b) => new Date(b.last.split("/").reverse().join("-")) - new Date(a.last.split("/").reverse().join("-")),
    orders: (a, b) => b.orders - a.orders
  };
  return list.sort(sorters[filters.sort]);
}

function getFilteredProducts() {
  const filters = appState.filters.produtos;
  const sorters = {
    "Mais vendido": (a, b) => b.units - a.units,
    "Maior receita": (a, b) => b.revenue - a.revenue,
    "Melhor avaliação": (a, b) => b.rating - a.rating,
    "Alfabético": (a, b) => a.name.localeCompare(b.name)
  };
  return [...baseData.productsTop]
    .filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(filters.search.toLowerCase());
      const matchesCategory = filters.category === "Todos" || product.category === filters.category;
      const matchesActive = !filters.activeOnly || product.status === "Ativo";
      const matchesGlobal = !appState.globalSearch || `${product.name} ${product.category}`.toLowerCase().includes(appState.globalSearch);
      return matchesSearch && matchesCategory && matchesActive && matchesGlobal;
    })
    .sort(sorters[filters.sort]);
}

function textField(label, id, placeholder, value = "") {
  return `<div class="field"><label for="${id}">${label}</label><input id="${id}" type="search" placeholder="${placeholder}" value="${value}"></div>`;
}

function selectField(label, id, options, selected, config = {}) {
  const labels = config.labels || {};
  return `<div class="field"><label for="${id}">${label}</label><select id="${id}">${options.map((option) => {
    const optionValue = typeof option === "string" ? option : option.value;
    const optionLabel = labels[optionValue] || optionValue;
    return `<option value="${optionValue}" ${optionValue === selected ? "selected" : ""}>${optionLabel}</option>`;
  }).join("")}</select></div>`;
}

function statusBadge(status) {
  const classMap = { Pendente: "warning", "Em Produção": "info", Pronto: "success", Entregue: "success", Cancelado: "danger", Pago: "success", Estornado: "danger", Novos: "warning", Prontos: "success", Entregues: "success" };
  return `<span class="badge ${classMap[status] || "pink"}">${status}</span>`;
}

function classificationBadge(type) {
  const icons = { VIP: "👑 VIP", Fiel: "⭐ Fiel", Novo: "🆕 Novo", Inativo: "😴 Inativo" };
  const tones = { VIP: "pink", Fiel: "info", Novo: "warning", Inativo: "danger" };
  return `<span class="badge ${tones[type]}">${icons[type]}</span>`;
}

function productStatusBadge(status) {
  const tones = { Ativo: "success", "Temporariamente Indisponível": "warning", "Fora de Linha": "danger" };
  const labels = { Ativo: "🟢 Ativo", "Temporariamente Indisponível": "🟡 Temporariamente Indisponível", "Fora de Linha": "🔴 Fora de Linha" };
  return `<span class="badge ${tones[status]}">${labels[status]}</span>`;
}

function paymentLabel(payment) {
  const iconMap = { Cartão: "💳 Cartão", PIX: "📱 PIX", Dinheiro: "💵 Dinheiro", Transferência: "🔄 Transferência" };
  return iconMap[payment] || payment;
}

function urgencyText(tone) {
  return { urgent: "Entrega urgente: hoje ou amanhã", week: "Entrega prevista para esta semana", calm: "Prazo confortável para produção" }[tone];
}

function getProductPrice(name) {
  const prices = {
    "Bolo de Chocolate Belga": 89.9,
    "Bolo Red Velvet": 94.9,
    "Bolo de Morango": 84.9,
    "Bolo Naked Cake": 119.9,
    "Cupcakes Sortidos (cx12)": 59.9,
    "Cupcakes Temáticos (cx6)": 39.9,
    "Torta de Morango": 89.9,
    "Torta de Limão": 79.9,
    "Brigadeiros Gourmet (cx20)": 29.9,
    "Pudim Premium": 49.9,
    "Trufas (cx12)": 44.9,
    "Bolo de Aniversário Personalizado": 149.9
  };
  return prices[name] || 0;
}

function toast(type, message) {
  const variant = document.createElement("div");
  variant.className = `toast ${type}`;
  variant.innerHTML = `<strong>${message}</strong><button class="toast__close" type="button">×</button><span class="toast__progress"></span>`;
  const close = () => variant.remove();
  variant.querySelector(".toast__close").addEventListener("click", close);
  elements.toastStack.appendChild(variant);
  window.setTimeout(close, 4000);
}

function queueInitialToasts() {
  window.setTimeout(() => toast("warning", "⚠️ Você tem 12 pedidos pendentes"), 300);
  window.setTimeout(() => toast("pink", "🎉 Meta de fevereiro está 83% concluída!"), 900);
}

function exportProductsCsv() {
  const rows = [["Produto", "Qtd Vendida", "Receita", "% Total", "Ticket Médio", "Avaliação"]];
  baseData.productsTop.forEach((product) => {
    rows.push([product.name, Math.round(product.units * getMultiplier()), (product.revenue * getMultiplier()).toFixed(2), ((product.revenue / 16650) * 100).toFixed(1), ((product.revenue / product.units) * getMultiplier()).toFixed(2), product.rating.toFixed(1)]);
  });
  downloadCsv("relatorio-produtos-sweet.csv", rows);
  toast("info", "Relatório gerado com sucesso");
}

function exportTransactionsCsv() {
  const rows = [["Data", "Pedido", "Cliente", "Categoria", "Produto", "Qtd", "Valor", "Forma", "Status"], ...getFilteredTransactions()];
  downloadCsv("transacoes-sweet.csv", rows);
  toast("success", "Transações exportadas com sucesso.");
}

function downloadCsv(filename, rows) {
  const csvContent = rows.map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function applyDynamicStyles(scope) {
  scope.querySelectorAll("[data-progress]").forEach((element) => {
    element.style.width = `${Number(element.dataset.progress).toFixed(2)}%`;
  });
  scope.querySelectorAll("[data-color]").forEach((element) => {
    element.style.background = element.dataset.color;
  });
}

function sparklineSvg(data) {
  const width = 180;
  const height = 48;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * width;
    const y = height - ((value - min) / (max - min || 1)) * (height - 8) - 4;
    return `${x},${y}`;
  }).join(" ");
  return `<svg class="svg-chart" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none"><polyline fill="none" stroke="#E8A4B8" stroke-width="3" points="${points}"></polyline></svg>`;
}

function barChartSvg(values, labels, average) {
  const width = 680;
  const height = 280;
  const max = Math.max(...values) * 1.15;
  const barWidth = 58;
  const gap = 40;
  const baseY = 230;
  const avgY = baseY - (average / max) * 170;
  return `<svg class="svg-chart" viewBox="0 0 ${width} ${height}"><defs><linearGradient id="barGradient" x1="0%" x2="0%" y1="0%" y2="100%"><stop offset="0%" stop-color="#E8A4B8"></stop><stop offset="100%" stop-color="#D4688A"></stop></linearGradient></defs><line x1="40" y1="${avgY}" x2="${width - 20}" y2="${avgY}" stroke="#C9A96E" stroke-width="2" stroke-dasharray="6 6"></line>${values.map((value, index) => {
    const x = 60 + index * (barWidth + gap);
    const barHeight = (value / max) * 170;
    const y = baseY - barHeight;
    return `<g><rect x="${x}" y="${y}" width="${barWidth}" height="${barHeight}" rx="18" fill="url(#barGradient)"><title>${labels[index]}: ${formatCurrency(value)}</title></rect><text x="${x + barWidth / 2}" y="${baseY + 26}" text-anchor="middle" fill="#8B7082" font-size="13">${labels[index]}</text></g>`;
  }).join("")}${[0, max * 0.33, max * 0.66, max].map((tick) => {
    const y = baseY - (tick / max) * 170;
    return `<g><line x1="36" y1="${y}" x2="${width - 16}" y2="${y}" stroke="rgba(139,112,130,0.12)"></line><text x="0" y="${y + 5}" fill="#8B7082" font-size="12">${formatCurrency(tick).replace(",00", "")}</text></g>`;
  }).join("")}</svg>`;
}

function lineChartSvg(seriesA, seriesB, labels) {
  const width = 640;
  const height = 250;
  const max = Math.max(...seriesA, ...seriesB) * 1.12;
  const toPoint = (value, index) => ({ x: 40 + index * 110, y: 200 - (value / max) * 150 });
  const pointsA = seriesA.map(toPoint);
  const pointsB = seriesB.map(toPoint);
  return `<svg class="svg-chart" viewBox="0 0 ${width} ${height}">${labels.map((label, index) => `<text x="${40 + index * 110}" y="230" fill="#8B7082" font-size="12">${label}</text>`).join("")}<polyline fill="none" stroke="#D4688A" stroke-width="4" points="${pointsA.map((point) => `${point.x},${point.y}`).join(" ")}"></polyline><polyline fill="none" stroke="#C9A96E" stroke-width="3" stroke-dasharray="8 8" points="${pointsB.map((point) => `${point.x},${point.y}`).join(" ")}"></polyline>${pointsA.map((point, index) => `<circle cx="${point.x}" cy="${point.y}" r="5" fill="#fff" stroke="#D4688A" stroke-width="3"><title>${labels[index]}: ${formatCurrency(seriesA[index])}</title></circle>`).join("")}${pointsB.map((point, index) => `<circle cx="${point.x}" cy="${point.y}" r="4" fill="#fff" stroke="#C9A96E" stroke-width="2"><title>${labels[index]}: ${formatCurrency(seriesB[index])}</title></circle>`).join("")}</svg>`;
}

function donutChartSvg(data, total) {
  const radius = 76;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  const arcs = data.map((segment) => {
    const dash = (segment.percent / 100) * circumference;
    const arc = `<circle cx="110" cy="110" r="${radius}" fill="none" stroke="${segment.color}" stroke-width="24" stroke-linecap="round" stroke-dasharray="${dash} ${circumference - dash}" stroke-dashoffset="${-offset}" transform="rotate(-90 110 110)"></circle>`;
    offset += dash;
    return arc;
  }).join("");
  return `<svg class="svg-chart" viewBox="0 0 220 220">${arcs}<circle cx="110" cy="110" r="48" fill="#fffdfc"></circle><text x="110" y="102" text-anchor="middle" fill="#8B7082" font-size="13">Total</text><text x="110" y="124" text-anchor="middle" fill="#2D1B2E" font-size="18" font-weight="700">${formatCurrency(total).replace(",00", "")}</text></svg>`;
}

function weekHeatmapSvg(values) {
  const labels = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
  return `<svg class="svg-chart" viewBox="0 0 280 92">${values.map((value, index) => {
    const opacity = 0.18 + value / 110;
    return `<g><rect x="${index * 38}" y="14" width="28" height="28" rx="10" fill="rgba(212,104,138,${opacity})"></rect><text x="${index * 38 + 14}" y="34" text-anchor="middle" fill="#2D1B2E" font-size="11">${value}</text><text x="${index * 38 + 14}" y="62" text-anchor="middle" fill="#8B7082" font-size="10">${labels[index]}</text></g>`;
  }).join("")}</svg>`;
}

function horizontalBarsSvg(products) {
  const max = Math.max(...products.map((item) => item.units), 1);
  return `<div class="ranking-list">${products.map((product) => `<div><div class="section-toolbar"><strong>${product.emoji} ${product.name}</strong><span>${Math.round(product.units * getMultiplier())} un</span></div><div class="text-muted">${((product.units / max) * 100).toFixed(0)}% do líder</div><div class="progress"><span data-progress="${(product.units / max) * 100}"></span></div></div>`).join("")}</div>`;
}

function areaChartSvg(values, labels) {
  const width = 640;
  const height = 260;
  const max = Math.max(...values) * 1.15;
  const points = values.map((value, index) => `${40 + index * 110},${200 - (value / max) * 150}`).join(" ");
  const areaPoints = `40,200 ${points} ${40 + (labels.length - 1) * 110},200`;
  return `<svg class="svg-chart" viewBox="0 0 ${width} ${height}"><defs><linearGradient id="areaFill" x1="0%" x2="0%" y1="0%" y2="100%"><stop offset="0%" stop-color="rgba(212,104,138,0.35)"></stop><stop offset="100%" stop-color="rgba(212,104,138,0.02)"></stop></linearGradient></defs><polygon points="${areaPoints}" fill="url(#areaFill)"></polygon><polyline points="${points}" fill="none" stroke="#D4688A" stroke-width="4"></polyline>${labels.map((label, index) => `<text x="${40 + index * 110}" y="232" fill="#8B7082" font-size="12">${label}</text>`).join("")}${values.map((value, index) => {
    const x = 40 + index * 110;
    const y = 200 - (value / max) * 150;
    return `<circle cx="${x}" cy="${y}" r="5" fill="#fff" stroke="#D4688A" stroke-width="3"><title>${labels[index]}: ${formatCurrency(value)}</title></circle>`;
  }).join("")}</svg>`;
}

function groupedBarsSvg(current, previous, labels) {
  const width = 640;
  const height = 260;
  const max = Math.max(...current, ...previous) * 1.15;
  return `<svg class="svg-chart" viewBox="0 0 ${width} ${height}">${labels.map((label, index) => {
    const x = 40 + index * 96;
    const h1 = (current[index] / max) * 150;
    const h2 = (previous[index] / max) * 150;
    return `<g><rect x="${x}" y="${190 - h1}" width="28" height="${h1}" rx="12" fill="#D4688A"></rect><rect x="${x + 34}" y="${190 - h2}" width="28" height="${h2}" rx="12" fill="#E8A4B8"></rect><text x="${x + 30}" y="224" text-anchor="middle" fill="#8B7082" font-size="12">${label}</text></g>`;
  }).join("")}</svg>`;
}

function simpleBarsSvg(entries) {
  const max = Math.max(...entries.map((entry) => entry[1]), 1);
  return `<svg class="svg-chart" viewBox="0 0 520 240">${entries.map(([label, value], index) => {
    const height = (value / max) * 150;
    const x = 40 + index * 66;
    return `<g><rect x="${x}" y="${180 - height}" width="38" height="${height}" rx="14" fill="#D4688A"></rect><text x="${x + 19}" y="205" text-anchor="middle" fill="#8B7082" font-size="12">${label}</text><text x="${x + 19}" y="${170 - height}" text-anchor="middle" fill="#2D1B2E" font-size="11">${value}%</text></g>`;
  }).join("")}</svg>`;
}

function simpleHorizontalSvg(entries) {
  const max = Math.max(...entries.map((item) => item.value), 1);
  return `<div class="ranking-list">${entries.map((item) => `<div><div class="section-toolbar"><strong>${item.icon ? `${item.icon} ` : ""}${item.label}</strong><span>${item.value}%</span></div><div class="progress"><span data-progress="${(item.value / max) * 100}"></span></div></div>`).join("")}</div>`;
}
