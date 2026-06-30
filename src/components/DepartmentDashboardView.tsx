import { useState } from "react";
import { 
  Building2, 
  Clock, 
  Zap, 
  Truck, 
  Droplets, 
  Trash2, 
  AlertTriangle, 
  ShieldAlert, 
  Play, 
  Sparkles,
  CheckCircle
} from "lucide-react";
import { DepartmentMetrics, DepartmentType } from "../types";

interface DepartmentDashboardViewProps {
  metrics: DepartmentMetrics[];
  onTriggerAudit: (deptId: DepartmentType) => void;
  onRebalanceCrews: (deptId: DepartmentType) => void;
}

export default function DepartmentDashboardView({
  metrics,
  onTriggerAudit,
  onRebalanceCrews
}: DepartmentDashboardViewProps) {
  const [activeDeptId, setActiveDeptId] = useState<DepartmentType>("Road");
  const [drillSuccessMsg, setDrillSuccessMsg] = useState("");
  const [isDrillActive, setIsDrillActive] = useState(false);

  const selectedMetrics = metrics.find(m => m.id === activeDeptId) || metrics[0];

  const handleRunDrill = (deptName: string) => {
    setIsDrillActive(true);
    setDrillSuccessMsg("");
    setTimeout(() => {
      setIsDrillActive(false);
      setDrillSuccessMsg(`SLA Emergency drill successfully completed for ${deptName}! Mobilization time: 8.5 minutes. General readiness assessed at 98.4%.`);
    }, 1500);
  };

  const getDeptIcon = (id: DepartmentType) => {
    switch (id) {
      case "Road": return Truck;
      case "Water": return Droplets;
      case "Electricity": return Zap;
      case "Sanitation": return Trash2;
      default: return AlertTriangle;
    }
  };

  const getDeptColorClass = (id: DepartmentType) => {
    switch (id) {
      case "Road": return "text-emerald-500 bg-emerald-50 border-emerald-100";
      case "Water": return "text-sky-500 bg-sky-50 border-sky-100";
      case "Electricity": return "text-amber-500 bg-amber-50 border-amber-100";
      case "Sanitation": return "text-violet-500 bg-violet-50 border-violet-100";
      default: return "text-rose-500 bg-rose-50 border-rose-100";
    }
  };

  return (
    <div className="space-y-6">
      {/* Upper Grid: 5 Department Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {metrics.map((m) => {
          const Icon = getDeptIcon(m.id);
          const isSelected = activeDeptId === m.id;
          const colorClass = getDeptColorClass(m.id);

          return (
            <div
              key={m.id}
              onClick={() => {
                setActiveDeptId(m.id);
                setDrillSuccessMsg("");
              }}
              className={`p-4 bg-white rounded-xl border cursor-pointer transition-all flex flex-col justify-between hover:shadow-md ${
                isSelected 
                  ? "border-slate-900 ring-2 ring-slate-900/5 shadow-md" 
                  : "border-slate-100"
              }`}
            >
              <div>
                <div className="flex justify-between items-center">
                  <div className={`p-2 rounded-lg shrink-0 ${colorClass}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">SCORE: {m.performanceScore}%</span>
                </div>
                <h4 className="text-xs font-bold text-slate-900 mt-3 truncate">{m.name}</h4>
              </div>

              <div className="mt-4 pt-2.5 border-t border-slate-50 flex justify-between items-end">
                <div>
                  <span className="block text-[8px] font-mono text-slate-400 uppercase">PENDING</span>
                  <span className="text-sm font-bold text-slate-800 font-mono">{m.openIssues}</span>
                </div>
                <div className="text-right">
                  <span className="block text-[8px] font-mono text-slate-400 uppercase">AVG SLA</span>
                  <span className="text-xs font-semibold text-slate-600">{m.averageResolutionTime}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lower Details and Trigger Control Board */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left and Center panel: Detailed performance KPIs */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm col-span-2 space-y-6">
          <div className="flex justify-between items-center pb-3 border-b border-slate-150">
            <div>
              <h3 className="text-sm font-bold text-slate-900">{selectedMetrics.name} Performance Desk</h3>
              <p className="text-[10px] text-slate-500">Real-time Service Level Agreement (SLA) indicators & dispatch controls.</p>
            </div>
            <span className="text-xs font-bold font-mono text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-100">
              Score: {selectedMetrics.performanceScore} / 100
            </span>
          </div>

          {/* Core KPIs indicators */}
          <div className="grid grid-cols-3 gap-4 text-xs">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-center">
              <span className="block text-[9px] font-mono text-slate-400 uppercase mb-1">Assigned Active Crews</span>
              <span className="text-2xl font-bold text-slate-800 font-mono">{selectedMetrics.assignedIssues}</span>
              <p className="text-[10px] text-slate-500 mt-1">Crews deployed in sectors</p>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-center">
              <span className="block text-[9px] font-mono text-slate-400 uppercase mb-1">Average Resolution</span>
              <span className="text-2xl font-bold text-slate-800 font-mono">{selectedMetrics.averageResolutionTime}</span>
              <p className="text-[10px] text-slate-500 mt-1">From submit to verified clear</p>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-center">
              <span className="block text-[9px] font-mono text-slate-400 uppercase mb-1">Completed (Total)</span>
              <span className="text-2xl font-bold text-slate-800 font-mono">{selectedMetrics.completedIssues}</span>
              <p className="text-[10px] text-slate-500 mt-1">Resolved historically</p>
            </div>
          </div>

          {/* Drill feedback status */}
          {drillSuccessMsg && (
            <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 rounded-xl flex items-start gap-3 text-xs animate-fade-in">
              <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-emerald-950">Drill Deployment Complete</p>
                <p className="text-emerald-900 mt-0.5 leading-relaxed">{drillSuccessMsg}</p>
              </div>
            </div>
          )}

          {/* Service Level Guidelines */}
          <div className="space-y-3.5 text-xs">
            <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[10px] text-slate-400">Division SLA Standards</h4>
            <div className="space-y-2">
              <div className="flex justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                <span className="font-bold text-slate-800">Priority Tier 1 (Severe Flood / Sparks)</span>
                <span className="text-slate-500 font-medium">Standard Response Window: &lt; 45 Minutes</span>
              </div>
              <div className="flex justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                <span className="font-bold text-slate-800">Priority Tier 2 (Potholes / Gridlocks)</span>
                <span className="text-slate-500 font-medium">Standard Response Window: &lt; 4 Hours</span>
              </div>
              <div className="flex justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                <span className="font-bold text-slate-800">Priority Tier 3 (Trash / Debris)</span>
                <span className="text-slate-500 font-medium">Standard Response Window: &lt; 24 Hours</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel: Operations simulation controls */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-800 mb-1 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-slate-400" />
              <span>SLA Drill Simulation Control</span>
            </h3>
            <p className="text-[10px] text-slate-400 mb-5">Initiate real-time mobilization stress drills to evaluate team SLA speeds.</p>

            <div className="space-y-4">
              <button
                type="button"
                disabled={isDrillActive}
                onClick={() => handleRunDrill(selectedMetrics.name)}
                className="w-full flex items-center justify-center gap-2 py-3 bg-red-500 hover:bg-red-600 disabled:bg-red-300 text-white font-bold rounded-xl text-xs transition-colors"
              >
                <Play className="w-4 h-4" />
                <span>{isDrillActive ? "Drill Running..." : "Deploy Emergency SLA Drill"}</span>
              </button>

              <button
                type="button"
                onClick={() => onRebalanceCrews(selectedMetrics.id)}
                className="w-full flex items-center justify-center gap-2 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                <span>AI Rebalance Crew Loading</span>
              </button>

              <button
                type="button"
                onClick={() => onTriggerAudit(selectedMetrics.id)}
                className="w-full flex items-center justify-center gap-2 py-3 border border-slate-200 text-slate-600 font-semibold rounded-xl text-xs hover:bg-slate-50 transition-colors"
              >
                <Building2 className="w-4 h-4" />
                <span>Generate Division SLA Audit Report</span>
              </button>
            </div>
          </div>

          <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-slate-150 text-[10px] text-slate-500">
            <span className="font-bold text-slate-800 block mb-1">Sandbox Guidance:</span>
            Performing drills updates mock statistics and helps departments maintain top performance indices (SLA).
          </div>
        </div>
      </div>
    </div>
  );
}
