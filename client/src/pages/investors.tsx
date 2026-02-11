
import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Section, RopeDivider } from "@/components/Section";
import { FINANCIAL_DATA } from "@/lib/constants";
import { Lock, Unlock, Download, ChevronRight, TrendingUp, DollarSign, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import financialsPdf from "@assets/Financials_1765153127669.pdf";

export default function InvestorsPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <Layout>
      <div className="min-h-screen bg-[#F5F1ED] pt-12">
        <AnimatePresence mode="wait">
          {!isAuthenticated ? (
            <LoginForm onSuccess={() => setIsAuthenticated(true)} />
          ) : (
            <Dashboard />
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
}

function LoginForm({ onSuccess }: { onSuccess: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.toLowerCase() === "homestead" && password === "smtx2026") {
      onSuccess();
      toast({
        title: "Access Granted",
        description: "Welcome to the Homestead Investor Portal.",
      });
    } else {
      toast({
        variant: "destructive",
        title: "Access Denied",
        description: "Invalid credentials. Please try again.",
      });
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-md mx-auto mt-20 px-4"
    >
      <div className="bg-white p-8 border-2 border-primary/30 shadow-xl vintage-shadow">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
            <Lock size={32} />
          </div>
          <h2 className="text-3xl font-display mb-2">Investor Portal</h2>
          <p className="text-muted-foreground font-sans">Authorized Access Only</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block font-heading text-sm text-foreground/70 mb-2 tracking-wider">Username</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-[#F5F1ED] border border-primary/20 p-3 font-sans focus:outline-none focus:border-primary transition-colors"
              placeholder="Enter username"
            />
          </div>
          <div>
            <label className="block font-heading text-sm text-foreground/70 mb-2 tracking-wider">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#F5F1ED] border border-primary/20 p-3 font-sans focus:outline-none focus:border-primary transition-colors"
              placeholder="Enter password"
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-primary text-white font-heading text-xl py-3 hover:bg-primary/90 transition-colors tracking-widest"
          >
            Enter Portal
          </button>
        </form>
      </div>
    </motion.div>
  );
}

function Dashboard() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container mx-auto px-4 pb-20"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b-2 border-primary/20 pb-6 gap-4">
        <div>
          <span className="font-heading text-primary tracking-widest text-sm mb-2 block">Confidential Information</span>
          <h1 className="text-4xl md:text-5xl">Development Model</h1>
        </div>
        <a 
          href={financialsPdf}
          download="Homestead_San_Marcos_Financials.pdf"
          className="inline-flex items-center gap-2 text-blue-600 underline underline-offset-4 px-1 py-1 font-heading text-xs tracking-[0.22em] uppercase hover:text-blue-700 transition-colors"
          data-testid="button-download-financials"
        >
          <Download size={16} /> Download extended financials
        </a>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        <MetricCard label="Total Investment" value={`$${FINANCIAL_DATA.summary.totalInvestment.toLocaleString()}`} icon={DollarSign} />
        <MetricCard label="Project ROI" value={`${FINANCIAL_DATA.summary.roi}%`} icon={TrendingUp} />
        <MetricCard label="Annual Cash Flow" value={`$${FINANCIAL_DATA.summary.annualNetCashFlow.toLocaleString()}`} icon={DollarSign} />
        <MetricCard label="Net Equity (Yr 3)" value={`$${FINANCIAL_DATA.summary.netEquity.toLocaleString()}`} icon={TrendingUp} />
      </div>

      {/* Phase 1 */}
      <div className="bg-white border border-primary/20 p-8 mb-12 vintage-shadow">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-10 h-10 bg-primary/10 flex items-center justify-center text-primary rounded-full font-heading text-xl">1</div>
          <h2 className="text-3xl">{FINANCIAL_DATA.phase1.title}</h2>
        </div>
        <p className="text-lg text-muted-foreground font-sans mb-8">{FINANCIAL_DATA.phase1.objective}</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="font-heading text-xl mb-4 text-primary">Development Costs</h3>
            <Table 
              rows={[
                { label: "Infrastructure Materials", value: FINANCIAL_DATA.phase1.investment.infrastructure },
                { label: "Labor & Operations", value: FINANCIAL_DATA.phase1.investment.labor },
                { label: "Home Acquisition", value: FINANCIAL_DATA.phase1.investment.homes },
                { label: "Total Phase 1", value: FINANCIAL_DATA.phase1.investment.total, bold: true },
              ]}
            />
          </div>
          <div>
            <h3 className="font-heading text-xl mb-4 text-primary">Stabilized Revenue</h3>
            <Table 
              rows={[
                { label: "Existing Homes", value: FINANCIAL_DATA.phase1.revenue.existing },
                { label: "New Home Sites (14)", value: FINANCIAL_DATA.phase1.revenue.newHomes },
                { label: "RV Pads (14)", value: FINANCIAL_DATA.phase1.revenue.rvPads },
                { label: "Annual Total", value: FINANCIAL_DATA.phase1.revenue.annualTotal, bold: true },
              ]}
            />
          </div>
        </div>
      </div>

      {/* Phase 2 */}
      <div className="bg-[#5C4A3A] text-[#E8D5C4] border border-[#E8D5C4]/20 p-8 mb-12 vintage-shadow relative overflow-hidden">
        {/* Texture overlay for dark card */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-10 bg-[#E8D5C4]/20 flex items-center justify-center text-[#E8D5C4] rounded-full font-heading text-xl">2</div>
            <h2 className="text-3xl text-white">{FINANCIAL_DATA.phase2.title}</h2>
          </div>
          <p className="text-lg text-white/70 font-sans mb-8">{FINANCIAL_DATA.phase2.objective}</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#E8D5C4]/10 p-6 rounded-sm backdrop-blur-sm">
              <h4 className="font-heading text-sm tracking-widest mb-2 opacity-70">Unit Profit</h4>
              <p className="font-display text-4xl">${FINANCIAL_DATA.phase2.unitEconomics.profitPerSale.toLocaleString()}</p>
              <p className="text-sm mt-2 opacity-60">Per Tiny Home Sale</p>
            </div>
            <div className="bg-[#E8D5C4]/10 p-6 rounded-sm backdrop-blur-sm">
              <h4 className="font-heading text-sm tracking-widest mb-2 opacity-70">Total Sales Profit</h4>
              <p className="font-display text-4xl">${(FINANCIAL_DATA.phase2.totalReturns.netProfitSales / 1000000).toFixed(2)}M</p>
              <p className="text-sm mt-2 opacity-60">From 75 Units</p>
            </div>
            <div className="bg-[#E8D5C4]/10 p-6 rounded-sm backdrop-blur-sm">
              <h4 className="font-heading text-sm tracking-widest mb-2 opacity-70">Recurring Revenue</h4>
              <p className="font-display text-4xl">${(FINANCIAL_DATA.phase2.totalReturns.annualRecurring / 1000).toFixed(0)}k</p>
              <p className="text-sm mt-2 opacity-60">Annual Pad Leases</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pro Forma */}
      <div className="bg-white border border-primary/20 p-8 vintage-shadow">
        <h2 className="text-3xl mb-8">5-Year Cash Flow Projection</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans">
            <thead className="border-b-2 border-primary/20 font-heading text-primary">
              <tr>
                <th className="py-4 pl-4">Year</th>
                <th className="py-4">Gross Revenue</th>
                <th className="py-4">NOI</th>
                <th className="py-4">Net Cash Flow</th>
                <th className="py-4 pr-4">Cumulative</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary/10">
              <tr className="hover:bg-primary/5 transition-colors">
                <td className="py-4 pl-4 font-bold">Year 1</td>
                <td className="py-4">$442,200</td>
                <td className="py-4">$379,700</td>
                <td className="py-4 text-green-700 font-bold">$274,922</td>
                <td className="py-4 pr-4 text-muted-foreground">$274,922</td>
              </tr>
              <tr className="hover:bg-primary/5 transition-colors">
                <td className="py-4 pl-4 font-bold">Year 2</td>
                <td className="py-4">$663,300</td>
                <td className="py-4">$569,550</td>
                <td className="py-4 text-green-700 font-bold">$359,994</td>
                <td className="py-4 pr-4 text-muted-foreground">$634,916</td>
              </tr>
              <tr className="hover:bg-primary/5 transition-colors">
                <td className="py-4 pl-4 font-bold">Year 3</td>
                <td className="py-4">$884,400</td>
                <td className="py-4">$759,400</td>
                <td className="py-4 text-green-700 font-bold">$549,844</td>
                <td className="py-4 pr-4 text-muted-foreground">$1,184,760</td>
              </tr>
              <tr className="hover:bg-primary/5 transition-colors">
                <td className="py-4 pl-4 font-bold">Year 4</td>
                <td className="py-4">$884,400</td>
                <td className="py-4">$759,400</td>
                <td className="py-4 text-green-700 font-bold">$549,844</td>
                <td className="py-4 pr-4 text-muted-foreground">$1,734,604</td>
              </tr>
              <tr className="hover:bg-primary/5 transition-colors">
                <td className="py-4 pl-4 font-bold">Year 5</td>
                <td className="py-4">$884,400</td>
                <td className="py-4">$759,400</td>
                <td className="py-4 text-green-700 font-bold">$549,844</td>
                <td className="py-4 pr-4 text-muted-foreground">$2,284,448</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

function MetricCard({ label, value, icon: Icon }: { label: string, value: string, icon: any }) {
  return (
    <div className="bg-white p-6 border border-primary/20 flex items-start justify-between vintage-shadow">
      <div>
        <p className="font-heading text-sm text-muted-foreground tracking-widest mb-1">{label}</p>
        <p className="font-display text-3xl text-primary">{value}</p>
      </div>
      <div className="bg-primary/5 p-2 rounded-full text-primary">
        <Icon size={20} />
      </div>
    </div>
  );
}

function Table({ rows }: { rows: { label: string, value: number, bold?: boolean }[] }) {
  return (
    <div className="space-y-3 font-sans">
      {rows.map((row, i) => (
        <div key={i} className={`flex justify-between items-center py-2 border-b border-dashed border-primary/20 ${row.bold ? 'font-bold text-foreground text-lg mt-4 border-solid border-primary' : 'text-muted-foreground'}`}>
          <span>{row.label}</span>
          <span>${row.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
}
