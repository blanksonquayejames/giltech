window.GiltechSeed = {
  jobs: [
    { id: "JOB-1794691002428", client: "POSTERS GUYS", service: "A2 Posters", qty: 100, total: 1450, paid: 1000, status: "In Production", date: "2025-02-20", due: "2025-02-26" },
    { id: "JOB-1794691002381", client: "NANA AKUA", service: "Embroidery — Polo shirts", qty: 24, total: 960, paid: 600, status: "Ready for Pickup", date: "2025-02-19", due: "2025-02-24" },
    { id: "JOB-1794691002216", client: "KUMASI TECH HUB", service: "Business cards", qty: 500, total: 780, paid: 780, status: "In Production", date: "2025-02-18", due: "2025-02-25" },
    { id: "JOB-1794691002104", client: "AMA SERWAA", service: "Branded T-shirts", qty: 12, total: 540, paid: 200, status: "Awaiting Artwork", date: "2025-02-17", due: "2025-02-27" },
    { id: "JOB-1794691001907", client: "GILBERT MENSAH", service: "A3 Flyers", qty: 250, total: 420, paid: 420, status: "In Production", date: "2025-02-15", due: "2025-02-23" },
    { id: "JOB-1794691001763", client: "ROYAL EVENTS", service: "Event banners", qty: 4, total: 680, paid: 300, status: "Ready for Pickup", date: "2025-02-14", due: "2025-02-21" }
  ],
  inventory: [
    { id: "STK-001", name: "A2 Gloss Paper", category: "Paper", quantity: 240, reorderAt: 50, unitCost: 4.5 },
    { id: "STK-002", name: "A4 Bond Paper (ream)", category: "Paper", quantity: 18, reorderAt: 20, unitCost: 48 },
    { id: "STK-003", name: "White Polo Shirt", category: "Garments", quantity: 36, reorderAt: 12, unitCost: 38 },
    { id: "STK-004", name: "Embroidery Thread — Black", category: "Embroidery", quantity: 14, reorderAt: 5, unitCost: 22 },
    { id: "STK-005", name: "Eco-solvent Ink (L)", category: "Ink & Toner", quantity: 8, reorderAt: 10, unitCost: 115 },
    { id: "STK-006", name: "Vinyl Roll (m)", category: "Signage", quantity: 72, reorderAt: 15, unitCost: 16.5 }
  ],
  clients: [
    { name: "POSTERS GUYS", tier: "VIP", contact: "+233 24 555 0184", orders: 18, paid: 12480, balance: 950, visit: "20 Feb 2025" },
    { name: "KUMASI TECH HUB", tier: "VIP", contact: "+233 20 901 3321", orders: 12, paid: 8960, balance: 0, visit: "18 Feb 2025" },
    { name: "NANA AKUA", tier: "Regular", contact: "+233 54 210 7643", orders: 8, paid: 4320, balance: 630, visit: "19 Feb 2025" },
    { name: "AMA SERWAA", tier: "Regular", contact: "+233 27 440 8291", orders: 6, paid: 2880, balance: 0, visit: "17 Feb 2025" },
    { name: "ROYAL EVENTS", tier: "Standard", contact: "+233 50 775 0920", orders: 3, paid: 2150, balance: 0, visit: "14 Feb 2025" },
    { name: "WALK-IN CUSTOMER", tier: "Walk-in", contact: "—", orders: 1, paid: 85, balance: 0, visit: "12 Feb 2025" }
  ],
  income: [
    { id: "INC-201", description: "Walk-in photocopy & print", category: "Printing", amount: 185, date: "2025-02-20", method: "Cash" },
    { id: "INC-202", description: "Lamination and binding", category: "Finishing", amount: 120, date: "2025-02-20", method: "Mobile Money" }
  ],
  analytics: [
    { service: "Commercial Printing", orders: 42, revenue: 4280, cost: 1320 },
    { service: "Embroidery", orders: 18, revenue: 1860, cost: 740 },
    { service: "Large Format & Signage", orders: 11, revenue: 1480, cost: 510 },
    { service: "Finishing & Binding", orders: 36, revenue: 720, cost: 245 },
    { service: "Design Services", orders: 9, revenue: 340, cost: 55 }
  ]
};
