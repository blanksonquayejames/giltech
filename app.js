(function () {
  "use strict";
  var KEYS = { jobs: "giltech.jobs", inventory: "giltech.inventory", clients: "giltech.clients", income: "giltech.income", expenses: "giltech.expenses", overrides: "giltech.balanceOverrides", role: "giltech.syncRole", chat: "giltech.chat" };
  var seed = window.GiltechSeed;
  var page = document.body.dataset.page || "dashboard";
  var icons = {
    grid: '<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="7" height="7" rx="1"/><rect x="13.5" y="3.5" width="7" height="7" rx="1"/><rect x="3.5" y="13.5" width="7" height="7" rx="1"/><rect x="13.5" y="13.5" width="7" height="7" rx="1"/></svg>',
    jobs: '<svg viewBox="0 0 24 24"><path d="M8 5h-3a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3"/><rect x="8" y="3" width="8" height="4" rx="1"/><path d="M8 12h8M8 16h5"/></svg>',
    stock: '<svg viewBox="0 0 24 24"><path d="m3 7 9-4 9 4-9 4-9-4Z"/><path d="M3 7v10l9 4 9-4V7M12 11v10"/></svg>',
    clients: '<svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    finance: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h3"/></svg>',
    balance: '<svg viewBox="0 0 24 24"><path d="M12 3v18M5 6h14M5 6l-3 7h6L5 6ZM19 6l-3 7h6l-3-7ZM5 20h14"/></svg>',
    analytics: '<svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="m8 14 4-4 4 3 5-7"/></svg>',
    sync: '<svg viewBox="0 0 24 24"><path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.6 9a7 7 0 0 1 11.6-2L20 12M4 12l2.8 5a7 7 0 0 0 11.6-2"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
    sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>',
    moon: '<svg viewBox="0 0 24 24"><path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/></svg>',
    menu: '<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="m18 6-12 12M6 6l12 12"/></svg>',
    message: '<svg viewBox="0 0 24 24"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"/></svg>'
  };
  function get(key, fallback) {
    try { var value = localStorage.getItem(key); return value === null ? fallback : JSON.parse(value); } catch (e) { return fallback; }
  }
  function save(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
  function state(name) { var value = get(KEYS[name], null); if (!value) { value = JSON.parse(JSON.stringify(seed[name] || [])); save(KEYS[name], value); } return value; }
  function money(value) { return "GHS " + Number(value || 0).toLocaleString("en-GH", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function escapeHtml(value) { return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function dateLabel(value) { if (!value) return "—"; var date = new Date(value + "T12:00:00"); return isNaN(date.getTime()) ? escapeHtml(value) : date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }); }
  function badge(text, kind) { return '<span class="badge ' + (kind || "") + '">' + escapeHtml(text) + "</span>"; }
  var root = document.getElementById("app-root");
  var content = root.innerHTML;
  var links = [
    ["Operations", [["dashboard", "Overview", "grid"], ["jobs", "Jobs", "jobs"], ["inventory", "Inventory", "stock"], ["clients", "Clients", "clients"]]],
    ["Finance", [["finance", "Finance", "finance"], ["balance-sheet", "Balance Sheet", "balance"], ["analytics", "Analytics", "analytics"]]],
    ["System", [["sync", "Sync & Storage", "sync"]]]
  ];
  function renderShell() {
    var nav = links.map(function (group) {
      return '<div class="nav-group"><div class="nav-label">' + group[0] + '</div>' + group[1].map(function (item) {
        return '<a class="nav-link ' + (page === item[0] ? "active" : "") + '" href="' + item[0] + '.html" aria-label="' + item[1] + '">' + icons[item[2]] + '<span class="nav-text">' + item[1] + "</span>" + (item[0] === "jobs" ? '<span class="nav-badge">4</span>' : "") + "</a>";
      }).join("") + "</div>";
    }).join("");
    root.innerHTML = '<div class="app-shell"><aside class="sidebar"><a class="brand" href="dashboard.html"><span class="brand-mark">G</span><span class="brand-copy"><span class="brand-name">GILTECH Gfx Ent</span><span class="brand-subtitle">Print & Finance · v16.2</span></span></a><nav>' + nav + '</nav><div class="sidebar-bottom"><strong>Workshop</strong><br>Local workspace · v16.2</div></aside><div class="main-area"><header class="topbar"><button class="icon-button" data-action="sidebar" aria-label="Toggle sidebar">' + icons.menu + '</button><span class="user-pill">Admin · STF-04 · Gilbert</span><div class="topbar-spacer"></div><button class="button button-quiet quick-jump" data-action="quick-jump">' + icons.search + '<span>Quick Jump <span class="muted">(Ctrl+K)</span></span></button><span class="status-pill"><span class="status-dot"></span>LAN Offline</span><span class="countdown-pill">Backup <span id="backup-countdown">15:00</span></span><button class="theme-button" data-action="theme" aria-label="Toggle light or dark theme">' + (document.documentElement.classList.contains("dark") ? icons.sun : icons.moon) + '</button><button class="button button-primary" data-action="new-order">' + icons.plus + '<span>New Order</span></button></header><main class="page-content">' + content + '</main><footer class="page-footer"><span>GILTECH Gfx Ent · Local-first ERP · v16.2</span><span id="footer-status">All changes saved locally</span></footer></div><button class="button floating-chat" data-action="chat">' + icons.message + '<span>Workshop Chat (1)</span></button><div class="toast-region" id="toast-region" aria-live="polite"></div><div id="overlay-root"></div></div>';
  }
  renderShell();
  function toast(title, text, error) {
    var region = document.getElementById("toast-region");
    var node = document.createElement("div");
    node.className = "toast" + (error ? " error" : "");
    node.innerHTML = '<div class="toast-title">' + escapeHtml(title) + '</div><div class="toast-text">' + escapeHtml(text || "") + "</div>";
    region.appendChild(node);
    window.setTimeout(function () { node.remove(); }, 3300);
  }
  function statusSaved() {
    var node = document.getElementById("footer-status");
    if (node) node.textContent = "Saved locally · " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
  function renderJobsRows(rows) {
    return rows.map(function (job) {
      var tone = job.status === "Ready for Pickup" ? "badge-green" : job.status === "Awaiting Artwork" ? "badge-amber" : "badge-blue";
      return "<tr><td><strong>" + escapeHtml(job.id) + '</strong><div class="muted">' + dateLabel(job.date) + '</div></td><td><strong>' + escapeHtml(job.client) + '</strong><div class="muted">' + escapeHtml(job.service) + '</div></td><td class="table-numeric">' + Number(job.qty).toLocaleString() + '</td><td class="table-numeric money">' + money(job.total) + '</td><td>' + badge(job.status, tone) + '</td><td>' + dateLabel(job.due) + '</td><td><button class="button button-small" data-action="finish-job" data-id="' + escapeHtml(job.id) + '">' + (job.status === "Completed" ? "Done" : "Finish") + "</button></td></tr>";
    }).join("");
  }
  function renderDashboard() {
    var activeBody = document.getElementById("dashboard-jobs-body");
    if (activeBody) activeBody.innerHTML = renderJobsRows(state("jobs").filter(function (job) { return job.status !== "Completed"; }).slice(0, 4));
    var clientsBody = document.getElementById("dashboard-clients-body");
    if (clientsBody) clientsBody.innerHTML = state("clients").filter(function (client) { return client.balance > 0; }).sort(function (a, b) { return b.balance - a.balance; }).slice(0, 4).map(function (client) { return "<tr><td><strong>" + escapeHtml(client.name) + '</strong><div class="muted">' + escapeHtml(client.tier) + '</div></td><td class="table-numeric money">' + money(client.balance) + "</td></tr>"; }).join("");
  }
  function renderJobs() {
    var body = document.getElementById("jobs-table-body");
    if (!body) return;
    var selected = document.querySelector(".tab-button.active");
    var tab = selected ? selected.dataset.status : "active";
    var search = (document.getElementById("jobs-search").value || "").trim().toLowerCase();
    var month = document.getElementById("jobs-month").value;
    var rows = state("jobs").filter(function (job) {
      var statusOk = tab === "completed" ? job.status === "Completed" : tab === "active" ? job.status !== "Completed" : tab === "quotes" ? job.status === "Proforma" : job.status === "Picked Up";
      var textOk = !search || [job.id, job.client, job.service, job.status].join(" ").toLowerCase().indexOf(search) >= 0;
      var monthOk = !month || job.date.slice(0, 7) === month;
      return statusOk && textOk && monthOk;
    });
    body.innerHTML = rows.length ? renderJobsRows(rows) : '<tr><td colspan="7"><div class="empty-state">No jobs match these filters.</div></td></tr>';
  }
  function renderInventory() {
    var items = state("inventory");
    var value = items.reduce(function (sum, item) { return sum + item.quantity * item.unitCost; }, 0);
    var alerts = items.filter(function (item) { return item.quantity <= item.reorderAt; }).length;
    var valuation = document.getElementById("inventory-valuation");
    if (!valuation) return;
    valuation.textContent = money(value);
    document.getElementById("inventory-sku-count").textContent = items.length.toLocaleString();
    document.getElementById("inventory-alert-count").textContent = alerts.toLocaleString();
    document.getElementById("inventory-table-body").innerHTML = items.map(function (item) {
      return '<tr><td><strong>' + escapeHtml(item.name) + '</strong><div class="muted">' + escapeHtml(item.id) + '</div></td><td>' + escapeHtml(item.category) + '</td><td class="table-numeric">' + Number(item.quantity).toLocaleString() + '</td><td class="table-numeric money">' + money(item.unitCost) + '</td><td>' + (item.quantity <= item.reorderAt ? badge("Reorder", "badge-rose") : badge("In stock", "badge-green")) + '</td><td><div class="toolbar"><button class="button button-small" data-action="stock-adjust" data-id="' + escapeHtml(item.id) + '" data-delta="1">+1</button><button class="button button-small" data-action="stock-adjust" data-id="' + escapeHtml(item.id) + '" data-delta="-1">−1</button></div></td></tr>';
    }).join("");
  }
  function renderIncome() {
    var rows = state("income");
    var body = document.getElementById("income-table-body");
    if (!body) return;
    body.innerHTML = rows.map(function (row) { return "<tr><td><strong>" + escapeHtml(row.id) + '</strong><div class="muted">' + dateLabel(row.date) + '</div></td><td>' + escapeHtml(row.description) + '</td><td>' + escapeHtml(row.category) + '</td><td>' + escapeHtml(row.method) + '</td><td class="table-numeric money">' + money(row.amount) + "</td></tr>"; }).join("");
    var total = rows.reduce(function (sum, item) { return sum + Number(item.amount); }, 0);
    document.getElementById("income-total").textContent = money(total);
  }
  function renderBalanceSheet() {
    if (!document.querySelector("[data-override]")) return;
    var stored = get(KEYS.overrides, {});
    document.querySelectorAll("[data-override]").forEach(function (input) { if (stored[input.dataset.override] !== undefined) input.value = stored[input.dataset.override]; });
    calculateBalanceSheet();
  }
  function calculateBalanceSheet() {
    var values = {};
    document.querySelectorAll("[data-override]").forEach(function (input) { values[input.dataset.override] = Number(input.value) || 0; });
    var inventory = values.inventory || 0, machinery = values.machinery || 0, depreciation = values.depreciation || 0;
    var cash = 7100, receivables = 1580;
    var netMachinery = machinery - depreciation;
    var assets = cash + receivables + inventory + netMachinery;
    var liabilities = (values.payables || 0) + (values.loans || 0);
    var drawings = values.drawings || 0, overhead = values.overhead || 0;
    var equity = assets - liabilities - drawings - overhead;
    var nodes = { "sheet-inventory": inventory, "sheet-machinery-net": netMachinery, "sheet-assets": assets, "sheet-liabilities": liabilities, "sheet-equity": equity, "sheet-overhead": overhead, "sheet-drawings": drawings };
    Object.keys(nodes).forEach(function (id) { var element = document.getElementById(id); if (element) element.textContent = money(nodes[id]); });
    var ratio = document.getElementById("sheet-balance-status");
    if (ratio) ratio.textContent = money(assets) + " = " + money(liabilities + equity + drawings + overhead);
    save(KEYS.overrides, values);
    statusSaved();
  }
  function renderAnalytics() {
    var body = document.getElementById("analytics-table-body");
    if (!body) return;
    var rows = seed.analytics;
    var max = Math.max.apply(null, rows.map(function (row) { return row.revenue; }));
    body.innerHTML = rows.map(function (row) {
      var profit = row.revenue - row.cost, margin = row.revenue ? profit / row.revenue * 100 : 0;
      return '<tr><td><strong>' + escapeHtml(row.service) + '</strong><div class="progress-track"><span class="progress-fill" style="width:' + (row.revenue / max * 100).toFixed(1) + '%"></span></div></td><td class="table-numeric">' + Math.round(row.revenue / rows.reduce(function (s, r) { return s + r.revenue; }, 0) * 100) + '%</td><td class="table-numeric">' + row.orders + '</td><td class="table-numeric money">' + money(row.revenue) + '</td><td class="table-numeric money">' + money(row.cost) + '</td><td class="table-numeric money">' + money(profit) + '</td><td class="table-numeric">' + badge(margin.toFixed(1) + "%", margin > 65 ? "badge-green" : margin > 45 ? "badge-blue" : "badge-amber") + "</td></tr>";
    }).join("");
  }
  function openModal(title, formHtml, onSubmit) {
    var overlay = document.getElementById("overlay-root");
    overlay.innerHTML = '<div class="modal-backdrop" data-action="backdrop-close"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><h2 id="modal-title">' + escapeHtml(title) + '</h2><button class="icon-button" data-action="close-overlay" aria-label="Close">' + icons.close + '</button></div><div class="modal-body">' + formHtml + '</div></section></div>';
    var form = overlay.querySelector("form");
    form.addEventListener("submit", function (event) { event.preventDefault(); var result = onSubmit(new FormData(form)); if (result !== false) overlay.innerHTML = ""; });
    var first = overlay.querySelector("input,select,textarea"); if (first) first.focus();
  }
  function newOrderModal() {
    openModal("Create new order", '<form><div class="form-grid"><div class="field"><label>Client name</label><input class="input" name="client" required placeholder="Client or business"></div><div class="field"><label>Service</label><select class="select" name="service"><option>Commercial Printing</option><option>Embroidery</option><option>Large Format & Signage</option><option>Finishing & Binding</option><option>Design Services</option></select></div><div class="field"><label>Quantity</label><input class="input numeric" name="qty" type="number" min="1" value="1" required></div><div class="field"><label>Order total (GHS)</label><input class="input numeric" name="total" type="number" min="0" step=".01" required></div><div class="field"><label>Amount paid (GHS)</label><input class="input numeric" name="paid" type="number" min="0" step=".01" value="0"></div><div class="field"><label>Due date</label><input class="input" name="due" type="date"></div><div class="field field-wide"><label>Order notes / item</label><input class="input" name="notes" placeholder="Product, size or finishing"></div></div><div class="form-actions"><button type="button" class="button" data-action="close-overlay">Cancel</button><button class="button button-primary" type="submit">Save order</button></div></form>', function (form) {
      var total = Number(form.get("total")), paid = Number(form.get("paid") || 0);
      if (paid > total) { toast("Check payment", "Amount paid cannot exceed the order total.", true); return false; }
      var jobs = state("jobs");
      jobs.unshift({ id: "JOB-" + Date.now(), client: String(form.get("client")).trim().toUpperCase(), service: String(form.get("notes") || form.get("service")).trim(), qty: Number(form.get("qty")), total: total, paid: paid, status: "Awaiting Artwork", date: new Date().toISOString().slice(0, 10), due: form.get("due") || "" });
      save(KEYS.jobs, jobs); refreshPage(); statusSaved(); toast("Order created", "The new order is now at the top of the Jobs queue."); return true;
    });
  }
  function actionModal(type) {
    var isSale = type === "sale";
    openModal(isSale ? "Record counter sale" : "Record shop expense", '<form><div class="form-grid"><div class="field field-wide"><label>Description</label><input class="input" name="description" required placeholder="' + (isSale ? "Walk-in print job" : "Materials or operating expense") + '"></div><div class="field"><label>Category</label><input class="input" name="category" value="' + (isSale ? "Printing" : "Operating") + '"></div><div class="field"><label>Amount (GHS)</label><input class="input numeric" name="amount" type="number" min=".01" step=".01" required></div><div class="field"><label>Payment method</label><select class="select" name="method"><option>Cash</option><option>Mobile Money</option><option>Bank Transfer</option></select></div></div><div class="form-actions"><button type="button" class="button" data-action="close-overlay">Cancel</button><button class="button button-primary" type="submit">Save record</button></div></form>', function (form) {
      var record = { description: String(form.get("description")).trim(), category: String(form.get("category")).trim(), amount: Number(form.get("amount")), method: String(form.get("method")), date: new Date().toISOString().slice(0, 10) };
      if (isSale) { var rows = state("income"); record.id = "INC-" + (203 + rows.length - 2); rows.push(record); save(KEYS.income, rows); }
      else { var expenses = get(KEYS.expenses, []); record.id = "EXP-" + (201 + expenses.length); expenses.unshift(record); save(KEYS.expenses, expenses); }
      renderIncome(); statusSaved(); toast(isSale ? "Counter sale recorded" : "Expense recorded", money(record.amount) + " saved to this device."); return true;
    });
  }
  function openChat() {
    var messages = get(KEYS.chat, [{ author: "Gilbert · Admin", text: "Production queue updated. Please check the ready-for-pickup orders." }]);
    save(KEYS.chat, messages);
    document.getElementById("overlay-root").innerHTML = '<div class="drawer-backdrop" data-action="close-overlay"></div><aside class="drawer" role="dialog" aria-modal="true"><div class="drawer-head"><h2>Workshop Chat <span class="badge badge-green">1 online</span></h2><button class="icon-button" data-action="close-overlay" aria-label="Close">' + icons.close + '</button></div><div class="drawer-content">' + messages.map(function (message) { return '<div class="chat-message"><strong>' + escapeHtml(message.author) + "</strong>" + escapeHtml(message.text) + "</div>"; }).join("") + '<div class="muted">Messages are stored on this device.</div></div><form class="chat-form" style="display:flex;gap:8px;padding:12px;border-top:1px solid var(--border)"><input class="input" name="message" required placeholder="Write a message" style="flex:1"><button class="button button-primary" type="submit">Send</button></form></aside>';
    document.querySelector(".chat-form").addEventListener("submit", function (e) { e.preventDefault(); var input = e.currentTarget.elements.message; messages.push({ author: "Gilbert · Admin", text: input.value }); save(KEYS.chat, messages); var box = document.querySelector(".drawer-content"); var msg = document.createElement("div"); msg.className = "chat-message"; msg.innerHTML = "<strong>Gilbert · Admin</strong>" + escapeHtml(input.value); box.insertBefore(msg, box.querySelector(".muted")); input.value = ""; toast("Message sent", "Saved to the local workshop chat."); });
  }
  function refreshPage() {
    renderDashboard(); renderJobs(); renderInventory(); renderIncome(); renderBalanceSheet(); renderAnalytics();
  }
  var stockForm = document.getElementById("stock-form");
  if (stockForm) stockForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var form = new FormData(stockForm), name = String(form.get("name")).trim();
    var items = state("inventory");
    if (!name) { toast("Item name required", "Enter a name before adding stock.", true); return; }
    items.unshift({ id: "STK-" + Date.now(), name: name, category: String(form.get("category")), quantity: Number(form.get("quantity")), unitCost: Number(form.get("unitCost")), reorderAt: Number(form.get("reorderAt")) });
    save(KEYS.inventory, items); stockForm.reset(); renderInventory(); statusSaved(); toast("Stock item added", name + " is now in the stock ledger.");
  });
  function exportLocalData(label) {
    var payload = {};
    ["jobs", "inventory", "clients", "income"].forEach(state);
    Object.keys(KEYS).forEach(function (name) { payload[name] = get(KEYS[name], name === "overrides" ? {} : []); });
    payload.exportedAt = new Date().toISOString();
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob), anchor = document.createElement("a");
    anchor.href = url; anchor.download = "giltech-" + label + "-" + new Date().toISOString().slice(0, 10) + ".json";
    document.body.appendChild(anchor); anchor.click(); anchor.remove(); URL.revokeObjectURL(url);
    toast(label === "archive" ? "Archive exported" : "Backup exported", "A JSON copy of local ERP data was downloaded.");
  }
  document.addEventListener("click", function (event) {
    var target = event.target.closest("[data-action]");
    if (!target) return;
    var action = target.dataset.action;
    if (action === "sidebar") { document.documentElement.classList.toggle("collapsed"); localStorage.setItem("giltech.sidebar", document.documentElement.classList.contains("collapsed") ? "collapsed" : "expanded"); }
    if (action === "theme") { document.documentElement.classList.toggle("dark"); localStorage.setItem("giltech.theme", document.documentElement.classList.contains("dark") ? "dark" : "light"); target.innerHTML = document.documentElement.classList.contains("dark") ? icons.sun : icons.moon; }
    if (action === "new-order") newOrderModal();
    if (action === "quick-jump") jumpToJobs();
    if (action === "chat") openChat();
    if (action === "close-overlay" || (action === "backdrop-close" && event.target === target)) document.getElementById("overlay-root").innerHTML = "";
    if (action === "stock-adjust") {
      var items = state("inventory"), item = items.find(function (row) { return row.id === target.dataset.id; }), delta = Number(target.dataset.delta);
      if (item && item.quantity + delta >= 0) { item.quantity += delta; save(KEYS.inventory, items); renderInventory(); statusSaved(); toast("Stock adjusted", item.name + " · " + (delta > 0 ? "+1" : "−1") + " unit."); }
      else toast("Adjustment unavailable", "Stock quantity cannot be less than zero.", true);
    }
    if (action === "finish-job") {
      var jobs = state("jobs"), job = jobs.find(function (row) { return row.id === target.dataset.id; });
      if (job && job.status !== "Completed") { job.status = "Completed"; save(KEYS.jobs, jobs); refreshPage(); statusSaved(); toast("Job completed", job.id + " has been marked complete."); }
    }
    if (action === "counter-sale") actionModal("sale");
    if (action === "shop-expense") actionModal("expense");
    if (action === "archive-split") exportLocalData("archive");
    if (action === "backup-now") { exportLocalData("backup"); localStorage.setItem("giltech.backupAt", String(Date.now() + 15 * 60 * 1000)); updateBackup(); }
  });
  document.addEventListener("input", function (event) {
    if (event.target.id === "jobs-search") renderJobs();
    if (event.target.matches("[data-override]")) calculateBalanceSheet();
  });
  document.addEventListener("change", function (event) {
    if (event.target.id === "jobs-month") renderJobs();
    if (event.target.matches("[data-override]")) calculateBalanceSheet();
    if (event.target.id === "sync-role") { save(KEYS.role, event.target.value); toast("Sync role updated", "Role preference saved on this device."); }
  });
  document.addEventListener("click", function (event) {
    var tab = event.target.closest(".tab-button");
    if (tab) { document.querySelectorAll(".tab-button").forEach(function (button) { button.classList.toggle("active", button === tab); }); renderJobs(); }
  });
  function jumpToJobs() {
    if (page !== "jobs") { sessionStorage.setItem("giltech.focusJobsSearch", "1"); window.location.href = "jobs.html"; return; }
    var search = document.getElementById("jobs-search"); if (search) { search.focus(); search.select(); }
  }
  document.addEventListener("keydown", function (event) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); jumpToJobs(); }
    if (event.key === "Escape") document.getElementById("overlay-root").innerHTML = "";
  });
  document.documentElement.classList.toggle("dark", localStorage.getItem("giltech.theme") === "dark");
  document.documentElement.classList.toggle("collapsed", localStorage.getItem("giltech.sidebar") === "collapsed");
  var themeButton = document.querySelector(".topbar [data-action=\"theme\"]");
  if (themeButton) themeButton.innerHTML = document.documentElement.classList.contains("dark") ? icons.sun : icons.moon;
  function updateBackup() {
    var key = "giltech.backupAt", next = Number(localStorage.getItem(key) || 0);
    if (!next || next <= Date.now()) { next = Date.now() + 15 * 60 * 1000; localStorage.setItem(key, String(next)); }
    var remaining = Math.max(0, Math.ceil((next - Date.now()) / 1000));
    var element = document.getElementById("backup-countdown");
    if (element) element.textContent = String(Math.floor(remaining / 60)).padStart(2, "0") + ":" + String(remaining % 60).padStart(2, "0");
  }
  refreshPage(); updateBackup(); window.setInterval(updateBackup, 1000);
  if (document.getElementById("lock-period")) {
    var period = document.getElementById("lock-period");
    period.addEventListener("change", function () { if (period.value) toast("Period updated", "Balance sheet period set to " + dateLabel(period.value) + "."); });
  }
  var role = get(KEYS.role, "Standalone");
  var roleSelect = document.getElementById("sync-role"); if (roleSelect) roleSelect.value = role;
  if (document.getElementById("archive-year")) document.getElementById("archive-year").textContent = "2025";
  if (page === "jobs") renderJobs();
  if (sessionStorage.getItem("giltech.focusJobsSearch") === "1" && page === "jobs") { sessionStorage.removeItem("giltech.focusJobsSearch"); window.setTimeout(function () { var input = document.getElementById("jobs-search"); if (input) input.focus(); }, 80); }
})();
