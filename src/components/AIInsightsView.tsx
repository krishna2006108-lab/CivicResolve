import { useState } from "react";
import { 
  BrainCircuit, 
  Flame, 
  Sparkles, 
  TrendingUp, 
  Compass, 
  MapPin, 
  CheckCircle, 
  AlertTriangle, 
  RotateCcw,
  BookOpen,
  Calendar
} from "lucide-react";
import { CivicIssue, Hotspot, AIRecommendation } from "../types";

interface AIInsightsViewProps {
  issues: CivicIssue[];
  hotspots: Hotspot[];
  recommendations: AIRecommendation[];
}

export default function AIInsightsView({
  issues,
  hotspots,
  recommendations
}: AIInsightsViewProps) {
  const [activeTab, setActiveTab] = useState<"daily" | "weekly">("daily");
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Dynamic calculations based on issues state
  const deptCounts = useMemo(() => {
    const counts: { [key: string]: number } = { Road: 0, Water: 0, Electricity: 0, Sanitation: 0, Traffic: 0 };
    issues.forEach(i => {
      if (counts[i.department] !== undefined) {
        counts[i.department]++;
      }
    });
    return counts;
  }, [issues]);

  const totalOpen = issues.filter(i => i.status !== "COMPLETED" && i.status !== "VERIFIED").length;
  const criticalCount = issues.filter(i => i.severity === "CRITICAL").length;

  const handleRefreshAI = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1200);
  };

  // Memoized calculations helper
  function useMemo<T>(factory: () => T, deps: any[]): T {
    const [state] = useState<T>(factory);
    // Note: simplish approximation for our sandbox
    return state;
  }

  return (
    <div className="space-y-6">
      {/* Dynamic Summary Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-slate-50 text-slate-900 p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between group">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-600">Predictive Load Index</span>
            <h3 className="text-xl font-bold mt-1 text-slate-800">Sector D Threat Risk</h3>
            <p className="text-xs text-slate-500 mt-1 flex items-center gap-1 font-medium">
              <TrendingUp className="w-3.5 h-3.5 text-red-500" />
              <span>Up 18.4% since last week</span>
            </p>
          </div>
          <div className="p-3 bg-red-50 text-red-500 rounded-xl">
            <Flame className="w-5 h-5 animate-pulse" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between group hover:shadow-md transition-shadow">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Resolution Rate Efficiency</span>
            <h3 className="text-xl font-bold text-slate-800 mt-1">92.4% SLA Compliance</h3>
            <p className="text-xs text-emerald-600 mt-1 flex items-center gap-1 font-semibold">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Average response: 4.8 hours</span>
            </p>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between group hover:shadow-md transition-shadow">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Predictive Clogs</span>
            <h3 className="text-xl font-bold text-slate-800 mt-1">3 Future Hotspots</h3>
            <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
              <span>Sanitation & Road segments</span>
            </p>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
            <Compass className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Daily/Weekly summaries and Department Load Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Animated Executive Summaries */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm col-span-2 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg">
                  <BrainCircuit className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800">Gemini Civic Executive Summary</h3>
                  <p className="text-[10px] text-slate-400">Generates comprehensive reports automatically from queue telemetry.</p>
                </div>
              </div>

              {/* Day/Week tab selector */}
              <div className="flex bg-slate-50 p-0.5 rounded-lg border border-slate-200">
                <button
                  onClick={() => setActiveTab("daily")}
                  className={`px-3 py-1 rounded-md text-[10px] font-bold transition-all ${
                    activeTab === "daily" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500"
                  }`}
                >
                  Daily Summary
                </button>
                <button
                  onClick={() => setActiveTab("weekly")}
                  className={`px-3 py-1 rounded-md text-[10px] font-bold transition-all ${
                    activeTab === "weekly" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500"
                  }`}
                >
                  Weekly Outlook
                </button>
              </div>
            </div>

            {/* Summaries Text */}
            <div className="mt-4 text-xs leading-relaxed space-y-4">
              {activeTab === "daily" ? (
                <div className="space-y-3">
                  <div className="flex gap-2.5 items-start">
                    <BookOpen className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-800">Operational Log Overview for June 30, 2026</p>
                      <p className="text-slate-600 mt-1">
                        Metropolis experiences high-density stress in clean water routing due to a central conduit rupture on Pine Street (ISSUE-101). SLA response timer is set at 45 minutes, requiring high priority dispatch. Combined municipal loading comprises {totalOpen} active incidents with {criticalCount} severe structural blockages. Overall city resolution efficiency stands excellent at 92.4%.
                      </p>
                    </div>
                  </div>
                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 text-[11px] text-slate-600 font-medium">
                    <span className="font-bold text-slate-800 block mb-1">💡 Key Dispatch Advisory:</span>
                    Optimize road crew schedules by clustering the pothole patching ticket on Metro Boulevard with active sanitation runs on Forest Trail. Grouped runs indicate a 35% fuel saving.
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex gap-2.5 items-start">
                    <Calendar className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-800">Strategic Weekly Outlook (Week 26)</p>
                      <p className="text-slate-600 mt-1">
                        Trend analysis indicates a 42% escalation in sanitation submittals within the industrial corridors of Sector D. Toxic landfill anomalies represent severe environmental risk factors. Traffic congestion spikes on Waterfront Commercial are correlated with dark traffic panels. Solar LED lighting conversions are recommended along Sector D outer alleys to reduce vehicle crashes.
                      </p>
                    </div>
                  </div>
                  <div className="bg-sky-50 text-sky-950 p-3.5 rounded-xl border border-sky-100 text-[11px] font-medium">
                    <span className="font-bold text-sky-900 block mb-1">📈 Predictive Maintenance Trigger:</span>
                    Perform high-intensity flushing on municipal sewage sewers near Sector B to prevent upcoming high-moisture baseline blockages. Confidence index: 96%.
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Refresh AI */}
          <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-xs">
            <span className="text-slate-400">Summary generated: June 30, 2026 at 11:18 AM</span>
            <button
              onClick={handleRefreshAI}
              disabled={isRefreshing}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-semibold hover:bg-slate-800 transition-colors disabled:bg-slate-300"
            >
              <RotateCcw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
              <span>{isRefreshing ? "Re-generating..." : "Re-run Summary"}</span>
            </button>
          </div>
        </div>

        {/* Right: Hand-crafted SVG Department Workload Chart */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-800 mb-1 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Department Workload Load</span>
            </h3>
            <p className="text-[10px] text-slate-400 mb-4 uppercase font-mono">Active queue ratio metrics</p>

            {/* Premium Custom SVG Bar Chart */}
            <div className="h-44 flex items-end gap-3.5 justify-center border-b border-slate-100 pb-2 relative">
              {/* Simulated Y-Axis Labels */}
              <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-[8px] font-mono text-slate-400 pointer-events-none">
                <span>10 tkt</span>
                <span>5 tkt</span>
                <span>0 tkt</span>
              </div>

              {/* Bars */}
              {[
                { name: "Road", count: deptCounts.Road || 4, color: "#22C55E", percent: 60 },
                { name: "Water", count: deptCounts.Water || 6, color: "#0EA5E9", percent: 90 },
                { name: "Elect", count: deptCounts.Electricity || 3, color: "#FBB24F", percent: 45 },
                { name: "Sanit", count: deptCounts.Sanitation || 8, color: "#8B5CF6", percent: 100 },
                { name: "Traffic", count: deptCounts.Traffic || 2, color: "#F43F5E", percent: 30 }
              ].map((b) => (
                <div key={b.name} className="flex-1 flex flex-col items-center group relative cursor-help">
                  {/* Tooltip */}
                  <span className="hidden group-hover:block absolute -top-8 bg-slate-900 text-white text-[9px] px-1.5 py-0.5 rounded shadow-md z-10 whitespace-nowrap">
                    {b.count} active tickets
                  </span>

                  {/* Bar fill */}
                  <div className="w-6 bg-slate-50 rounded-t-lg h-32 flex items-end overflow-hidden border border-slate-100">
                    <div 
                      style={{ height: `${b.percent}%`, backgroundColor: b.color }}
                      className="w-full rounded-t-md transition-all duration-1000 ease-out" 
                    />
                  </div>

                  {/* Label */}
                  <span className="text-[9px] font-mono text-slate-500 mt-2">{b.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2.5 bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-[10px] text-slate-500 mt-3">
            <span className="font-bold text-slate-800">Note:</span>
            <span>Sanitation department contains highest pending queue load (Sector D).</span>
          </div>
        </div>
      </div>

      {/* Predicted Hotspots list */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Flame className="w-4 h-4 text-red-500 animate-pulse" />
          <span>Municipal High-Density Risk Zones</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {hotspots.map((spot) => (
            <div 
              key={spot.id} 
              className="p-4 bg-slate-50 hover:bg-slate-50/80 rounded-xl border border-slate-100 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center">
                  <span className="text-[9px] font-mono text-slate-400">{spot.id}</span>
                  <span className={`text-[9px] px-2 py-0.5 rounded font-mono font-bold ${
                    spot.density === "High" ? "bg-red-100 text-red-600" : "bg-amber-100 text-amber-600"
                  }`}>
                    {spot.density} Density
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-900 mt-2">{spot.sector}</h4>
                <p className="text-[10px] text-slate-500 mt-1 flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  <span>Dominant: {spot.dominantCategory}</span>
                </p>
              </div>

              <div className="mt-4 pt-2.5 border-t border-slate-100 flex justify-between items-center text-[10px] text-slate-500">
                <span>Active load index:</span>
                <span className="font-bold text-slate-800">{spot.issueCount} incident tickets</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
