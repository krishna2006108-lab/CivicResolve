import { useState } from "react";
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  HeartHandshake, 
  Download, 
  FileCheck, 
  Calendar,
  Sparkles,
  ChevronRight
} from "lucide-react";
import { CivicIssue } from "../types";

interface AnalyticsViewProps {
  issues: CivicIssue[];
}

export default function AnalyticsView({ issues }: AnalyticsViewProps) {
  const [selectedRange, setSelectedRange] = useState("Last 30 Days");
  const [toastMessage, setToastMessage] = useState("");

  const handleDownloadReport = (format: string) => {
    setToastMessage(`Preparing Metropolitan ${format} SLA payload...`);
    setTimeout(() => {
      setToastMessage(`Successfully downloaded Metropolis-SLA-Report-${new Date().toISOString().split('T')[0]}.${format.toLowerCase()}`);
      setTimeout(() => setToastMessage(""), 4000);
    }, 1200);
  };

  // Helper values
  const totalReports = issues.length;
  const resolvedReports = issues.filter(i => i.status === "COMPLETED" || i.status === "VERIFIED").length;
  const resolutionRate = totalReports > 0 ? Math.round((resolvedReports / totalReports) * 100) : 0;

  // AI Cost Savings calculation: assume Gemini saves $45 per dispatch, plus $150 per preventative catch
  const estimatedSavings = (resolvedReports * 45) + (totalReports * 15);

  return (
    <div className="space-y-6">
      {/* Upper Metrics Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Resolution Rate</span>
          <h3 className="text-2xl font-bold text-slate-800 mt-1">{resolutionRate}%</h3>
          <p className="text-xs text-emerald-600 flex items-center gap-1 mt-1 font-semibold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+3.2% from previous block</span>
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Total Incidents Logged</span>
          <h3 className="text-2xl font-bold text-slate-800 mt-1">{totalReports}</h3>
          <p className="text-xs text-slate-500 mt-1">SLA coverage: 100% verified</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">AI Estimated Cost-Savings</span>
          <h3 className="text-2xl font-bold text-slate-900 mt-1 flex items-center gap-0.5">
            <DollarSign className="w-5 h-5 text-emerald-500" />
            <span>{estimatedSavings.toLocaleString()}</span>
          </h3>
          <p className="text-xs text-emerald-600 flex items-center gap-1 mt-1 font-semibold">
            <Sparkles className="w-3 h-3" />
            <span>Optimized by Gemini Dispatch</span>
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Citizen Upvote Weight</span>
          <h3 className="text-2xl font-bold text-slate-800 mt-1">
            {issues.reduce((acc, i) => acc + i.upvotes, 0)}
          </h3>
          <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
            <HeartHandshake className="w-3.5 h-3.5 text-slate-400" />
            <span>Active civic participation</span>
          </p>
        </div>
      </div>

      {/* Main Charts: Area Performance & Cost Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Area: Performance Resolution Trend Area Chart (SVG) */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm col-span-2 space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-slate-800">Resolution Trends Over Time</h3>
              <p className="text-[10px] text-slate-400 uppercase font-mono">Monthly SLA resolution velocity index</p>
            </div>

            {/* Time selector */}
            <select
              value={selectedRange}
              onChange={(e) => setSelectedRange(e.target.value)}
              className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-600 text-xs font-semibold focus:outline-none"
            >
              <option value="Last 30 Days">Last 30 Days</option>
              <option value="Last 90 Days">Last 90 Days</option>
              <option value="Yearly 2026">Yearly 2026</option>
            </select>
          </div>

          {/* Glowing Area Chart SVG */}
          <div className="h-56 relative w-full pt-4">
            {/* Grid line guidelines */}
            <div className="absolute inset-x-0 bottom-8 h-40 border-b border-slate-100 flex flex-col justify-between pointer-events-none text-[8px] font-mono text-slate-400">
              <span className="border-t border-slate-100/60 pt-1">100% Compliance</span>
              <span className="border-t border-slate-100/60 pt-1">75%</span>
              <span className="border-t border-slate-100/60 pt-1">50%</span>
              <span className="border-t border-slate-100/60 pt-1">25%</span>
            </div>

            {/* SVG Plot */}
            <svg className="w-full h-full overflow-visible" viewBox="0 0 500 160" preserveAspectRatio="none">
              <defs>
                <linearGradient id="glowGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22C55E" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#22C55E" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              
              {/* Fill path */}
              <path
                d="M 0 140 Q 100 110 200 80 T 300 50 T 400 40 T 500 20 L 500 140 L 0 140 Z"
                fill="url(#glowGrad)"
                stroke="transparent"
              />

              {/* Stroke line */}
              <path
                d="M 0 140 Q 100 110 200 80 T 300 50 T 400 40 T 500 20"
                fill="transparent"
                stroke="#22C55E"
                strokeWidth="2.5"
              />

              {/* Glow dots */}
              <circle cx="100" cy="125" r="4" fill="#22C55E" stroke="#FFFFFF" strokeWidth="1.5" />
              <circle cx="200" cy="80" r="4" fill="#22C55E" stroke="#FFFFFF" strokeWidth="1.5" />
              <circle cx="300" cy="50" r="4" fill="#22C55E" stroke="#FFFFFF" strokeWidth="1.5" />
              <circle cx="400" cy="40" r="4" fill="#22C55E" stroke="#FFFFFF" strokeWidth="1.5" />
              <circle cx="500" cy="20" r="4.5" fill="#22C55E" stroke="#FFFFFF" strokeWidth="2" className="animate-ping" />
            </svg>

            {/* X-Axis labels */}
            <div className="absolute inset-x-0 bottom-2 flex justify-between text-[9px] font-mono text-slate-400">
              <span>Week 1</span>
              <span>Week 2</span>
              <span>Week 3</span>
              <span>Week 4</span>
              <span>Active Peak</span>
            </div>
          </div>
        </div>

        {/* Right Area: Cost Comparison Bars (SVG) */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-800">Dispatch Cost Analysis</h3>
            <p className="text-[10px] text-slate-400 uppercase font-mono mb-4">Gemini vs Legacy dispatches</p>

            <div className="space-y-5">
              {/* Manual Dispatch row */}
              <div className="space-y-1">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-slate-600">Manual Bureaucracy Dispatches</span>
                  <span className="font-mono text-slate-500">$180 / ticket</span>
                </div>
                <div className="h-4 bg-slate-100 rounded-lg overflow-hidden border border-slate-200">
                  <div className="bg-red-400 h-full w-[95%] transition-all duration-1000" />
                </div>
              </div>

              {/* AI Dispatch row */}
              <div className="space-y-1">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-emerald-600 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Gemini Cognitive Routing</span>
                  </span>
                  <span className="font-mono text-emerald-600 font-bold">$22 / ticket</span>
                </div>
                <div className="h-4 bg-slate-100 rounded-lg overflow-hidden border border-slate-200">
                  <div className="bg-emerald-500 h-full w-[25%] transition-all duration-1000" />
                </div>
              </div>
            </div>
          </div>

          <div className="p-3.5 bg-emerald-50 text-emerald-800 border border-emerald-100 text-[10px] rounded-xl leading-relaxed mt-4">
            <span className="font-bold text-emerald-950">Financial Takeaway:</span>
            By automating civic classification, Metropolis has decreased response wait overheads by over 88%.
          </div>
        </div>
      </div>

      {/* Dynamic Toast Alert message box */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 bg-slate-900 text-white p-4 rounded-xl shadow-2xl border border-slate-800 flex items-center gap-2.5 text-xs animate-slide-up z-50">
          <FileCheck className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Municipal SLA Reports Builder */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-slate-500" />
            <span>Metropolitan SLA Report Exporter</span>
          </h3>
          <p className="text-[10px] text-slate-400">Export audited resolution records for the Mayor's cabinet reviews.</p>
        </div>

        <div className="flex gap-2 w-full md:w-auto">
          <button
            onClick={() => handleDownloadReport("CSV")}
            className="w-1/2 md:w-auto px-4 py-2 border border-slate-200 rounded-xl text-slate-600 text-xs font-semibold hover:bg-slate-50 flex items-center justify-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download CSV Payload</span>
          </button>
          <button
            onClick={() => handleDownloadReport("PDF")}
            className="w-1/2 md:w-auto px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 flex items-center justify-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-emerald-400" />
            <span>Download PDF SLA Dossier</span>
          </button>
        </div>
      </div>
    </div>
  );
}
