// UPDATED Financial Model Data & Content Constants
// Updated 2026-02-11 by Axis
// CHANGES: 29 one-acre tracts (was 14), 110 RV spots (was 14 RV + 75 tiny homes)
// NOTE: Some numbers are ESTIMATED and need Dane's confirmation (marked with // TODO)

export const FINANCIAL_DATA = {
  phase1: {
    title: "Phase 1: Infrastructure & Initial Sales",
    objective: "Develop infrastructure for 29 home tracts and 110 RV sites, begin sales and leasing, stabilize income",
    timeline: "12-18 months buildout + stabilization",
    investment: {
      infrastructure: 450000,   // TODO: Update based on new scope - roads, water, electric for 139 sites
      labor: 180000,            // TODO: Estimate - increased from 90K for larger scope
      rvPadDevelopment: 330000, // TODO: 110 RV pads at ~$3K each (grading, hookups, gravel)
      total: 960000             // TODO: Needs validation
    },
    revenue: {
      existingRV: 28200,        // 47 existing metered sites × $600/mo (from rv.csv data)
      newRVPads: 37800,         // 63 new RV pads × $600/mo (110 total - 47 existing)
      tractSales: 0,            // One-time, tracked separately
      monthlyTotal: 66000,      // Monthly recurring from all 110 RV sites
      annualTotal: 792000       // Annual RV lease revenue
    },
    tractSales: {
      totalTracts: 29,
      pricePerTract: 100000,    // TODO: Confirm pricing for 1-acre tracts
      totalSalesRevenue: 2900000
    }
  },
  phase2: {
    title: "Phase 2: Community Development & Amenities",
    objective: "Build shared agricultural spaces, community gardens, event areas, and sustainable infrastructure",
    timeline: "Ongoing after Phase 1 stabilization",
    amenities: {
      communityGardens: 50000,    // TODO: Estimate
      livestockInfrastructure: 35000,
      eventSpace: 75000,
      farmstand: 50000,
      totalAmenities: 210000
    },
    additionalRevenue: {
      events: 48000,           // Annual event revenue (from original model)
      farmstand: 24000,        // TODO: Estimate annual farmstand revenue
      annualTotal: 72000
    }
  },
  summary: {
    totalInvestment: 960000,    // TODO: Validate
    totalTractSales: 2900000,   // 29 × $100K
    annualRVRevenue: 792000,    // 110 × $600 × 12
    annualEventsRevenue: 72000,
    totalAnnualRecurring: 864000, // RV + events/farm
    roi: 302,                   // TODO: Recalculate - (total returns / investment)
    cashOnCash: 90,             // TODO: Recalculate
    dscr: 3.2,                  // TODO: Recalculate based on new debt structure
    annualNetCashFlow: 650000,  // TODO: Estimate - needs expense model
    netEquity: 3500000          // TODO: Based on stabilized value
  }
};

export const SITE_CONTENT = {
  address: "17349 FM 3353, San Marcos, TX",
  email: "hello@homesteadsmtx.com",
  phone: "5127577934",
  features: [
    { title: "1-Acre Home Tracts", desc: "29 improved tracts with water, septic, and electric. Full ownership — build your homestead." },
    { title: "RV Sites", desc: "110 full-hookup RV sites. Monthly and long-term lease options starting at $600/mo." },
    { title: "Community Living", desc: "Shared gardens, livestock areas, event spaces, and farmstand. Sustainable living, done together." }
  ]
};

// KEY DIFFERENCES FROM OLD MODEL:
// OLD: 14 homestead lots + 50 tiny homes (2 phases) + 20 STR units + 14 RV pads
//   - $4.6M one-time sales + $763K/yr recurring
//   - $509K total investment (Phase 1 only)
//   - 390% ROI
//
// NEW: 29 one-acre tracts + 110 RV spots
//   - $2.9M tract sales + $864K/yr recurring
//   - ~$960K total investment (estimated)
//   - ~302% ROI (estimated)
//
// ADVANTAGES OF NEW MODEL:
// - Lower upfront cost (no tiny home manufacturing at $84K/unit)
// - Higher recurring revenue ($864K vs $763K)
// - Simpler operations (no STR management)
// - Leverages existing 47 metered sites
// - More predictable income (monthly leases vs tiny home sales)
