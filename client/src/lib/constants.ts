
// Financial Model Data & Content Constants

export const FINANCIAL_DATA = {
  phase1: {
    title: "Phase 1: Home Pads & Refinance",
    objective: "Deploy 14 homes + 14 RV pads, stabilize income, refinance at $3.5M, extract capital",
    timeline: "18 weeks buildout + 4-6 weeks stabilization",
    investment: {
      infrastructure: 69093,
      labor: 90000,
      homes: 350000,
      total: 509093
    },
    revenue: {
      existing: 2800,
      newHomes: 16800,
      rvPads: 9100,
      monthlyTotal: 28700,
      annualTotal: 344400
    },
    refinance: {
      valuation: 3500000,
      newLoan: 2625000,
      netCashToPhase2: 637157
    }
  },
  phase2: {
    title: "Phase 2: Tiny Home Community",
    objective: "Build and sell 75 tiny homes, collect ongoing pad lease revenue",
    timeline: "24-36 months rolling construction",
    unitEconomics: {
      manufacturingCost: 33915,
      salePrice: 99500,
      profitPerSale: 65585,
      padLeaseAnnual: 7200
    },
    totalReturns: {
      totalSales: 7462500,
      netProfitSales: 2174693,
      annualRecurring: 540000
    }
  },
  summary: {
    totalInvestment: 509093,
    roi: 390, // percent
    cashOnCash: 108, // percent
    dscr: 3.62,
    netEquity: 2495175,
    annualNetCashFlow: 549844
  }
};

export const SITE_CONTENT = {
  address: "17349 FM 3353, San Marcos, TX",
  email: "hello@homesteadsmtx.com",
  phone: "5127577934",
  features: [
    { title: "1-Acre Home Sites", desc: "Improved lots with water, septic, and electric in place. Full ownership." },
    { title: "Tiny Homes", desc: "399 sq ft manufactured homes. Purchase at $99,500. Land lease $600/mo." },
    { title: "RV Sites", desc: "Full-hookup pads available. Monthly and long-term lease options." }
  ]
};
