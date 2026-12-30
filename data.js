window.GiltechSeed = {
  jobs: [
    { id: "JOB-1794691002428", client: "POSTERS GUYS", service: "A2 Posters", qty: 100, total: 1450, paid: 1000, status: "In Production", date: "2026-11-16", due: "2026-11-20" },
    { id: "JOB-1794691002381", client: "NANA AKUA", service: "Embroidery — Polo shirts", qty: 24, total: 960, paid: 600, status: "Ready for Pickup", date: "2026-11-15", due: "2026-11-22" },
    { id: "JOB-1794691002216", client: "KUMASI TECH HUB", service: "Business cards", qty: 500, total: 780, paid: 780, status: "In Production", date: "2026-11-14", due: "2026-11-24" },
    { id: "JOB-1794691002104", client: "AMA SERWAA", service: "Branded T-shirts", qty: 12, total: 540, paid: 200, status: "Awaiting Artwork", date: "2026-11-12", due: "2026-11-26" },
    { id: "JOB-1794691001907", client: "GILBERT MENSAH", service: "A3 Flyers", qty: 250, total: 420, paid: 420, status: "Completed", date: "2026-11-10", due: "2026-11-18" },
    { id: "JOB-1794691001763", client: "ROYAL EVENTS", service: "Event banners", qty: 4, total: 680, paid: 300, status: "Proforma", date: "2026-11-08", due: "2026-11-21" }
  ],
  inventory: [
    { id: "STK-001", code: "PAP-A2-GLOSS", name: "A2 Gloss Paper", category: "Substrates & Vinyl", quantity: 240, unit: "Sheet", reorderAt: 50, unitCost: 4.5 },
    { id: "STK-002", code: "PAP-A4-BOND", name: "A4 Bond Paper (ream)", category: "Paper", quantity: 18, unit: "Ream", reorderAt: 20, unitCost: 48 },
    { id: "STK-003", code: "GAR-POLO-WHT", name: "White Polo Shirt", category: "Garments", quantity: 36, unit: "Piece", reorderAt: 12, unitCost: 38 },
    { id: "STK-004", code: "EMB-THREAD-BLK", name: "Embroidery Thread — Black", category: "Embroidery Consumables", quantity: 14, unit: "Cone", reorderAt: 5, unitCost: 22 },
    { id: "STK-005", code: "INK-ECO-L", name: "Eco-solvent Ink (L)", category: "Ink & Toner", quantity: 8, unit: "Litre", reorderAt: 10, unitCost: 115 },
    { id: "STK-006", code: "VINYL-ROLL", name: "Vinyl Roll (m)", category: "Substrates & Vinyl", quantity: 72, unit: "Roll", reorderAt: 15, unitCost: 16.5 },
    { id: "STK-007", code: "EMB-BACKING", name: "Embroidery Backing Roll", category: "Embroidery Consumables", quantity: 25, unit: "Roll", reorderAt: 5, unitCost: 39 },
    { id: "STK-008", code: "SUB-MUG-WHT", name: "Sublimation Blank Mugs", category: "Sublimation", quantity: 30, unit: "Piece", reorderAt: 10, unitCost: 51 }
  ],
  clients: [
    { name: "POSTERS GUYS", tier: "VIP", contact: "+233 24 555 0184", orders: 18, paid: 12480, balance: 950, visit: "20 Nov 2026" },
    { name: "KUMASI TECH HUB", tier: "VIP", contact: "+233 20 901 3321", orders: 12, paid: 8960, balance: 0, visit: "18 Nov 2026" },
    { name: "NANA AKUA", tier: "Regular", contact: "+233 54 210 7643", orders: 8, paid: 4320, balance: 630, visit: "19 Nov 2026" },
    { name: "AMA SERWAA", tier: "Regular", contact: "+233 27 440 8291", orders: 6, paid: 2880, balance: 0, visit: "17 Nov 2026" },
    { name: "ROYAL EVENTS", tier: "Standard", contact: "+233 50 775 0920", orders: 3, paid: 2150, balance: 0, visit: "14 Nov 2026" },
  ],
  income: [
    { id: "INC-201", description: "Instant A3 Colour Lamination & Spiral Binding (18 copies)", category: "Spiral / Comb Binding & Lamination", amount: 210, date: "2026-11-11", method: "Cash" },
    { id: "INC-202", description: "Scanning and document formatting", category: "Scanning & Document Formatting", amount: 95, date: "2026-11-12", method: "Mobile Money" }
  ],
  staff: [
    { id: "STF-01", title: "Mr.", surname: "Ofori", firstName: "Samuel", otherNames: "", gender: "Male", birthDate: "1994-05-12", maritalStatus: "Single", phone: "0240000000", address: "Accra, Ghana", emergency: "", guarantor: "", designation: "Acting Studio & Production Manager", grade: "Grade B1 / Step 1", employmentStatus: "On 3-Month Probation", appointmentDate: "2026-12-29", ghanaCard: "GHA-894310-4", ssnit: "C0192837465", nhis: "NHIS-44901283", gratin: "", voterLicense: "", payMode: "Mobile Money", mobileProvider: "MTN MoMo", mobileNumber: "0240000000", registeredName: "Samuel Ofori", bankName: "", bankAccount: "", basic: 1800, commission: 130, allowance: 120, paye: 20, otherDeductions: 0 },
    { id: "STF-02", title: "Mr.", surname: "Asante", firstName: "Kofi", otherNames: "", gender: "Male", birthDate: "1991-08-03", maritalStatus: "Single", phone: "0200000000", address: "Accra, Ghana", emergency: "", guarantor: "", designation: "Lead Machine Operator", grade: "Grade B2 / Step 2", employmentStatus: "On 3-Month Probation", appointmentDate: "2026-12-29", ghanaCard: "GHA-710293847-1", ssnit: "C0293847561", nhis: "NHIS-55019283", gratin: "", voterLicense: "", payMode: "Bank Account", mobileProvider: "", mobileNumber: "", registeredName: "Kofi Asante", bankName: "GCB Bank", bankAccount: "0000000000", basic: 1300, commission: 100, allowance: 125, paye: 0, otherDeductions: 0 },
    { id: "STF-03", title: "Miss", surname: "Nyarko", firstName: "Akosua", otherNames: "", gender: "Female", birthDate: "1998-02-16", maritalStatus: "Single", phone: "0500000000", address: "Accra, Ghana", emergency: "", guarantor: "", designation: "Quality Control & Front Desk Cashier", grade: "Grade C1 / Step 1", employmentStatus: "On 3-Month Probation", appointmentDate: "2026-12-29", ghanaCard: "GHA-618293001-2", ssnit: "C0819203441", nhis: "NHIS-31094822", gratin: "", voterLicense: "", payMode: "Mobile Money", mobileProvider: "MTN MoMo", mobileNumber: "0500000000", registeredName: "Akosua Nyarko", bankName: "", bankAccount: "", basic: 800, commission: 0, allowance: 184, paye: 0, otherDeductions: 0 }
  ],
  maintenance: [
    { machine: "Digital Production Printer", serviceDate: "2026-12-18", nextService: "2027-01-18", status: "Due Soon" },
    { machine: "Large Format Printer", serviceDate: "2026-12-10", nextService: "2027-01-10", status: "Due Soon" },
    { machine: "Embroidery Machine", serviceDate: "2026-12-01", nextService: "2027-01-01", status: "Overdue" },
    { machine: "Lamination Machine", serviceDate: "2026-12-22", nextService: "2027-01-22", status: "Due Soon" }
  ],
  analytics: [
    { service: "Offset, Booklets & Funeral Brochures", orders: 1, revenue: 4500, cost: 2350 },
    { service: "DTF, T-Shirt & Apparel Branding", orders: 1, revenue: 3400, cost: 2040 },
    { service: "Spiral / Comb Binding & Lamination", orders: 1, revenue: 210, cost: 52.5 },
    { service: "Large Format / Banner & SAV", orders: 1, revenue: 200, cost: 102 },
    { service: "Scanning & Document Formatting", orders: 1, revenue: 165, cost: 41.25 },
    { service: "Digital Printing", orders: 1, revenue: 100, cost: 60 },
    { service: "Passport Pictures & ID Cards", orders: 1, revenue: 95, cost: 23.75 },
    { service: "Offset Printing", orders: 1, revenue: 10, cost: 5.1 }
  ]
};
