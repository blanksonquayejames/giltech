(function () {
  "use strict";
  var KEYS = { jobs: "giltech.jobs", inventory: "giltech.inventory", maintenance: "giltech.maintenance", clients: "giltech.clients", income: "giltech.income", expenses: "giltech.expenses", cashTaken: "giltech.cashTaken", staff: "giltech.staff", payroll: "giltech.payroll", accounting: "giltech.accounting", sharedResources: "giltech.sharedResources", backupSettings: "giltech.backupSettings", backupHistory: "giltech.backupHistory", overrides: "giltech.balanceOverrides", role: "giltech.syncRole", chat: "giltech.chat" };
  var seed = window.GiltechSeed;
  var page = document.body.dataset.page || "dashboard";
  var deadlineFilter = "all";
  var icons = {
    grid: '<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="7" height="7" rx="1"/><rect x="13.5" y="3.5" width="7" height="7" rx="1"/><rect x="3.5" y="13.5" width="7" height="7" rx="1"/><rect x="13.5" y="13.5" width="7" height="7" rx="1"/></svg>',
    jobs: '<svg viewBox="0 0 24 24"><path d="M8 5h-3a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3"/><rect x="8" y="3" width="8" height="4" rx="1"/><path d="M8 12h8M8 16h5"/></svg>',
    stock: '<svg viewBox="0 0 24 24"><path d="m3 7 9-4 9 4-9 4-9-4Z"/><path d="M3 7v10l9 4 9-4V7M12 11v10"/></svg>',
    clients: '<svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    staff: '<svg viewBox="0 0 24 24"><circle cx="9" cy="7" r="4"/><path d="M3 21v-2a6 6 0 0 1 12 0v2M19 8v6m-3-3h6"/></svg>',
    finance: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h3"/></svg>',
    balance: '<svg viewBox="0 0 24 24"><path d="M12 3v18M5 6h14M5 6l-3 7h6L5 6ZM19 6l-3 7h6l-3-7ZM5 20h14"/></svg>',
    statements: '<svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h7"/></svg>',
    analytics: '<svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="m8 14 4-4 4 3 5-7"/></svg>',
    sync: '<svg viewBox="0 0 24 24"><path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.6 9a7 7 0 0 1 11.6-2L20 12M4 12l2.8 5a7 7 0 0 0 11.6-2"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
    sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>',
    moon: '<svg viewBox="0 0 24 24"><path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/></svg>',
    menu: '<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="m18 6-12 12M6 6l12 12"/></svg>',
    system: '<svg viewBox="0 0 24 24"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.6.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.6-.9l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.9l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.6-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.6.9l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1-.1 1.9Z"/></svg>',
    backup: '<svg viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5"/><path d="M5 17v3h14v-3"/></svg>',
    sale: '<svg viewBox="0 0 24 24"><path d="M4 5h16v14H4z"/><path d="M8 9h8M8 13h3m5 0h.01"/></svg>',
    chevron: '<svg viewBox="0 0 24 24"><path d="m7 10 5 5 5-5"/></svg>',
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
    ["Operations", [["dashboard", "Overview", "grid"], ["jobs", "Jobs", "jobs"], ["inventory", "Inventory", "stock"], ["clients", "Clients", "clients"], ["staff", "Staff & Payroll", "staff"]]],
    ["Finance", [["finance", "Finance", "finance"], ["statements", "Financial Statements", "statements"], ["balance-sheet", "Balance Sheet", "balance"], ["analytics", "Analytics", "analytics"]]],
    ["System", [["sync", "Sync & Storage", "sync"]]]
  ];
  function renderShell() {
    var nav = links.map(function (group) {
      return '<div class="nav-group"><div class="nav-label">' + group[0] + '</div>' + group[1].map(function (item) {
        return '<a class="nav-link ' + (page === item[0] ? "active" : "") + '" href="' + item[0] + '.html" aria-label="' + item[1] + '">' + icons[item[2]] + '<span class="nav-text">' + item[1] + "</span>" + (item[0] === "jobs" ? '<span class="nav-badge">4</span>' : "") + "</a>";
      }).join("") + "</div>";
    }).join("");
    root.innerHTML = '<div class="app-shell"><aside class="sidebar"><a class="brand" href="dashboard.html"><span class="brand-mark">G</span><span class="brand-copy"><span class="brand-name">GILTECH Gfx Ent</span><span class="brand-subtitle">Print & Finance · v16.2</span></span></a><nav id="primary-navigation" aria-label="Primary navigation">' + nav + '</nav><div class="sidebar-bottom"><strong>Workshop</strong><br>Local workspace · v16.2</div></aside><button class="sidebar-backdrop" data-action="sidebar-close" aria-label="Close navigation" tabindex="-1"></button><div class="main-area"><header class="topbar"><button class="icon-button" data-action="sidebar" aria-label="Toggle navigation" aria-controls="primary-navigation" aria-expanded="false">' + icons.menu + '</button><span class="user-pill">Admin · STF-04 · Gilbert</span><div class="topbar-spacer"></div><button class="button button-quiet quick-jump" data-action="quick-jump">' + icons.search + '<span>Quick Jump <span class="muted">(Ctrl+K)</span></span></button><span class="status-pill"><span class="status-dot"></span>LAN Offline</span><span class="countdown-pill">Backup <span id="backup-countdown">15:00</span></span><button class="theme-button" data-action="theme" aria-label="Toggle light or dark theme">' + (document.documentElement.classList.contains("dark") ? icons.sun : icons.moon) + '</button><button class="button" data-action="chat">' + icons.message + '<span>Chat</span></button><div class="system-menu"><button class="button system-menu-trigger" type="button" data-action="system-menu-toggle" aria-haspopup="menu" aria-expanded="false" aria-controls="system-dropdown">' + icons.system + '<span>System</span>' + icons.chevron + '</button><div class="system-dropdown" id="system-dropdown" role="menu" aria-label="System actions" hidden><div class="system-menu-label">Quick actions</div><button class="system-menu-item" type="button" role="menuitem" data-action="backup-now"><span class="system-menu-icon">' + icons.backup + '</span><span><strong>Download backup</strong><small>Save a JSON copy of local data</small></span></button><button class="system-menu-item" type="button" role="menuitem" data-action="counter-sale"><span class="system-menu-icon">' + icons.sale + '</span><span><strong>Record counter sale</strong><small>Add a walk-in payment</small></span></button><button class="system-menu-item" type="button" role="menuitem" data-action="shop-expense"><span class="system-menu-icon">' + icons.sale + '</span><span><strong>Record expense</strong><small>Log an operating cost</small></span></button><div class="system-menu-divider"></div><a class="system-menu-item" role="menuitem" href="sync.html"><span class="system-menu-icon">' + icons.sync + '</span><span><strong>Sync & storage</strong><small>Backup settings and device sync</small></span><span class="system-menu-arrow">↗</span></a></div></div><button class="button button-primary" data-action="new-order">' + icons.plus + '<span>New Order</span></button></header><main class="page-content">' + content + '</main><footer class="page-footer"><span>GILTECH Gfx Ent · Local-first ERP · v16.2</span><span id="footer-status">All changes saved locally</span></footer></div><button class="button floating-chat" data-action="chat">' + icons.message + '<span>Workshop Chat (1)</span></button><div class="toast-region" id="toast-region" aria-live="polite"></div><div id="overlay-root"></div></div>';
  }
  renderShell();
  var systemDropdown = document.getElementById("system-dropdown");
  if (systemDropdown) {
    var signOutDivider = document.createElement("div");
    signOutDivider.className = "system-menu-divider";
    systemDropdown.appendChild(signOutDivider);
    var signOutLink = document.createElement("a");
    signOutLink.className = "system-menu-item";
    signOutLink.setAttribute("role", "menuitem");
    signOutLink.href = "signin.html";
    signOutLink.dataset.action = "demo-signout";
    signOutLink.innerHTML = '<span class="system-menu-icon"><svg viewBox="0 0 24 24"><path d="M10 17l5-5-5-5M15 12H3"/><path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7"/></svg></span><span><strong>Sign out</strong><small>Return to the sign-in screen</small></span>';
    systemDropdown.appendChild(signOutLink);
  }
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
    var jobs = state("jobs");
    var inventory = state("inventory");
    var clients = state("clients");
    var activeJobs = jobs.filter(function (job) { return job.status !== "Completed"; });
    var owingClients = clients.filter(function (client) { return client.balance > 0; });
    var activeBody = document.getElementById("dashboard-jobs-body");
    if (activeBody) activeBody.innerHTML = renderJobsRows(activeJobs.slice(0, 4));
    var clientsBody = document.getElementById("dashboard-clients-body");
    if (clientsBody) clientsBody.innerHTML = owingClients.sort(function (a, b) { return b.balance - a.balance; }).slice(0, 4).map(function (client) { return "<tr><td><strong>" + escapeHtml(client.name) + '</strong><div class="muted">' + escapeHtml(client.tier) + '</div></td><td class="table-numeric money">' + money(client.balance) + "</td></tr>"; }).join("");
    var orderTitle = document.getElementById("dashboard-orders-title");
    var debtorTitle = document.getElementById("dashboard-debtors-title");
    if (orderTitle) orderTitle.textContent = "Latest Active Orders (" + activeJobs.length.toLocaleString() + ")";
    if (debtorTitle) debtorTitle.textContent = "Priority Client Balances (" + owingClients.length.toLocaleString() + ")";
    var activeCount = document.getElementById("dashboard-active-count");
    var stockSummary = document.getElementById("dashboard-stock-summary");
    var machineCount = document.getElementById("dashboard-machine-count");
    var payrollCount = document.getElementById("dashboard-payroll-count");
    var todayKey = new Date().toISOString().slice(0, 10);
    var overdueJobs = activeJobs.filter(function (job) { return job.due && job.due < todayKey; }).length;
    var dueToday = activeJobs.filter(function (job) { return job.due === todayKey; }).length;
    var payrollMonth = new Date().toISOString().slice(0, 7);
    var paidThisMonth = get(KEYS.payroll, []).filter(function (entry) { return entry.month === payrollMonth && entry.paid; }).length;
    var dueMachines = state("maintenance").filter(function (machine) { return machine.status === "Due Soon" || machine.status === "Overdue"; }).length;
    if (activeCount) activeCount.textContent = overdueJobs.toLocaleString() + " Overdue · " + dueToday.toLocaleString() + " Due Today";
    if (stockSummary) stockSummary.textContent = inventory.length.toLocaleString() + " SKUs · " + inventory.filter(function (item) { return item.quantity <= item.reorderAt; }).length.toLocaleString() + " need reorder";
    if (machineCount) machineCount.textContent = dueMachines.toLocaleString() + " Machine(s) Due";
    if (payrollCount) payrollCount.textContent = paidThisMonth.toLocaleString() + " / " + state("staff").length.toLocaleString() + " Staff Paid";
    var actual = get(KEYS.cashTaken, []).reduce(function (sum, handover) { return sum + Number(handover.amount || 0); }, 0);
    var expected = 5530;
    var actualNode = document.getElementById("audit-actual");
    var varianceNode = document.getElementById("audit-variance");
    var handoverCount = document.getElementById("audit-handover-count");
    if (actualNode) actualNode.textContent = money(actual);
    if (varianceNode) varianceNode.innerHTML = money(expected - actual) + (expected - actual > 0 ? ' <span class="badge badge-rose">Shortage</span>' : "");
    if (handoverCount) handoverCount.textContent = get(KEYS.cashTaken, []).length.toLocaleString();
  }
  function renderClients() {
    var directory = document.getElementById("clients-table-body");
    if (!directory) return;
    var searchNode = document.getElementById("clients-search");
    var search = searchNode ? searchNode.value.trim().toLowerCase() : "";
    var clients = state("clients");
    var visible = clients.filter(function (client) { return !search || [client.name, client.contact, client.tier].join(" ").toLowerCase().indexOf(search) >= 0; });
    var count = document.getElementById("client-count");
    if (count) count.textContent = clients.length.toLocaleString() + " synced clients";
    directory.innerHTML = visible.map(function (client) {
      var tierClass = client.tier === "VIP" ? "badge-blue" : client.tier === "Regular" ? "badge-green" : "";
      return "<tr><td><strong>" + escapeHtml(client.name) + "</strong><div>" + badge(client.tier, tierClass) + '</div></td><td>' + escapeHtml(client.contact) + '</td><td class="table-numeric">' + Number(client.orders || 0).toLocaleString() + '</td><td class="table-numeric money">' + money(client.paid) + '</td><td class="table-numeric money">' + money(client.balance) + '</td><td>' + escapeHtml(client.visit) + "</td></tr>";
    }).join("") || '<tr><td colspan="6"><div class="empty-state">No clients match this search.</div></td></tr>';
    var debtors = document.getElementById("client-debtors-body");
    if (debtors) debtors.innerHTML = clients.filter(function (client) { return Number(client.balance) > 0; }).map(function (client) {
      return "<tr><td><strong>" + escapeHtml(client.name) + "</strong></td><td>" + escapeHtml(client.visit) + '</td><td>' + badge("30+ days overdue", "badge-rose") + '</td><td class="table-numeric money">' + money(client.balance) + '</td><td><button class="button button-small" data-action="client-reminder" data-client="' + escapeHtml(client.name) + '">Prepare Reminder</button></td></tr>';
    }).join("") || '<tr><td colspan="5"><div class="empty-state">No outstanding client balances.</div></td></tr>';
    var loyalty = document.getElementById("client-loyalty-body");
    if (loyalty) loyalty.innerHTML = clients.slice().sort(function (a, b) { return b.paid - a.paid; }).map(function (client) {
      var tierClass = client.tier === "VIP" ? "badge-blue" : client.tier === "Regular" ? "badge-green" : "";
      return "<tr><td><strong>" + escapeHtml(client.name) + "</strong></td><td>" + badge(client.tier, tierClass) + '</td><td class="table-numeric">' + Number(client.orders || 0).toLocaleString() + '</td><td class="table-numeric money">' + money(client.paid) + '</td><td class="table-numeric">' + Math.floor(Number(client.paid || 0) / 10).toLocaleString() + "</td></tr>";
    }).join("");
  }
  function renderJobs() {
    var body = document.getElementById("jobs-table-body");
    if (!body) return;
    var selected = document.querySelector(".tab-button.active");
    var tab = selected ? selected.dataset.status : "active";
    var search = (document.getElementById("jobs-search").value || "").trim().toLowerCase();
    var month = document.getElementById("jobs-month").value;
    var today = new Date();
    var todayKey = today.toISOString().slice(0, 10);
    var tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    var rows = state("jobs").filter(function (job) {
      var statusOk = tab === "completed" ? job.status === "Completed" : tab === "active" ? job.status !== "Completed" : tab === "quotes" ? job.status === "Proforma" : job.status === "Picked Up";
      var textOk = !search || [job.id, job.client, job.service, job.status].join(" ").toLowerCase().indexOf(search) >= 0;
      var monthOk = !month || job.date.slice(0, 7) === month;
      var dueOk = tab !== "active" || deadlineFilter === "all" || (deadlineFilter === "overdue" && job.due && job.due < todayKey) || (deadlineFilter === "today" && job.due === todayKey) || (deadlineFilter === "tomorrow" && job.due === tomorrow);
      return statusOk && textOk && monthOk && dueOk;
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
    var searchNode = document.getElementById("inventory-search");
    var categoryNode = document.getElementById("inventory-category-filter");
    var search = searchNode ? searchNode.value.trim().toLowerCase() : "";
    var category = categoryNode ? categoryNode.value : "";
    var visible = items.filter(function (item) {
      return (!category || item.category === category) && (!search || [item.code, item.id, item.name, item.category, item.supplier].join(" ").toLowerCase().indexOf(search) >= 0);
    });
    document.getElementById("inventory-table-body").innerHTML = visible.map(function (item) {
      return '<tr><td><strong>' + escapeHtml(item.code || item.id) + " · " + escapeHtml(item.name) + '</strong><div class="muted">' + escapeHtml(item.supplier || item.unit || "") + '</div></td><td>' + escapeHtml(item.category) + '</td><td class="table-numeric">' + Number(item.quantity).toLocaleString() + " " + escapeHtml(item.unit || "units") + '</td><td class="table-numeric money">' + money(item.unitCost) + '</td><td class="table-numeric money">' + money(item.quantity * item.unitCost) + '</td><td><div class="toolbar"><button class="button button-small" data-action="stock-adjust" data-id="' + escapeHtml(item.id) + '" data-delta="1">Restock</button><button class="button button-small" data-action="stock-adjust" data-id="' + escapeHtml(item.id) + '" data-delta="-1">Use</button><button class="button button-small" data-action="stock-remove" data-id="' + escapeHtml(item.id) + '">Delete</button></div></td></tr>';
    }).join("") || '<tr><td colspan="6"><div class="empty-state">No stock items match these filters.</div></td></tr>';
    var maintenanceBody = document.getElementById("maintenance-table-body");
    if (maintenanceBody) maintenanceBody.innerHTML = state("maintenance").map(function (machine, index) {
      return "<tr><td><strong>" + escapeHtml(machine.machine) + "</strong></td><td>" + dateLabel(machine.serviceDate) + "</td><td>" + dateLabel(machine.nextService) + "</td><td>" + badge(machine.status, machine.status === "Overdue" ? "badge-rose" : machine.status === "Due Soon" ? "badge-amber" : "badge-green") + '</td><td><button class="button button-small" data-action="machine-service" data-index="' + index + '">Record Service</button></td></tr>';
    }).join("");
  }
  function staffPay(employee) {
    var basic = Number(employee.basic) || 0;
    var gross = basic + (Number(employee.commission) || 0) + (Number(employee.allowance) || 0);
    var employeeSsnit = basic * 0.055;
    var employerSsnit = basic * 0.13;
    var net = gross - employeeSsnit - (Number(employee.paye) || 0) - (Number(employee.otherDeductions) || 0);
    return { basic: basic, gross: gross, employeeSsnit: employeeSsnit, employerSsnit: employerSsnit, net: net };
  }
  function renderStaff() {
    var body = document.getElementById("staff-table-body");
    if (!body) return;
    var searchNode = document.getElementById("staff-search");
    var search = searchNode ? searchNode.value.trim().toLowerCase() : "";
    var staff = state("staff").filter(function (employee) {
      return !search || [employee.id, employee.firstName, employee.surname, employee.designation, employee.ssnit, employee.ghanaCard].join(" ").toLowerCase().indexOf(search) >= 0;
    });
    body.innerHTML = staff.map(function (employee) {
      var pay = staffPay(employee);
      var name = employee.title + " " + employee.firstName + " " + employee.surname;
      return '<tr><td><strong>' + escapeHtml(name) + '</strong><div class="muted">' + escapeHtml(employee.id) + " · " + escapeHtml(employee.designation) + '</div><div class="muted">' + escapeHtml(employee.grade || "") + '</div></td><td>GHA: ' + escapeHtml(employee.ghanaCard || "—") + '<br>SSNIT: ' + escapeHtml(employee.ssnit || "—") + '<br>NHIS: ' + escapeHtml(employee.nhis || "—") + '</td><td class="table-numeric money">' + money(pay.basic) + '</td><td class="table-numeric">' + money(pay.employeeSsnit) + '<div class="muted">13%: ' + money(pay.employerSsnit) + '</div></td><td class="table-numeric money">' + money(pay.net) + '</td><td><div class="staff-actions"><button class="button button-small" data-action="staff-docs" data-id="' + escapeHtml(employee.id) + '">Docs/Bio</button><button class="button button-small" data-action="staff-bio" data-id="' + escapeHtml(employee.id) + '">Bio</button><button class="button button-small" data-action="staff-appointment" data-id="' + escapeHtml(employee.id) + '">Appt.</button><button class="button button-small" data-action="staff-slip" data-id="' + escapeHtml(employee.id) + '">Slip</button><button class="button button-small" data-action="staff-edit" data-id="' + escapeHtml(employee.id) + '">Edit</button><button class="button button-small" data-action="staff-remove" data-id="' + escapeHtml(employee.id) + '">Delete</button></div></td></tr>';
    }).join("") || '<tr><td colspan="6"><div class="empty-state">No staff match this search.</div></td></tr>';
  }
  function renderIncome() {
    var rows = state("income");
    var body = document.getElementById("income-table-body");
    if (body) body.innerHTML = rows.map(function (row) { return "<tr><td><strong>" + escapeHtml(row.id) + '</strong><div class="muted">' + dateLabel(row.date) + '</div></td><td>' + escapeHtml(row.description) + '</td><td>' + escapeHtml(row.category) + '</td><td>' + escapeHtml(row.method) + '</td><td class="table-numeric money">' + money(row.amount) + "</td></tr>"; }).join("");
    var incomeTotal = document.getElementById("income-total");
    if (incomeTotal) incomeTotal.textContent = money(rows.reduce(function (sum, item) { return sum + Number(item.amount); }, 0));
    var expenses = get(KEYS.expenses, []);
    var expensesBody = document.getElementById("expenses-table-body");
    if (expensesBody) expensesBody.innerHTML = expenses.map(function (row) { return "<tr><td><strong>" + escapeHtml(row.id) + '</strong><div class="muted">' + dateLabel(row.date) + '</div></td><td>' + escapeHtml(row.description) + '</td><td>' + escapeHtml(row.category) + '</td><td>' + escapeHtml(row.method || "—") + '</td><td class="table-numeric money">' + money(row.amount) + "</td></tr>"; }).join("") || '<tr><td colspan="5"><div class="empty-state">No shop or bank expenses recorded yet.</div></td></tr>';
    var expensesTotal = document.getElementById("expenses-total");
    if (expensesTotal) expensesTotal.textContent = money(expenses.reduce(function (sum, row) { return sum + Number(row.amount || 0); }, 0));
    var auditBody = document.getElementById("finance-cash-audit-body");
    var handovers = get(KEYS.cashTaken, []);
    if (auditBody) auditBody.innerHTML = handovers.map(function (row) { return "<tr><td>" + dateLabel(row.date) + '</td><td>' + escapeHtml(row.note || "Cash handover") + '</td><td class="table-numeric money">' + money(row.amount) + "</td></tr>"; }).join("") || '<tr><td colspan="3"><div class="empty-state">No office cash handovers recorded yet.</div></td></tr>';
    var handoversTotal = document.getElementById("finance-cash-audit-total");
    if (handoversTotal) handoversTotal.textContent = money(handovers.reduce(function (sum, row) { return sum + Number(row.amount || 0); }, 0));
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
  function renderStatements() {
    var checklist = document.getElementById("payroll-checklist");
    var report = document.getElementById("statement-body");
    if (!checklist || !report) return;
    var defaults = { openingCash: 8500, openingBank: 0, inventory: 6400, machinery: 95000, depreciation: 14500, payables: 2200, loans: 12000, overhead: 950, drawings: 1500, extraWages: 0, staffWelfare: 0, closedPeriod: "", includePayroll: true, trackPaidStaff: true, accrueUnpaid: false, ssnitRemitted: false, autoStock: true };
    var accounting = get(KEYS.accounting, {});
    Object.keys(defaults).forEach(function (key) { if (accounting[key] === undefined) accounting[key] = defaults[key]; });
    document.querySelectorAll("[data-accounting]").forEach(function (input) { input.value = accounting[input.dataset.accounting] === undefined ? "" : accounting[input.dataset.accounting]; });
    var controls = { "include-payroll": "includePayroll", "track-paid-staff": "trackPaidStaff", "accrue-unpaid": "accrueUnpaid", "ssnit-remitted": "ssnitRemitted", "auto-stock-value": "autoStock" };
    Object.keys(controls).forEach(function (id) { var node = document.getElementById(id); if (node) node.checked = Boolean(accounting[controls[id]]); });
    var monthNode = document.getElementById("payroll-month");
    var month = monthNode && monthNode.value ? monthNode.value : new Date().toISOString().slice(0, 7);
    var staff = state("staff");
    var payroll = get(KEYS.payroll, []);
    var paidIds = payroll.filter(function (entry) { return entry.month === month && entry.paid; }).map(function (entry) { return entry.employeeId; });
    checklist.innerHTML = staff.map(function (employee) {
      var pay = staffPay(employee);
      return '<label class="payroll-person"><input type="checkbox" data-payroll="' + escapeHtml(employee.id) + '" ' + (accounting.trackPaidStaff ? "" : "disabled") + " " + (paidIds.indexOf(employee.id) >= 0 ? "checked" : "") + '><span><strong>' + escapeHtml(employee.title + " " + employee.firstName + " " + employee.surname) + '</strong><small>' + (paidIds.indexOf(employee.id) >= 0 ? "Paid" : "Unpaid") + '</small></span><strong class="money">' + money(pay.net) + "</strong></label>";
    }).join("") || '<div class="empty-state">Add staff profiles to set up payroll.</div>';
    var included = Boolean(accounting.includePayroll);
    var accrue = Boolean(accounting.accrueUnpaid);
    var paidEmployees = staff.filter(function (employee) { return paidIds.indexOf(employee.id) >= 0; });
    var expenseEmployees = included ? (accrue ? staff : paidEmployees) : [];
    var payrollGross = expenseEmployees.reduce(function (sum, employee) { var pay = staffPay(employee); return sum + pay.gross + pay.employerSsnit; }, 0);
    var payrollNet = paidEmployees.reduce(function (sum, employee) { return sum + staffPay(employee).net; }, 0);
    var extraWages = Number(accounting.extraWages) || 0;
    var welfare = Number(accounting.staffWelfare) || 0;
    var stockValue = state("inventory").reduce(function (sum, item) { return sum + item.quantity * item.unitCost; }, 0);
    var inventory = accounting.autoStock ? stockValue : Number(accounting.inventory) || 0;
    var revenue = 8680;
    var operatingCosts = 1570 + payrollGross + extraWages + welfare;
    var profit = revenue - operatingCosts;
    var selected = document.querySelector(".statement-tab.active");
    var tab = selected ? selected.dataset.statement : "income";
    var title = document.getElementById("statement-title");
    var headings = { income: "Income Statement", balance: "Balance Sheet", cashflow: "Cash Flow", retained: "Retained Earnings", cogm: "Schedule of Cost of Goods Manufactured", jobcost: "Job Cost Sheets", payroll: "Payroll & Wages Schedule" };
    if (title) title.textContent = headings[tab] || headings.income;
    var row = function (label, amount, className) {
      return '<tr class="' + (className || "") + '"><td>' + escapeHtml(label) + '</td><td class="money">' + money(amount) + "</td></tr>";
    };
    var section = function (label) { return '<tr><td colspan="2" class="statement-section">' + escapeHtml(label) + "</td></tr>"; };
    var markup = "<table><thead><tr><th>Revenue, Operating Expense & Payroll Line Item</th><th class=\"text-right\">Amount (GHS)</th></tr></thead><tbody>";
    if (tab === "income") {
      markup += section("Operating Revenue") + row("Commercial Printing Jobs Billed", 8210) + row("Counter & Instant Services Income", 470) + row("Total Gross Operating Revenue", revenue, "statement-total");
      markup += section("Shop, Production & Bank Overheads (Non-Payroll)") + row("Substrates, Inks, ECG Power, Rent & General Operating Expenses", -1570) + row("Bank Expenses, Charges, Fees & Interest", 0);
      markup += section("Employee Wages, Salaries & Statutory Payroll Costs") + row("Employee Basic Salaries (" + expenseEmployees.length + " staff included)", -expenseEmployees.reduce(function (sum, employee) { return sum + staffPay(employee).basic; }, 0)) + row("Staff Commissions & Overtime Pay", -expenseEmployees.reduce(function (sum, employee) { return sum + (Number(employee.commission) || 0); }, 0)) + row("Employee Allowances", -expenseEmployees.reduce(function (sum, employee) { return sum + (Number(employee.allowance) || 0); }, 0)) + row("Employer SSNIT Contribution (13% Statutory)", -expenseEmployees.reduce(function (sum, employee) { return sum + staffPay(employee).employerSsnit; }, 0)) + row("Casual / Contract Wages", -extraWages) + row("Staff Welfare & Bonuses", -welfare) + row("Total Employee Wages, Salaries & Payroll Costs", -payrollGross - extraWages - welfare, "statement-total") + row("Total Operating Expenses (Including Wages & Salaries)", -operatingCosts, "statement-total") + row("Net Operating Profit / (Loss)", profit, "statement-profit");
    } else if (tab === "balance") {
      var cash = Number(accounting.openingCash) || 0;
      var bank = Number(accounting.openingBank) || 0;
      var machineryNet = (Number(accounting.machinery) || 0) - (Number(accounting.depreciation) || 0);
      var assets = cash + bank + 7100 + 1580 + inventory + machineryNet;
      var liabilities = (Number(accounting.payables) || 0) + (Number(accounting.loans) || 0);
      markup += section("Assets") + row("Opening Cash Reserve", cash) + row("Opening Bank Balance", bank) + row("Cash & Cash Equivalents", 7100) + row("Accounts Receivable", 1580) + row("Inventory", inventory) + row("Machinery (Net)", machineryNet) + row("Total Assets", assets, "statement-total") + section("Liabilities & Equity") + row("Supplier Payables", Number(accounting.payables) || 0) + row("Equipment Loans", Number(accounting.loans) || 0) + row("Owner Drawings", Number(accounting.drawings) || 0) + row("Adjusted Owner Equity", assets - liabilities - (Number(accounting.drawings) || 0), "statement-total") + row("Total Liabilities", liabilities);
    } else if (tab === "cashflow") {
      markup += section("Cash Flows from Operating Activities") + row("Cash collected from jobs and counter sales", 7100) + row("Operating expenses paid", -1570) + row("Payroll paid to staff", -payrollNet) + row("Net Operating Cash Flow", 5530 - payrollNet, "statement-total") + section("Cash Flows from Investing & Financing") + row("Equipment and machinery purchases", 0) + row("Owner drawings", -(Number(accounting.drawings) || 0)) + row("Net Change in Cash", 5530 - payrollNet - (Number(accounting.drawings) || 0), "statement-profit");
    } else if (tab === "retained") {
      markup += section("Retained Earnings") + row("Opening retained earnings", Number(accounting.openingCash) || 0) + row("Net operating profit / (loss)", profit) + row("Owner drawings", -(Number(accounting.drawings) || 0)) + row("Ending retained earnings", profit + (Number(accounting.openingCash) || 0) - (Number(accounting.drawings) || 0), "statement-profit");
    } else if (tab === "cogm") {
      markup += section("Cost of Goods Manufactured") + row("Direct materials used", -inventory) + row("Direct production wages", -payrollGross) + row("Factory depreciation overhead", -(Number(accounting.overhead) || 0)) + row("Total Manufacturing Costs", -(inventory + payrollGross + (Number(accounting.overhead) || 0)), "statement-total") + row("Less: Ending work in process", 0) + row("Cost of Goods Manufactured", -(inventory + payrollGross + (Number(accounting.overhead) || 0)), "statement-profit");
    } else if (tab === "jobcost") {
      markup += section("Job Cost Summary");
      seed.analytics.forEach(function (item) { markup += row(item.service + " — " + item.orders + " orders", item.revenue - item.cost); });
      markup += row("Total Gross Profit by Job Category", seed.analytics.reduce(function (sum, item) { return sum + item.revenue - item.cost; }, 0), "statement-profit");
    } else {
      markup += section("Monthly Payroll Schedule") + row("Paid staff count", paidEmployees.length) + row("Net salary payments", -payrollNet) + row("Employer SSNIT (13%)", -expenseEmployees.reduce(function (sum, employee) { return sum + staffPay(employee).employerSsnit; }, 0)) + row("Casual / contract wages", -extraWages) + row("Staff welfare & bonuses", -welfare) + row("Total Payroll Expense", -payrollGross - extraWages - welfare, "statement-total");
      staff.forEach(function (employee) { var pay = staffPay(employee); markup += row(employee.title + " " + employee.firstName + " " + employee.surname + " — " + (paidIds.indexOf(employee.id) >= 0 ? "Paid" : "Unpaid"), pay.net); });
    }
    report.innerHTML = markup + "</tbody></table>";
    var summary = document.getElementById("payroll-period-summary");
    if (summary) summary.textContent = paidEmployees.length.toLocaleString() + " paid (" + money(payrollNet) + " net) in " + month + ".";
    save(KEYS.accounting, accounting);
  }
  function renderSharedResources() {
    var list = document.getElementById("shared-resources-list");
    if (!list) return;
    var resources = get(KEYS.sharedResources, []);
    var searchNode = document.getElementById("shared-search");
    var search = searchNode ? searchNode.value.trim().toLowerCase() : "";
    var visible = resources.filter(function (resource) { return !search || resource.name.toLowerCase().indexOf(search) >= 0; });
    var count = document.getElementById("shared-resource-count");
    var fileCount = document.getElementById("storage-file-count");
    if (count) count.textContent = resources.length.toLocaleString() + " files";
    if (fileCount) fileCount.textContent = resources.length.toLocaleString() + " Files";
    list.innerHTML = visible.map(function (resource) {
      return '<div class="sync-resource"><span><strong>' + escapeHtml(resource.name) + '</strong><small>' + escapeHtml(resource.type || "File") + " · " + Math.ceil((resource.size || 0) / 1024) + ' KB · ' + dateLabel(resource.date) + '</small></span><button class="button button-small" data-action="shared-remove" data-id="' + escapeHtml(resource.id) + '">Remove</button></div>';
    }).join("") || '<div class="empty-state">No shared workshop file references added. Select files above to list them on this device.</div>';
    var history = get(KEYS.backupHistory, []);
    var historyNode = document.getElementById("backup-history-list");
    if (historyNode) historyNode.innerHTML = history.length ? history.slice(0, 8).map(function (item) { return "<div>" + dateLabel(item.date) + " · " + escapeHtml(item.label) + "</div>"; }).join("") : "No backups downloaded yet.";
    var settings = get(KEYS.backupSettings, {});
    var path = document.getElementById("backup-mirror-path");
    var weekly = document.getElementById("weekly-snapshots");
    if (path && !path.dataset.initialized) {
      if (settings.path !== undefined) path.value = settings.path;
      path.dataset.initialized = "true";
    }
    if (weekly && !weekly.dataset.initialized) {
      if (settings.weekly !== undefined) weekly.checked = Boolean(settings.weekly);
      weekly.dataset.initialized = "true";
    }
    var size = 0;
    for (var index = 0; index < localStorage.length; index += 1) {
      var value = localStorage.getItem(localStorage.key(index)) || "";
      size += value.length;
    }
    var sizeNode = document.getElementById("storage-vault-size");
    if (sizeNode) sizeNode.textContent = size < 1024 ? size + " B" : (size / 1024).toFixed(1) + " KB";
    var embeddedCount = document.getElementById("embedded-image-count");
    if (embeddedCount) embeddedCount.textContent = resources.filter(function (resource) { return /^image\//.test(resource.type || ""); }).length.toLocaleString();
    var lastCheck = document.getElementById("sync-last-check");
    var roleSummary = document.getElementById("sync-role-summary");
    var roleSelect = document.getElementById("sync-role");
    if (roleSummary && roleSelect) roleSummary.textContent = roleSelect.value;
    if (lastCheck) lastCheck.textContent = get("giltech.syncLastCheck", "—");
  }
  function openModal(title, formHtml, onSubmit, modalClass) {
    var overlay = document.getElementById("overlay-root");
    overlay.innerHTML = '<div class="modal-backdrop" data-action="backdrop-close"><section class="modal' + (modalClass ? " " + modalClass : "") + '" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><h2 id="modal-title">' + escapeHtml(title) + '</h2><button class="icon-button" data-action="close-overlay" aria-label="Close">' + icons.close + '</button></div><div class="modal-body">' + formHtml + '</div></section></div>';
    var form = overlay.querySelector("form");
    form.addEventListener("submit", function (event) { event.preventDefault(); var result = onSubmit(new FormData(form)); if (result !== false) overlay.innerHTML = ""; });
    var first = overlay.querySelector("input,select,textarea"); if (first) first.focus();
  }
  function newOrderModal() {
    openModal("Create new order", '<form class="order-form"><p class="order-intro">Add the customer, production and payment details for this job.</p><section class="order-section"><div class="order-section-heading"><span class="order-step">01</span><div><h3>Customer & service</h3><p>Who is this job for, and what are we producing?</p></div></div><div class="form-grid"><div class="field"><label for="order-client">Client name <span class="required-mark">*</span></label><input id="order-client" class="input" name="client" required placeholder="Client or business"></div><div class="field"><label for="order-service">Service category</label><select id="order-service" class="select" name="service"><option>Commercial Printing</option><option>Embroidery</option><option>Large Format & Signage</option><option>Finishing & Binding</option><option>Design Services</option></select></div><div class="field"><label for="order-qty">Quantity</label><input id="order-qty" class="input numeric" name="qty" type="number" min="1" value="1" required></div><div class="field"><label for="order-due">Due date</label><input id="order-due" class="input" name="due" type="date"></div></div></section><section class="order-section"><div class="order-section-heading"><span class="order-step">02</span><div><h3>Pricing & payment</h3><p>Enter the job total and any advance received.</p></div></div><div class="form-grid"><div class="field"><label for="order-total">Order total <span class="field-unit">GHS</span> <span class="required-mark">*</span></label><input id="order-total" class="input numeric" name="total" type="number" min="0" step=".01" required placeholder="0.00"></div><div class="field"><label for="order-paid">Amount paid <span class="field-unit">GHS</span></label><input id="order-paid" class="input numeric" name="paid" type="number" min="0" step=".01" value="0"></div><div class="field field-wide"><label for="order-notes">Job description & specifications</label><textarea id="order-notes" class="input order-notes" name="notes" rows="2" placeholder="Product, size, finishing or artwork notes"></textarea></div></div></section><div class="form-actions"><button type="button" class="button" data-action="close-overlay">Cancel</button><button class="button button-primary order-submit" type="submit">' + icons.plus + ' Create order</button></div></form>', function (form) {
      var total = Number(form.get("total")), paid = Number(form.get("paid") || 0);
      if (paid > total) { toast("Check payment", "Amount paid cannot exceed the order total.", true); return false; }
      var jobs = state("jobs");
      jobs.unshift({ id: "JOB-" + Date.now(), client: String(form.get("client")).trim().toUpperCase(), service: String(form.get("notes") || form.get("service")).trim(), qty: Number(form.get("qty")), total: total, paid: paid, status: "Awaiting Artwork", date: new Date().toISOString().slice(0, 10), due: form.get("due") || "" });
      save(KEYS.jobs, jobs); refreshPage(); statusSaved(); toast("Order created", "The new order is now at the top of the Jobs queue."); return true;
    }, "order-modal");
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
  function cashTakenModal(showLedger) {
    var handovers = get(KEYS.cashTaken, []);
    if (showLedger) {
      var rows = handovers.map(function (row) {
        return "<tr><td>" + dateLabel(row.date) + "</td><td>" + escapeHtml(row.note || "Cash handover") + '</td><td class="table-numeric money">' + money(row.amount) + "</td></tr>";
      }).join("");
      openModal("Cash audit ledger", '<form><div class="table-wrap"><table><thead><tr><th>Date</th><th>Note</th><th class="text-right">Amount</th></tr></thead><tbody>' + (rows || '<tr><td colspan="3"><div class="empty-state">No money handovers recorded yet.</div></td></tr>') + '</tbody></table></div><div class="form-actions"><button class="button button-primary" type="submit">Done</button></div></form>', function () { return true; });
      return;
    }
    openModal("Record money taken", '<form><div class="form-grid"><div class="field"><label>Amount (GHS)</label><input class="input numeric" name="amount" type="number" min=".01" step=".01" required></div><div class="field"><label>Date</label><input class="input" name="date" type="date" value="' + new Date().toISOString().slice(0, 10) + '" required></div><div class="field field-wide"><label>Note</label><input class="input" name="note" placeholder="Office cash handover"></div></div><div class="form-actions"><button class="button" type="button" data-action="close-overlay">Cancel</button><button class="button button-success" type="submit">Save handover</button></div></form>', function (form) {
      var amount = Number(form.get("amount"));
      if (!Number.isFinite(amount) || amount <= 0) { toast("Check amount", "Enter an amount greater than zero.", true); return false; }
      handovers.unshift({ amount: amount, date: String(form.get("date")), note: String(form.get("note") || "").trim() });
      save(KEYS.cashTaken, handovers);
      renderDashboard();
      renderIncome();
      statusSaved();
      toast("Cash handover recorded", money(amount) + " added to the audit ledger.");
      return true;
    });
  }
  function openChat() {
    var messages = get(KEYS.chat, [{ author: "Gilbert · Admin", text: "Production queue updated. Please check the ready-for-pickup orders." }]);
    save(KEYS.chat, messages);
    document.getElementById("overlay-root").innerHTML = '<div class="drawer-backdrop" data-action="close-overlay"></div><aside class="drawer" role="dialog" aria-modal="true"><div class="drawer-head"><h2>Workshop Chat <span class="badge badge-green">1 online</span></h2><button class="icon-button" data-action="close-overlay" aria-label="Close">' + icons.close + '</button></div><div class="drawer-content">' + messages.map(function (message) { return '<div class="chat-message"><strong>' + escapeHtml(message.author) + "</strong>" + escapeHtml(message.text) + "</div>"; }).join("") + '<div class="muted">Messages are stored on this device.</div></div><form class="chat-form" style="display:flex;gap:8px;padding:12px;border-top:1px solid var(--border)"><input class="input" name="message" required placeholder="Write a message" style="flex:1"><button class="button button-primary" type="submit">Send</button></form></aside>';
    document.querySelector(".chat-form").addEventListener("submit", function (e) { e.preventDefault(); var input = e.currentTarget.elements.message; messages.push({ author: "Gilbert · Admin", text: input.value }); save(KEYS.chat, messages); var box = document.querySelector(".drawer-content"); var msg = document.createElement("div"); msg.className = "chat-message"; msg.innerHTML = "<strong>Gilbert · Admin</strong>" + escapeHtml(input.value); box.insertBefore(msg, box.querySelector(".muted")); input.value = ""; toast("Message sent", "Saved to the local workshop chat."); });
  }
  function refreshPage() {
    renderDashboard(); renderJobs(); renderInventory(); renderClients(); renderIncome(); renderBalanceSheet(); renderAnalytics(); renderStaff(); renderStatements(); renderSharedResources();
  }
  var staffForm = document.getElementById("staff-form");
  if (staffForm) staffForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var form = new FormData(staffForm);
    var numericFields = ["basic", "commission", "allowance", "paye", "otherDeductions"];
    var record = {};
    ["title", "surname", "firstName", "otherNames", "gender", "birthDate", "maritalStatus", "phone", "address", "emergency", "guarantor", "designation", "grade", "employmentStatus", "appointmentDate", "ghanaCard", "ssnit", "nhis", "gratin", "voterLicense", "payMode", "mobileProvider", "mobileNumber", "registeredName", "bankName", "bankAccount"].forEach(function (name) { record[name] = String(form.get(name) || "").trim(); });
    numericFields.forEach(function (name) { record[name] = Number(form.get(name)) || 0; });
    var staff = state("staff");
    var existingEmployee = staff.find(function (employee) { return employee.id === String(form.get("id") || ""); });
    ["photo", "ghanaCardScan", "nhisScan", "otherIdScan"].forEach(function (name) {
      var file = staffForm.elements.namedItem(name).files[0];
      record[name + "Name"] = file ? file.name : existingEmployee ? existingEmployee[name + "Name"] || "" : "";
    });
    record.id = String(form.get("id") || "");
    if (record.id) {
      var index = staff.findIndex(function (employee) { return employee.id === record.id; });
      if (index >= 0) staff[index] = record;
    } else {
      var next = staff.reduce(function (maximum, employee) { return Math.max(maximum, Number(String(employee.id).replace(/\D/g, "")) || 0); }, 0) + 1;
      record.id = "STF-" + String(next).padStart(2, "0");
      staff.unshift(record);
    }
    save(KEYS.staff, staff);
    staffForm.reset();
    staffForm.elements.id.value = "";
    renderStaff();
    renderStatements();
    statusSaved();
    toast("Employee profile saved", record.id + " has been added to the staff directory.");
  });
  var stockForm = document.getElementById("stock-form");
  if (stockForm) stockForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var form = new FormData(stockForm), name = String(form.get("name")).trim();
    var items = state("inventory");
    if (!name) { toast("Item name required", "Enter a name before adding stock.", true); return; }
    var id = "STK-" + Date.now();
    items.unshift({ id: id, code: String(form.get("code") || "").trim() || id, name: name, category: String(form.get("category")), quantity: Number(form.get("quantity")), unit: String(form.get("unit") || "Piece"), unitCost: Number(form.get("unitCost")), reorderAt: Number(form.get("reorderAt")), supplier: String(form.get("supplier") || "").trim() });
    save(KEYS.inventory, items); stockForm.reset(); renderInventory(); statusSaved(); toast("Stock item added", name + " is now in the stock ledger.");
  });
  function exportLocalData(label) {
    var payload = {};
    ["jobs", "inventory", "maintenance", "clients", "income", "staff"].forEach(state);
    Object.keys(KEYS).forEach(function (name) { payload[name] = get(KEYS[name], name === "overrides" || name === "accounting" || name === "backupSettings" ? {} : []); });
    if (label === "archive") {
      var selectedYear = String((document.getElementById("archive-year-input") || {}).value || new Date().getFullYear());
      payload.archiveYear = selectedYear;
      ["jobs", "income", "expenses", "cashTaken"].forEach(function (name) {
        payload[name] = (payload[name] || []).filter(function (row) { return String(row.date || "").slice(0, 4) === selectedYear; });
      });
      payload.payroll = (payload.payroll || []).filter(function (row) { return String(row.month || "").slice(0, 4) === selectedYear; });
    }
    payload.exportedAt = new Date().toISOString();
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob), anchor = document.createElement("a");
    anchor.href = url; anchor.download = "giltech-" + label + "-" + new Date().toISOString().slice(0, 10) + ".json";
    document.body.appendChild(anchor); anchor.click(); anchor.remove(); URL.revokeObjectURL(url);
    if (label === "backup") {
      var history = get(KEYS.backupHistory, []);
      history.unshift({ label: "Backup JSON", date: new Date().toISOString().slice(0, 10) });
      save(KEYS.backupHistory, history.slice(0, 20));
      renderSharedResources();
    }
    toast(label === "archive" ? "Archive exported" : "Backup exported", label === "archive" ? "Year " + payload.archiveYear + " records were downloaded." : "A JSON copy of local ERP data was downloaded.");
  }
  function closeSystemMenu(restoreFocus) {
    var menu = document.getElementById("system-dropdown");
    var trigger = document.querySelector(".system-menu-trigger");
    if (menu) menu.hidden = true;
    if (trigger) {
      trigger.setAttribute("aria-expanded", "false");
      if (restoreFocus) trigger.focus();
    }
  }
  document.addEventListener("click", function (event) {
    var systemMenu = document.querySelector(".system-menu");
    if (systemMenu && !systemMenu.contains(event.target)) closeSystemMenu(false);
    var target = event.target.closest("[data-action]");
    if (!target) return;
    var action = target.dataset.action;
    if (action === "system-menu-toggle") {
      var systemDropdown = document.getElementById("system-dropdown");
      var isOpen = target.getAttribute("aria-expanded") === "true";
      target.setAttribute("aria-expanded", isOpen ? "false" : "true");
      systemDropdown.hidden = isOpen;
      if (!isOpen) systemDropdown.querySelector('[role="menuitem"]').focus();
    }
    if (action === "demo-signout") localStorage.removeItem("giltech.demoUser");
    if (action === "sidebar") {
      var mobileNavigation = window.matchMedia("(max-width: 760px)").matches;
      if (mobileNavigation) {
        var navigationOpen = document.documentElement.classList.toggle("mobile-nav-open");
        target.setAttribute("aria-expanded", navigationOpen ? "true" : "false");
      } else {
        var collapsed = document.documentElement.classList.toggle("collapsed");
        localStorage.setItem("giltech.sidebar", collapsed ? "collapsed" : "expanded");
        target.setAttribute("aria-expanded", collapsed ? "false" : "true");
      }
    }
    if (action === "sidebar-close") {
      document.documentElement.classList.remove("mobile-nav-open");
      var navigationToggle = document.querySelector('[data-action="sidebar"]');
      if (navigationToggle) navigationToggle.setAttribute("aria-expanded", "false");
    }
    if (action === "theme") { document.documentElement.classList.toggle("dark"); localStorage.setItem("giltech.theme", document.documentElement.classList.contains("dark") ? "dark" : "light"); target.innerHTML = document.documentElement.classList.contains("dark") ? icons.sun : icons.moon; }
    if (action === "new-order") newOrderModal();
    if (action === "quick-jump") jumpToJobs();
    if (action === "chat") openChat();
    if (action === "close-overlay" || (action === "backdrop-close" && event.target === target)) document.getElementById("overlay-root").innerHTML = "";
    if (action === "stock-adjust") {
      var items = state("inventory"), item = items.find(function (row) { return row.id === target.dataset.id; }), delta = Number(target.dataset.delta);
      if (item && item.quantity + delta >= 0) { item.quantity += delta; save(KEYS.inventory, items); renderInventory(); statusSaved(); toast(delta > 0 ? "Stock restocked" : "Stock issued", item.name + " · " + (delta > 0 ? "+1" : "−1") + " unit."); }
      else toast("Adjustment unavailable", "Stock quantity cannot be less than zero.", true);
    }
    if (action === "stock-remove") {
      var stockRows = state("inventory"), stockIndex = stockRows.findIndex(function (row) { return row.id === target.dataset.id; });
      if (stockIndex >= 0 && window.confirm("Delete this stock item?")) {
        var removedStock = stockRows.splice(stockIndex, 1)[0];
        save(KEYS.inventory, stockRows);
        renderInventory();
        renderStatements();
        statusSaved();
        toast("Stock item deleted", removedStock.name + " was removed from the inventory ledger.");
      }
    }
    if (action === "finish-job") {
      var jobs = state("jobs"), job = jobs.find(function (row) { return row.id === target.dataset.id; });
      if (job && job.status !== "Completed") { job.status = "Completed"; save(KEYS.jobs, jobs); refreshPage(); statusSaved(); toast("Job completed", job.id + " has been marked complete."); }
    }
    if (action === "counter-sale") { closeSystemMenu(false); actionModal("sale"); }
    if (action === "shop-expense") { closeSystemMenu(false); actionModal("expense"); }
    if (action === "record-cash-taken") cashTakenModal(false);
    if (action === "cash-ledger") cashTakenModal(true);
    if (action === "machine-service") {
      var machines = state("maintenance"), machine = machines[Number(target.dataset.index)];
      if (machine) {
        machine.serviceDate = new Date().toISOString().slice(0, 10);
        machine.nextService = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
        machine.status = "Scheduled";
        save(KEYS.maintenance, machines);
        renderInventory();
        statusSaved();
        toast("Service recorded", machine.machine + " has been scheduled for its next service.");
      }
    }
    if (action === "staff-blank") {
      if (staffForm) { staffForm.reset(); staffForm.elements.id.value = ""; }
      window.print();
    }
    if (action === "staff-edit" || action === "staff-bio") {
      var employee = state("staff").find(function (row) { return row.id === target.dataset.id; });
      if (employee && staffForm) {
        Object.keys(employee).forEach(function (key) { var field = staffForm.elements.namedItem(key); if (field && field.type !== "file") field.value = employee[key] == null ? "" : employee[key]; });
        staffForm.scrollIntoView({ behavior: "smooth", block: "start" });
        var firstField = staffForm.querySelector("input:not([type=hidden]),select");
        if (firstField) firstField.focus({ preventScroll: true });
      }
    }
    if (action === "staff-remove") {
      var staffRows = state("staff"), removeIndex = staffRows.findIndex(function (row) { return row.id === target.dataset.id; });
      if (removeIndex >= 0 && window.confirm("Remove this employee profile?")) {
        staffRows.splice(removeIndex, 1);
        save(KEYS.staff, staffRows);
        renderStaff();
        renderStatements();
        statusSaved();
        toast("Employee removed", target.dataset.id + " was removed from the directory.");
      }
    }
    if (action === "staff-appointment" || action === "staff-slip") {
      var selectedEmployee = state("staff").find(function (row) { return row.id === target.dataset.id; });
      if (selectedEmployee) {
        var selectedPay = staffPay(selectedEmployee);
        var selectedName = selectedEmployee.title + " " + selectedEmployee.firstName + " " + selectedEmployee.surname;
        var isSlip = action === "staff-slip";
        var details = isSlip ? '<p><strong>' + escapeHtml(selectedName) + '</strong> · ' + escapeHtml(selectedEmployee.id) + '</p><p>Basic salary: ' + money(selectedPay.basic) + '</p><p>Employee SSNIT (5.5%): ' + money(selectedPay.employeeSsnit) + '</p><p>PAYE: ' + money(selectedEmployee.paye) + '</p><p>Net pay: <strong>' + money(selectedPay.net) + '</strong></p><p>Payment mode: ' + escapeHtml(selectedEmployee.payMode || "—") + '</p>' : '<p><strong>Appointment details</strong></p><p>' + escapeHtml(selectedName) + '</p><p>Position: ' + escapeHtml(selectedEmployee.designation) + '</p><p>Grade: ' + escapeHtml(selectedEmployee.grade || "—") + '</p><p>Appointment date: ' + dateLabel(selectedEmployee.appointmentDate) + '</p><p>Employment status: ' + escapeHtml(selectedEmployee.employmentStatus || "—") + '</p>';
        openModal(isSlip ? "Employee payslip" : "Appointment letter details", '<form>' + details + '<div class="form-actions"><button class="button button-primary" type="submit">Done</button></div></form>', function () { return true; });
      }
    }
    if (action === "staff-docs") {
      var documentsEmployee = state("staff").find(function (row) { return row.id === target.dataset.id; });
      if (documentsEmployee) {
        var documents = [["Passport photo", documentsEmployee.photoName], ["Ghana Card", documentsEmployee.ghanaCardScanName], ["NHIS Card", documentsEmployee.nhisScanName], ["Other legal ID", documentsEmployee.otherIdScanName]];
        var documentList = documents.map(function (entry) { return "<li>" + escapeHtml(entry[0]) + ": " + escapeHtml(entry[1] || "Not attached") + "</li>"; }).join("");
        openModal("Employee dossier", '<form><p><strong>' + escapeHtml(documentsEmployee.firstName + " " + documentsEmployee.surname) + '</strong> · ' + escapeHtml(documentsEmployee.id) + "</p><ul>" + documentList + '</ul><p class="muted">This browser-only build records selected file names, not the file contents.</p><div class="form-actions"><button class="button button-primary" type="submit">Done</button></div></form>', function () { return true; });
      }
    }
    if (action === "staff-csv") {
      var csvRows = state("staff").map(function (row) { return [row.id, row.firstName, row.surname, row.designation, row.phone, row.ghanaCard, row.ssnit, row.basic, staffPay(row).net]; });
      var csv = ["ID,First Name,Surname,Designation,Phone,Ghana Card,SSNIT,Basic,Net Pay"].concat(csvRows.map(function (row) { return row.map(function (value) { return '"' + String(value == null ? "" : value).replace(/"/g, '""') + '"'; }).join(","); })).join("\r\n");
      var csvUrl = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
      var csvLink = document.createElement("a");
      csvLink.href = csvUrl; csvLink.download = "giltech-staff.csv"; csvLink.click(); URL.revokeObjectURL(csvUrl);
    }
    if (action === "jobs-csv") {
      var jobCsv = state("jobs").map(function (job) { return [job.id, job.client, job.service, job.qty, job.total, job.paid, job.status, job.date, job.due]; });
      var jobCsvText = ["ID,Client,Service,Quantity,Total,Paid,Status,Date,Due"].concat(jobCsv.map(function (row) { return row.map(function (value) { return '"' + String(value == null ? "" : value).replace(/"/g, '""') + '"'; }).join(","); })).join("\r\n");
      var jobCsvUrl = URL.createObjectURL(new Blob([jobCsvText], { type: "text/csv" }));
      var jobCsvLink = document.createElement("a");
      jobCsvLink.href = jobCsvUrl; jobCsvLink.download = "giltech-jobs.csv"; jobCsvLink.click(); URL.revokeObjectURL(jobCsvUrl);
    }
    if (action === "inventory-csv") {
      var inventoryRows = state("inventory").map(function (item) { return [item.code || item.id, item.name, item.category, item.quantity, item.unit || "units", item.unitCost, item.quantity * item.unitCost, item.reorderAt, item.supplier || ""]; });
      var inventoryCsv = ["SKU,Item,Category,Quantity,Unit,Unit Cost,Stock Value,Reorder At,Supplier"].concat(inventoryRows.map(function (row) { return row.map(function (value) { return '"' + String(value == null ? "" : value).replace(/"/g, '""') + '"'; }).join(","); })).join("\r\n");
      var inventoryUrl = URL.createObjectURL(new Blob([inventoryCsv], { type: "text/csv" }));
      var inventoryLink = document.createElement("a");
      inventoryLink.href = inventoryUrl; inventoryLink.download = "giltech-inventory.csv"; inventoryLink.click(); URL.revokeObjectURL(inventoryUrl);
    }
    if (action === "payroll-all-paid" || action === "payroll-clear") {
      var month = document.getElementById("payroll-month");
      if (month) {
        var selectedMonth = month.value;
        var payrollRows = get(KEYS.payroll, []).filter(function (entry) { return entry.month !== selectedMonth; });
        if (action === "payroll-all-paid") state("staff").forEach(function (employee) { payrollRows.push({ employeeId: employee.id, month: selectedMonth, paid: true }); });
        save(KEYS.payroll, payrollRows);
        renderStatements();
        statusSaved();
      }
    }
    if (action === "payroll-prev" || action === "payroll-next") {
      var monthInput = document.getElementById("payroll-month");
      if (monthInput && monthInput.value) {
        var date = new Date(monthInput.value + "-01T12:00:00");
        date.setMonth(date.getMonth() + (action === "payroll-prev" ? -1 : 1));
        monthInput.value = date.toISOString().slice(0, 7);
        renderStatements();
      }
    }
    if (action === "print-statement") window.print();
    if (action === "shared-refresh") renderSharedResources();
    if (action === "shared-remove") {
      var resources = get(KEYS.sharedResources, []).filter(function (resource) { return resource.id !== target.dataset.id; });
      save(KEYS.sharedResources, resources);
      renderSharedResources();
      statusSaved();
    }
    if (action === "backup-settings-save") {
      var mirrorPath = document.getElementById("backup-mirror-path");
      var weeklySnapshots = document.getElementById("weekly-snapshots");
      save(KEYS.backupSettings, { path: mirrorPath ? mirrorPath.value.trim() : "", weekly: Boolean(weeklySnapshots && weeklySnapshots.checked) });
      statusSaved();
      toast("Backup preferences saved", "The reminder path and weekly snapshot preference were saved on this device.");
    }
    if (action === "sync-now") {
      var checkedAt = new Date().toLocaleString();
      save("giltech.syncLastCheck", checkedAt);
      renderSharedResources();
      toast("LAN sync unavailable", "No desktop host service is connected. Your records remain saved locally.", true);
    }
    if (action === "media-index-export") {
      var media = get(KEYS.sharedResources, []);
      var mediaUrl = URL.createObjectURL(new Blob([JSON.stringify(media, null, 2)], { type: "application/json" }));
      var mediaLink = document.createElement("a");
      mediaLink.href = mediaUrl; mediaLink.download = "giltech-shared-media-index.json"; mediaLink.click(); URL.revokeObjectURL(mediaUrl);
    }
    if (action === "client-reminder") {
      var reminderClient = target.dataset.client || "Client";
      openModal("Prepare debtor reminder", '<form><p>Prepare a follow-up for <strong>' + escapeHtml(reminderClient) + '</strong>.</p><div class="field"><label>Reminder message</label><textarea class="input" rows="4">Hello ' + escapeHtml(reminderClient) + ', please contact GILTECH Gfx Ent regarding your outstanding account balance.</textarea></div><p class="muted">This browser-only build does not send SMS or WhatsApp messages.</p><div class="form-actions"><button class="button button-primary" type="submit">Done</button></div></form>', function () { return true; });
    }
    if (action === "archive-split") exportLocalData("archive");
    if (action === "backup-now") { closeSystemMenu(false); exportLocalData("backup"); localStorage.setItem("giltech.backupAt", String(Date.now() + 15 * 60 * 1000)); updateBackup(); }
  });
  document.addEventListener("input", function (event) {
    if (event.target.id === "jobs-search") renderJobs();
    if (event.target.id === "staff-search") renderStaff();
    if (event.target.id === "clients-search") renderClients();
    if (event.target.id === "inventory-search") renderInventory();
    if (event.target.id === "shared-search") renderSharedResources();
    if (event.target.matches("[data-override]")) calculateBalanceSheet();
  });
  document.addEventListener("change", function (event) {
    if (event.target.id === "jobs-month") renderJobs();
    if (event.target.id === "inventory-category-filter") renderInventory();
    if (event.target.matches("[data-override]")) calculateBalanceSheet();
    if (event.target.id === "sync-role") { save(KEYS.role, event.target.value); renderSharedResources(); toast("Sync role updated", "Role preference saved on this device."); }
    if (event.target.id === "payroll-month") renderStatements();
    if (event.target.dataset.payroll) {
      var currentMonth = document.getElementById("payroll-month").value;
      var payments = get(KEYS.payroll, []);
      var paymentIndex = payments.findIndex(function (entry) { return entry.employeeId === event.target.dataset.payroll && entry.month === currentMonth; });
      if (event.target.checked && paymentIndex < 0) payments.push({ employeeId: event.target.dataset.payroll, month: currentMonth, paid: true });
      if (!event.target.checked && paymentIndex >= 0) payments.splice(paymentIndex, 1);
      save(KEYS.payroll, payments);
      renderStatements();
      statusSaved();
    }
    if (event.target.matches("[data-accounting]")) {
      var values = get(KEYS.accounting, {});
      values[event.target.dataset.accounting] = event.target.type === "number" ? Number(event.target.value) || 0 : event.target.value;
      save(KEYS.accounting, values);
      renderStatements();
      statusSaved();
    }
    if (event.target.id === "include-payroll" || event.target.id === "track-paid-staff" || event.target.id === "accrue-unpaid" || event.target.id === "ssnit-remitted" || event.target.id === "auto-stock-value") {
      var accounting = get(KEYS.accounting, {});
      var controlKeys = { "include-payroll": "includePayroll", "track-paid-staff": "trackPaidStaff", "accrue-unpaid": "accrueUnpaid", "ssnit-remitted": "ssnitRemitted", "auto-stock-value": "autoStock" };
      accounting[controlKeys[event.target.id]] = event.target.checked;
      save(KEYS.accounting, accounting);
      renderStatements();
    }
    if (event.target.id === "shared-resource-input" && event.target.files) {
      var savedResources = get(KEYS.sharedResources, []);
      Array.prototype.forEach.call(event.target.files, function (file) {
        savedResources.unshift({ id: "FILE-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7), name: file.name, size: file.size, type: file.type || "File", date: new Date().toISOString().slice(0, 10) });
      });
      save(KEYS.sharedResources, savedResources);
      renderSharedResources();
      event.target.value = "";
      statusSaved();
      toast("File references added", "Names and file details are saved locally; the files are not copied or synchronized to other PCs.");
    }
  });
  document.addEventListener("click", function (event) {
    var deadline = event.target.closest("[data-deadline-filter]");
    if (deadline) {
      deadlineFilter = deadline.dataset.deadlineFilter;
      document.querySelectorAll(".deadline-filter").forEach(function (button) { button.classList.toggle("active", button === deadline); });
      renderJobs();
    }
    var tab = event.target.closest(".tab-button");
    if (tab) {
      var siblings = tab.parentElement.querySelectorAll(".tab-button");
      siblings.forEach(function (button) { button.classList.toggle("active", button === tab); button.setAttribute("aria-selected", button === tab ? "true" : "false"); });
      renderJobs();
      if (tab.dataset.financeTab) document.querySelectorAll("[data-finance-panel]").forEach(function (panel) { panel.hidden = panel.dataset.financePanel !== tab.dataset.financeTab; });
      if (tab.dataset.clientTab) document.querySelectorAll("[data-client-panel]").forEach(function (panel) { panel.hidden = panel.dataset.clientPanel !== tab.dataset.clientTab; });
      if (tab.dataset.inventoryTab) document.querySelectorAll("[data-inventory-panel]").forEach(function (panel) { panel.hidden = panel.dataset.inventoryPanel !== tab.dataset.inventoryTab; });
      if (tab.dataset.statement) renderStatements();
    }
  });
  function jumpToJobs() {
    if (page !== "jobs") { sessionStorage.setItem("giltech.focusJobsSearch", "1"); window.location.href = "jobs.html"; return; }
    var search = document.getElementById("jobs-search"); if (search) { search.focus(); search.select(); }
  }
  document.addEventListener("keydown", function (event) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); jumpToJobs(); }
    var menuItem = event.target.closest(".system-dropdown [role=\"menuitem\"]");
    if (menuItem && (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Home" || event.key === "End")) {
      var menuItems = Array.prototype.slice.call(document.querySelectorAll(".system-dropdown [role=\"menuitem\"]"));
      var menuIndex = menuItems.indexOf(menuItem);
      if (event.key === "Home") menuIndex = 0;
      else if (event.key === "End") menuIndex = menuItems.length - 1;
      else menuIndex = (menuIndex + (event.key === "ArrowDown" ? 1 : menuItems.length - 1)) % menuItems.length;
      event.preventDefault();
      menuItems[menuIndex].focus();
    }
    if (event.key === "Escape") {
      document.getElementById("overlay-root").innerHTML = "";
      document.documentElement.classList.remove("mobile-nav-open");
      var navigationToggle = document.querySelector('[data-action="sidebar"]');
      if (navigationToggle) navigationToggle.setAttribute("aria-expanded", "false");
      var systemTrigger = document.querySelector(".system-menu-trigger");
      if (systemTrigger && systemTrigger.getAttribute("aria-expanded") === "true") closeSystemMenu(true);
    }
  });
  document.documentElement.classList.toggle("dark", localStorage.getItem("giltech.theme") === "dark");
  document.documentElement.classList.toggle("collapsed", localStorage.getItem("giltech.sidebar") === "collapsed");
  var sidebarToggle = document.querySelector('[data-action="sidebar"]');
  if (sidebarToggle) {
    var mobileNavigation = window.matchMedia("(max-width: 760px)").matches;
    var navigationExpanded = mobileNavigation
      ? document.documentElement.classList.contains("mobile-nav-open")
      : !document.documentElement.classList.contains("collapsed");
    sidebarToggle.setAttribute("aria-expanded", navigationExpanded ? "true" : "false");
  }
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
  var roleSelect = document.getElementById("sync-role");
  if (roleSelect) {
    roleSelect.value = role;
    if (roleSelect.value !== role) roleSelect.value = "Standalone";
    renderSharedResources();
  }
  if (page === "inventory" && window.location.hash === "#maintenance") {
    var maintenanceTab = document.querySelector('[data-inventory-tab="maintenance"]');
    if (maintenanceTab) maintenanceTab.click();
  }
  if (page === "statements" && window.location.hash === "#payroll") {
    var payrollTab = document.querySelector('[data-statement="payroll"]');
    if (payrollTab) payrollTab.click();
  }
  if (page === "clients" && window.location.hash === "#debtors") {
    var debtorsTab = document.querySelector('[data-client-tab="debtors"]');
    if (debtorsTab) debtorsTab.click();
  }
  if (document.getElementById("archive-year")) document.getElementById("archive-year").textContent = "2025";
  if (page === "jobs") renderJobs();
  if (sessionStorage.getItem("giltech.focusJobsSearch") === "1" && page === "jobs") { sessionStorage.removeItem("giltech.focusJobsSearch"); window.setTimeout(function () { var input = document.getElementById("jobs-search"); if (input) input.focus(); }, 80); }
})();
