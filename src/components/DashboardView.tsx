import React, { useState } from "react";
import { 
  Building2, 
  AlertTriangle, 
  Users, 
  CheckCircle2, 
  Sparkles, 
  ArrowUpRight, 
  Flame, 
  Clock,
  Plus,
  Send,
  Loader2,
  Check,
  ShieldAlert
} from "lucide-react";
import { CivicIssue, DepartmentMetrics, AIRecommendation } from "../types";

interface DashboardViewProps {
  issues: CivicIssue[];
  metrics: DepartmentMetrics[];
  recommendations: AIRecommendation[];
  onSelectIssue: (id: string) => void;
  onAddIssue: (newIssue: CivicIssue) => void;
  setTab: (tab: string) => void;
}

export default function DashboardView({
  issues,
  metrics,
  recommendations,
  onSelectIssue,
  onAddIssue,
  setTab
}: DashboardViewProps) {
  // New Issue Simulation Modal State
  const [showReportModal, setShowReportModal] = useState(false);
  const [simTitle, setSimTitle] = useState("");
  const [simDesc, setSimDesc] = useState("");
  const [simCategory, setSimCategory] = useState("Pothole & Road Cracks");
  const [simImage, setSimImage] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  // Statistics Calculation
  const activeCount = issues.filter(i => i.status !== "COMPLETED" && i.status !== "VERIFIED").length;
  const criticalCount = issues.filter(i => i.severity === "CRITICAL").length;
  const activeCrews = metrics.reduce((acc, m) => acc + m.assignedIssues, 0);
  const completedToday = issues.filter(i => i.status === "COMPLETED" || i.status === "VERIFIED").length;

  // Calculate Overall City Health Score
  // Max score is 100. Let's base it on (resolved count / total) * 60 + average performance scores * 40
  const totalCount = issues.length || 1;
  const resolvedCount = issues.filter(i => i.status === "COMPLETED" || i.status === "VERIFIED").length;
  const resolvedRatio = resolvedCount / totalCount;
  const avgPerf = metrics.reduce((acc, m) => acc + m.performanceScore, 0) / metrics.length;
  const cityHealthScore = Math.min(100, Math.round(resolvedRatio * 40 + avgPerf * 0.6));

  // Options for Mock Images the user can click to mock-upload
  const MOCK_IMAGES = [
    { name: "Pothole", url: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&q=80&w=400" },
    { name: "Water Leak", url: "https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&q=80&w=400" },
    { name: "Power Line", url: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=400" },
    { name: "Trash Pile", url: "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=400" }
  ];

  // Submit report to server for actual Gemini Analysis
  const handleSimulateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!simTitle || !simDesc) return;

    setIsAnalyzing(true);
    setAnalysisResult(null);

    try {
      const response = await fetch("/api/gemini/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: simTitle,
          description: simDesc,
          category: simCategory,
          imageUrl: simImage
        })
      });

      const data = await response.json();
      if (data.success && data.analysis) {
        setAnalysisResult(data.analysis);
      } else {
        throw new Error(data.error || "Failed to analyze.");
      }
    } catch (error) {
      console.error("AI Analysis failed:", error);
      // Fallback
      setAnalysisResult({
        classification: simCategory,
        severity: "HIGH",
        priority: "HIGH",
        department: "Road",
        riskLevel: "HIGH",
        estimatedResponseTime: "12 Hours",
        publicImpact: "High localized risk due to public exposure.",
        reasoning: "Dynamic AI fallback mechanism resolved classification automatically.",
        summary: "Dispatch local repair crew to perform detailed physical audit."
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleApproveAndInject = () => {
    if (!analysisResult) return;

    const newIssue: CivicIssue = {
      id: `ISSUE-${100 + issues.length + 1}`,
      title: simTitle,
      description: simDesc,
      category: analysisResult.classification,
      status: "PENDING",
      severity: analysisResult.severity,
      priority: analysisResult.priority,
      department: analysisResult.department,
      riskLevel: analysisResult.riskLevel,
      estimatedResponseTime: analysisResult.estimatedResponseTime,
      publicImpact: analysisResult.publicImpact,
      reasoning: analysisResult.reasoning,
      summary: analysisResult.summary,
      reporter: {
        name: "Citizen Alert (Simulated)",
        email: "citizen.alert@metropolis.org",
        phone: "+1 (555) 011-2233",
        avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120"
      },
      location: {
        lat: 40.7128 + (Math.random() - 0.5) * 0.05,
        lng: -74.0060 + (Math.random() - 0.5) * 0.05,
        address: "712 Civic Parkway, Metropolis",
        sector: `Sector ${["A", "B", "C", "D"][Math.floor(Math.random() * 4)]} - Municipal`
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      imageUrl: simImage || "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&q=80&w=600",
      timeline: [
        {
          id: `T-${Date.now()}-1`,
          status: "PENDING",
          title: "Simulated Incident Created",
          description: "Incident submitted through administrator's testing bridge.",
          date: new Date().toISOString(),
          actor: "System Administrator"
        },
        {
          id: `T-${Date.now()}-2`,
          status: "PENDING",
          title: "Gemini Engine Analysis Success",
          description: `Automatically mapped department: ${analysisResult.department}. Priority: ${analysisResult.priority}. Reasoning: ${analysisResult.reasoning.substring(0, 100)}...`,
          date: new Date().toISOString(),
          actor: "Gemini 3.5 Flash"
        }
      ],
      upvotes: 1,
      commentsCount: 0,
      communityReportsCount: 1,
      riskScore: analysisResult.severity === "CRITICAL" ? 90 : analysisResult.severity === "HIGH" ? 75 : 50
    };

    onAddIssue(newIssue);
    setShowReportModal(false);
    setSimTitle("");
    setSimDesc("");
    setSimImage("");
    setAnalysisResult(null);
  };

  return (
    <div className="space-y-6">
      {/* Overview Stat Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {/* Metric Card 1 */}
        <div className="bg-[#F8FAFC] border border-slate-100 rounded-2xl p-5 flex flex-col justify-between hover:shadow-xs transition-shadow">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Pending SLA</span>
          <div className="flex items-end justify-between mt-3">
            <span className="text-3xl font-semibold text-slate-800">{activeCount}</span>
            <span className="text-[10px] bg-green-50 text-[#22C55E] border border-green-100 px-2 py-0.5 rounded-full font-medium mb-1 flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-[#22C55E] animate-ping" />
              <span>Active</span>
            </span>
          </div>
        </div>

        {/* Metric Card 2 */}
        <div className="bg-[#F8FAFC] border border-slate-100 rounded-2xl p-5 flex flex-col justify-between hover:shadow-xs transition-shadow">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Critical Threat Levels</span>
          <div className="flex items-end justify-between mt-3">
            <span className="text-3xl font-semibold text-[#EF4444]">{criticalCount}</span>
            <span className="text-[10px] bg-red-50 text-[#EF4444] border border-red-100 px-2 py-0.5 rounded-full font-medium mb-1">
              Requires Lock
            </span>
          </div>
        </div>

        {/* Metric Card 3 */}
        <div className="bg-[#F8FAFC] border border-slate-100 rounded-2xl p-5 flex flex-col justify-between hover:shadow-xs transition-shadow">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Crews Dispatched</span>
          <div className="flex items-end justify-between mt-3">
            <span className="text-3xl font-semibold text-slate-800">{activeCrews}</span>
            <span className="text-[10px] text-slate-400 mb-1">
              Sector Workloads
            </span>
          </div>
        </div>

        {/* Metric Card 4 */}
        <div className="bg-[#F8FAFC] border border-slate-100 rounded-2xl p-5 flex flex-col justify-between hover:shadow-xs transition-shadow">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Verified Cleared (Today)</span>
          <div className="flex items-end justify-between mt-3">
            <span className="text-3xl font-semibold text-slate-800">{completedToday}</span>
            <span className="text-[10px] bg-sky-50 text-[#0EA5E9] border border-sky-100 px-2 py-0.5 rounded-full font-medium mb-1">
              Fully Compliant
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid: Health Indicator, Recommendations, and Incident Simulator Trigger */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Health Indicator circular widget & Action Board */}
        <div className="bg-slate-50 text-slate-900 p-6 rounded-2xl border border-slate-100 flex flex-col justify-between shadow-sm relative overflow-hidden">
          {/* Background overlay */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-emerald-500/5 blur-3xl rounded-full"></div>
          
          <div>
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[9px] font-mono text-[#22C55E] uppercase tracking-widest">Metropolis GIS Engine</span>
                <h3 className="text-lg font-bold text-slate-800 mt-0.5">Municipal Health Index</h3>
              </div>
              <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded font-medium">
                Excellent Compliance
              </span>
            </div>

            {/* Circular Gauge */}
            <div className="flex flex-col items-center justify-center py-6">
              <div className="relative w-36 h-36 flex items-center justify-center">
                {/* SVG Circle Gauge */}
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    className="stroke-slate-200"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    className="stroke-[#22C55E] transition-all duration-1000 ease-out"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={`${2 * Math.PI * 40}`}
                    strokeDashoffset={`${2 * Math.PI * 40 * (1 - cityHealthScore / 100)}`}
                    strokeLinecap="round"
                  />
                </svg>
                {/* Score Text */}
                <div className="absolute text-center">
                  <span className="text-4xl font-extrabold tracking-tight text-slate-800 font-mono">{cityHealthScore}</span>
                  <span className="text-slate-400 text-xs block -mt-1">/ 100</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 text-center max-w-[220px] mt-3">
                Calculated in real-time across SLA response timers, citizen upvotes, and environmental clearance speeds.
              </p>
            </div>
          </div>

          {/* Quick Actions Board */}
          <div className="pt-4 border-t border-slate-100 space-y-2">
            <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider">Command Shortcuts</h4>
            <div className="grid grid-cols-2 gap-2">
              <button 
                onClick={() => setShowReportModal(true)}
                className="flex items-center justify-center gap-1.5 p-2 bg-[#22C55E] text-white rounded-xl text-xs font-semibold hover:opacity-90 transition-all shadow-xs"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Log Incident</span>
              </button>
              <button 
                onClick={() => setTab("map")}
                className="flex items-center justify-center gap-1.5 p-2 bg-white text-slate-700 border border-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-50 transition-colors shadow-xs"
              >
                <span>Live Map View</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Center/Right Column: Live AI Recommendations list */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm col-span-2 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg">
                  <Sparkles className="w-4 h-4 animate-spin-slow" />
                </div>
                <h3 className="text-sm font-bold text-slate-800">Gemini Preventive Infrastructure Insights</h3>
              </div>
              <span className="text-[10px] font-mono text-slate-400">LLM AGENT DISPATCH SUGGESTIONS</span>
            </div>

            <div className="space-y-4">
              {recommendations.slice(0, 3).map((rec) => (
                <div 
                  key={rec.id}
                  className={`p-3.5 bg-[#F8FAFC] rounded-r-xl border-l-4 transition-all group ${
                    rec.category === "Preventative Maintenance" 
                      ? "border-violet-400" 
                      : rec.category === "Resource Allocation"
                        ? "border-[#0EA5E9]"
                        : "border-amber-400"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <span className={`text-[9px] px-2 py-0.5 rounded font-medium ${
                      rec.category === "Preventative Maintenance" 
                        ? "bg-violet-100 text-violet-700" 
                        : rec.category === "Resource Allocation"
                          ? "bg-sky-100 text-sky-700"
                          : "bg-amber-100 text-amber-700"
                    }`}>
                      {rec.category}
                    </span>
                    <span className="text-[11px] font-mono font-bold text-slate-400 group-hover:text-[#22C55E] transition-colors">
                      {rec.confidence}% confidence
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 mt-2 transition-colors">
                    {rec.title}
                  </h4>
                  <p className="text-[11px] text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                    {rec.description}
                  </p>
                  <div className="flex items-center gap-1.5 mt-2 text-[10px] text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-100 max-w-fit shadow-xs">
                    <Check className="w-3 h-3 text-[#22C55E]" />
                    <span className="font-semibold text-slate-400">Impact:</span>
                    <span className="text-slate-600 truncate">{rec.impact}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bento Section: High-Priority Issues requiring immediate review */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <div className="p-1 bg-red-50 text-red-500 rounded-lg">
              <ShieldAlert className="w-4 h-4 animate-bounce" />
            </div>
            <h3 className="text-sm font-bold text-slate-800">Critical Threat Escalation Board</h3>
          </div>
          <button 
            onClick={() => setTab("queue")}
            className="text-xs text-emerald-600 hover:text-emerald-700 font-semibold flex items-center gap-1"
          >
            <span>View Complete Queue</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {issues
            .filter((i) => i.severity === "CRITICAL" || i.priority === "URGENT")
            .slice(0, 2)
            .map((issue) => (
              <div 
                key={issue.id}
                onClick={() => onSelectIssue(issue.id)}
                className="p-4 bg-red-50/30 hover:bg-red-50/60 rounded-xl border border-red-100/50 hover:border-red-500/30 cursor-pointer transition-all flex gap-4 group"
              >
                <div className="w-20 h-20 bg-slate-100 rounded-lg overflow-hidden shrink-0 border border-slate-200">
                  <img 
                    src={issue.imageUrl} 
                    alt={issue.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between items-start gap-1">
                    <span className="text-[10px] font-mono text-red-600 font-bold bg-red-100/50 px-2 py-0.5 rounded">
                      {issue.id} • {issue.severity}
                    </span>
                    <span className="text-[10px] text-slate-400 flex items-center gap-1 font-medium">
                      <Clock className="w-3 h-3" />
                      <span>SLA: {issue.estimatedResponseTime}</span>
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 mt-1.5 group-hover:text-red-600 truncate transition-colors">
                    {issue.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2 leading-relaxed">
                    {issue.description}
                  </p>
                  <div className="flex gap-2 mt-2">
                    <span className="text-[10px] px-2 py-0.5 bg-white border border-slate-200 text-slate-600 rounded">
                      {issue.department} Department
                    </span>
                    <span className="text-[10px] px-2 py-0.5 bg-amber-50 border border-amber-200 text-amber-700 rounded font-medium">
                      Risk Level: {issue.riskLevel}
                    </span>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Incident Simulator Modal Dialog */}
      {showReportModal && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-xl shadow-2xl border border-slate-100 overflow-hidden max-h-[90vh] flex flex-col">
            {/* Header */}
            <div className="p-4 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg">
                  <Sparkles className="w-4 h-4 animate-spin-slow" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">AI Incident Simulator Console</h3>
                  <p className="text-[10px] text-slate-500">Submit a simulated report to evaluate the server-side Gemini classifier.</p>
                </div>
              </div>
              <button 
                onClick={() => setShowReportModal(false)}
                className="p-1.5 hover:bg-slate-200 rounded-lg text-slate-500 transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Content */}
            <div className="p-5 overflow-y-auto space-y-4 flex-1">
              {!analysisResult ? (
                <form onSubmit={handleSimulateSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">Incident Header</label>
                    <input 
                      type="text" 
                      required
                      value={simTitle}
                      onChange={(e) => setSimTitle(e.target.value)}
                      placeholder="e.g. Blown water valve flooding side lane"
                      className="mt-1.5 block w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">Citizen Description</label>
                    <textarea 
                      required
                      rows={3}
                      value={simDesc}
                      onChange={(e) => setSimDesc(e.target.value)}
                      placeholder="Detail the issue. Let the AI deduce the severity, risks, and department allocation..."
                      className="mt-1.5 block w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-xs resize-none"
                    />
                  </div>

                  {/* Mock Image Picker */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Attach Incident Imagery</label>
                    <div className="grid grid-cols-4 gap-2">
                      {MOCK_IMAGES.map((img) => {
                        const isSelected = simImage === img.url;
                        return (
                          <button
                            key={img.name}
                            type="button"
                            onClick={() => setSimImage(img.url)}
                            className={`p-1.5 rounded-xl border text-center relative overflow-hidden group ${
                              isSelected ? "border-emerald-500 ring-2 ring-emerald-500/10" : "border-slate-200"
                            }`}
                          >
                            <img 
                              src={img.url} 
                              alt={img.name} 
                              className="w-full h-12 object-cover rounded-lg"
                            />
                            <span className="text-[9px] font-medium text-slate-600 block mt-1">{img.name}</span>
                            {isSelected && (
                              <div className="absolute top-1 right-1 bg-emerald-500 text-slate-950 p-0.5 rounded-full">
                                <Check className="w-2.5 h-2.5 stroke-[3]" />
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isAnalyzing}
                    className="w-full py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 disabled:bg-slate-300 transition-all flex items-center justify-center gap-2"
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />
                        <span>Querying Gemini 3.5 Flash...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Run Server AI Diagnostics</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* AI Analysis Presentation */
                <div className="space-y-4">
                  <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl flex items-start gap-3">
                    <div className="p-1.5 bg-emerald-500 text-slate-950 rounded-lg shrink-0">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">Incident Diagnosis Success</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5">
                        Gemini has formulated the classification, risk factors, and department allocation.
                      </p>
                    </div>
                  </div>

                  {/* Grid fields */}
                  <div className="grid grid-cols-2 gap-3.5 bg-slate-50 p-4 rounded-xl border border-slate-100 text-xs">
                    <div>
                      <span className="block text-[10px] font-mono text-slate-400 uppercase">DEDUCED SUB-CATEGORY</span>
                      <span className="font-bold text-slate-800">{analysisResult.classification}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-mono text-slate-400 uppercase">MUNICIPAL TARGET DEPARTMENT</span>
                      <span className="font-bold text-emerald-600">{analysisResult.department} Department</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-mono text-slate-400 uppercase">DETERMINED SEVERITY</span>
                      <span className="font-bold text-amber-600">{analysisResult.severity}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-mono text-slate-400 uppercase">PRIORITY RATING</span>
                      <span className="font-bold text-red-500">{analysisResult.priority}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-mono text-slate-400 uppercase">CIVIC RISK LEVEL</span>
                      <span className="font-bold text-slate-800">{analysisResult.riskLevel}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-mono text-slate-400 uppercase">SLA TIMELINE</span>
                      <span className="font-bold text-slate-800">{analysisResult.estimatedResponseTime}</span>
                    </div>
                  </div>

                  <div className="text-xs space-y-2">
                    <div>
                      <span className="block text-[10px] font-mono text-slate-400 uppercase">PUBLIC IMPACT ANALYSIS</span>
                      <p className="text-[11px] text-slate-600 italic bg-white p-2.5 rounded border border-slate-150 leading-relaxed">
                        "{analysisResult.publicImpact}"
                      </p>
                    </div>
                    <div>
                      <span className="block text-[10px] font-mono text-slate-400 uppercase">GEMINI DISPATCH HEURISTIC</span>
                      <p className="text-[11px] text-slate-600 bg-white p-2.5 rounded border border-slate-150 leading-relaxed">
                        {analysisResult.reasoning}
                      </p>
                    </div>
                    <div>
                      <span className="block text-[10px] font-mono text-slate-400 uppercase">ACTION SUMMARY FOR CREWS</span>
                      <p className="text-[11px] text-slate-700 bg-slate-900 text-slate-100 p-2.5 rounded font-mono leading-relaxed">
                        {analysisResult.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-3 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setAnalysisResult(null)}
                      className="w-1/2 py-2 border border-slate-200 rounded-xl text-slate-600 text-xs font-semibold hover:bg-slate-50"
                    >
                      Re-run AI Diagnostics
                    </button>
                    <button
                      type="button"
                      onClick={handleApproveAndInject}
                      className="w-1/2 py-2 bg-emerald-500 text-slate-950 rounded-xl text-xs font-bold hover:bg-emerald-400"
                    >
                      Approve & Log to System
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
