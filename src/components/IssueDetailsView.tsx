import React, { useState } from "react";
import { 
  Sparkles, 
  ChevronLeft, 
  MapPin, 
  Clock, 
  Users, 
  ThumbsUp, 
  MessageSquare, 
  AlertTriangle, 
  Send, 
  Check, 
  PlusCircle, 
  FileCheck2,
  CalendarDays
} from "lucide-react";
import { CivicIssue, IssueStatus, IssueSeverity, IssuePriority } from "../types";

interface IssueDetailsViewProps {
  issue: CivicIssue;
  onBack: () => void;
  onUpdateIssue: (updated: CivicIssue) => void;
}

export default function IssueDetailsView({
  issue,
  onBack,
  onUpdateIssue
}: IssueDetailsViewProps) {
  const [commentText, setCommentText] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<IssueStatus>(issue.status);
  const [selectedSeverity, setSelectedSeverity] = useState<IssueSeverity>(issue.severity);
  const [selectedPriority, setSelectedPriority] = useState<IssuePriority>(issue.priority);
  const [assignedOfficer, setAssignedOfficer] = useState(issue.assignedOfficer || "");
  const [activePhotoTab, setActivePhotoTab] = useState<"before" | "after">("before");

  // Add timeline comment / action log
  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const newEvent = {
      id: `T-LOG-${Date.now()}`,
      status: selectedStatus,
      title: "Manual Activity Update",
      description: commentText,
      date: new Date().toISOString(),
      actor: "Operator:Sarah Vance"
    };

    const updatedIssue: CivicIssue = {
      ...issue,
      status: selectedStatus,
      severity: selectedSeverity,
      priority: selectedPriority,
      assignedOfficer: assignedOfficer,
      updatedAt: new Date().toISOString(),
      timeline: [...issue.timeline, newEvent]
    };

    onUpdateIssue(updatedIssue);
    setCommentText("");
  };

  const handleUpdateStatusAndFields = () => {
    const updatedIssue: CivicIssue = {
      ...issue,
      status: selectedStatus,
      severity: selectedSeverity,
      priority: selectedPriority,
      assignedOfficer: assignedOfficer,
      updatedAt: new Date().toISOString()
    };
    onUpdateIssue(updatedIssue);
  };

  const getSeverityStyle = (sev: string) => {
    switch (sev) {
      case "CRITICAL": return "text-red-600 bg-red-100/50 border-red-200";
      case "HIGH": return "text-amber-600 bg-amber-100/50 border-amber-200";
      case "MEDIUM": return "text-sky-600 bg-sky-100/50 border-sky-200";
      default: return "text-slate-500 bg-slate-100 border-slate-200";
    }
  };

  const getStatusBadgeStyle = (stat: IssueStatus) => {
    switch (stat) {
      case "PENDING": return "bg-red-50 text-red-600 border-red-200";
      case "ASSIGNED": return "bg-sky-50 text-sky-600 border-sky-200";
      case "IN_PROGRESS": return "bg-amber-50 text-amber-600 border-amber-200 animate-pulse";
      case "COMPLETED": return "bg-emerald-50 text-emerald-600 border-emerald-200";
      default: return "bg-violet-50 text-violet-600 border-violet-200";
    }
  };

  return (
    <div className="space-y-6">
      {/* Back Button & Header Summary */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 font-semibold"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Grid Queue</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-bold text-slate-400">TICKET KEY: {issue.id}</span>
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getStatusBadgeStyle(issue.status)}`}>
            {issue.status}
          </span>
        </div>
      </div>

      {/* Main Core Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2/3 width): Images, Details, AI Diagnosis, and Timeline */}
        <div className="lg:col-span-2 space-y-6">
          {/* Section 1: Citizen Description & Imagery Slider */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 leading-tight">{issue.title}</h2>
              <div className="flex flex-wrap gap-2.5 items-center mt-2 text-slate-500 text-xs">
                <span className="flex items-center gap-1 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded text-slate-600">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{issue.location.address}</span>
                </span>
                <span className="flex items-center gap-1 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded text-slate-600 font-mono">
                  <CalendarDays className="w-3.5 h-3.5 text-slate-400" />
                  <span>Logged: {new Date(issue.createdAt).toLocaleDateString()}</span>
                </span>
              </div>
            </div>

            {/* Description Text */}
            <p className="text-xs text-slate-600 leading-relaxed bg-slate-50/50 p-4 rounded-xl border border-slate-100">
              {issue.description}
            </p>

            {/* Image Slider (Before & After) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Operational Photo Verification</h4>
                <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                  <button
                    onClick={() => setActivePhotoTab("before")}
                    className={`px-3 py-1 rounded-md text-[10px] font-bold transition-all ${
                      activePhotoTab === "before" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500"
                    }`}
                  >
                    Citizen Submission
                  </button>
                  <button
                    onClick={() => {
                      if (issue.resolvedImageUrl) {
                        setActivePhotoTab("after");
                      }
                    }}
                    disabled={!issue.resolvedImageUrl}
                    className={`px-3 py-1 rounded-md text-[10px] font-bold transition-all disabled:opacity-40 ${
                      activePhotoTab === "after" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500"
                    }`}
                  >
                    Resolved After
                  </button>
                </div>
              </div>

              <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-slate-900 border border-slate-200 shadow-inner group">
                <img
                  src={activePhotoTab === "before" ? issue.imageUrl : (issue.resolvedImageUrl || "")}
                  alt={issue.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-500"
                />
                
                {/* Overlay Indicators */}
                <div className="absolute top-3 left-3 bg-slate-900/75 text-white backdrop-blur-md px-2.5 py-1 rounded-lg text-[9px] font-mono tracking-widest uppercase border border-white/10">
                  {activePhotoTab === "before" ? "Before (Hazard)" : "After (Cleared)"}
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Premium Gemini AI Diagnosis Presentation Card */}
          <div className="bg-gradient-to-br from-slate-950 to-slate-900 text-white p-5 rounded-2xl border border-slate-800 shadow-lg relative overflow-hidden">
            {/* Ambient background glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-[50px] rounded-full pointer-events-none"></div>
            
            <div className="flex justify-between items-center pb-3 border-b border-white/5 mb-4">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-emerald-500 text-slate-950 rounded-lg">
                  <Sparkles className="w-4 h-4 animate-spin-slow" />
                </div>
                <h3 className="text-sm font-bold text-white tracking-wide">Gemini Cognitive Civic Diagnostics</h3>
              </div>
              <span className="text-[10px] font-mono text-emerald-400">REALTIME SLA DISPATCH</span>
            </div>

            {/* Diagnostics fields */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-xs">
              <div>
                <span className="block text-[10px] font-mono text-slate-500 uppercase">CLASSIFICATION</span>
                <span className="font-bold text-slate-200 block mt-0.5">{issue.category}</span>
              </div>
              <div>
                <span className="block text-[10px] font-mono text-slate-500 uppercase">THREAT INDEX</span>
                <span className="font-bold text-slate-200 block mt-0.5">{issue.severity}</span>
              </div>
              <div>
                <span className="block text-[10px] font-mono text-slate-500 uppercase">TARGET DEPARTMENT</span>
                <span className="font-bold text-emerald-400 block mt-0.5">{issue.department} Department</span>
              </div>
              <div>
                <span className="block text-[10px] font-mono text-slate-500 uppercase">SLA RESPONSE TARGET</span>
                <span className="font-bold text-slate-200 block mt-0.5 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>{issue.estimatedResponseTime}</span>
                </span>
              </div>
              <div>
                <span className="block text-[10px] font-mono text-slate-500 uppercase">RISK INDEX</span>
                <span className="font-bold text-red-400 block mt-0.5">{issue.riskLevel}</span>
              </div>
              <div>
                <span className="block text-[10px] font-mono text-slate-500 uppercase">COMMUNITY REPORTS</span>
                <span className="font-bold text-slate-200 block mt-0.5">
                  {issue.communityReportsCount} Active submissions
                </span>
              </div>
            </div>

            {/* Narrative outputs */}
            <div className="mt-4 pt-4 border-t border-white/5 text-xs space-y-3">
              <div>
                <span className="block text-[10px] font-mono text-slate-500 uppercase">PUBLIC IMPACT STUDY</span>
                <p className="text-[11px] text-slate-300 italic leading-relaxed mt-1">
                  "{issue.publicImpact}"
                </p>
              </div>
              <div>
                <span className="block text-[10px] font-mono text-slate-500 uppercase">COGNITIVE RESOLUTION DECISION</span>
                <p className="text-[11px] text-slate-300 leading-relaxed mt-1">
                  {issue.reasoning}
                </p>
              </div>
              <div>
                <span className="block text-[10px] font-mono text-slate-500 uppercase">RECOMMENDED ACTION STRATEGY</span>
                <div className="bg-white/5 border border-white/10 p-2.5 rounded-xl text-[11px] font-mono text-slate-200 mt-1 leading-relaxed">
                  {issue.summary}
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Interactive Visual Timeline */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
            <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
              <PlusCircle className="w-4 h-4 text-slate-500" />
              <span>Incident SLA Audit Timeline</span>
            </h3>

            {/* Timeline Tree */}
            <div className="relative border-l-2 border-slate-100 pl-5 ml-2.5 space-y-6">
              {issue.timeline.map((event) => (
                <div key={event.id} className="relative group">
                  {/* Node icon */}
                  <span className="absolute -left-[27px] top-0 bg-white p-0.5 rounded-full z-10 border border-slate-200 text-slate-400 group-hover:text-slate-600 transition-colors">
                    <span className="block w-2.5 h-2.5 rounded-full bg-slate-300 group-hover:bg-emerald-500 transition-colors" />
                  </span>

                  <div className="text-xs">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1">
                      <h4 className="font-bold text-slate-800">{event.title}</h4>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {new Date(event.date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} • {new Date(event.date).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 font-medium mt-0.5">Actor: {event.actor}</p>
                    <p className="text-[11px] text-slate-600 mt-1 leading-relaxed bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                      {event.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (1/3 width): Dispatch Operations Desk & SLA Controls */}
        <div className="space-y-6">
          {/* Dispatch Operations Desk */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2 pb-3 border-b border-slate-100">
              <Users className="w-4 h-4 text-slate-500" />
              <span>SLA Dispatch Desk</span>
            </h3>

            <div className="space-y-3.5 text-xs">
              {/* Status Select */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Action Status</label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value as IssueStatus)}
                  className="block w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-xs"
                >
                  <option value="PENDING">Pending (Authorize Analysis)</option>
                  <option value="ASSIGNED">Assigned (Lock Dispatch Crew)</option>
                  <option value="IN_PROGRESS">In Progress (Active On-Site)</option>
                  <option value="COMPLETED">Completed (Awaiting Verification)</option>
                  <option value="VERIFIED">Verified (Audit Close Ticket)</option>
                </select>
              </div>

              {/* Severity Select */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Threat Severity</label>
                <select
                  value={selectedSeverity}
                  onChange={(e) => setSelectedSeverity(e.target.value as IssueSeverity)}
                  className="block w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-xs"
                >
                  <option value="LOW">LOW Severity</option>
                  <option value="MEDIUM">MEDIUM Severity</option>
                  <option value="HIGH">HIGH Severity</option>
                  <option value="CRITICAL">CRITICAL Severity</option>
                </select>
              </div>

              {/* Priority Select */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Dispatch Priority</label>
                <select
                  value={selectedPriority}
                  onChange={(e) => setSelectedPriority(e.target.value as IssuePriority)}
                  className="block w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-xs"
                >
                  <option value="LOW">LOW priority</option>
                  <option value="MEDIUM">MEDIUM priority</option>
                  <option value="HIGH">HIGH priority</option>
                  <option value="URGENT">URGENT priority</option>
                </select>
              </div>

              {/* Assigned Crew */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Assigned Dispatch Unit</label>
                <input
                  type="text"
                  value={assignedOfficer}
                  onChange={(e) => setAssignedOfficer(e.target.value)}
                  placeholder="e.g. Sanitation Unit 4, Officer Martinez"
                  className="block w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-xs"
                />
              </div>

              <button
                type="button"
                onClick={handleUpdateStatusAndFields}
                className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs transition-colors"
              >
                Sync SLA Dispatch Fields
              </button>
            </div>
          </div>

          {/* Append timeline logs & updates */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2 pb-3 border-b border-slate-100">
              <MessageSquare className="w-4 h-4 text-slate-500" />
              <span>Audit Timeline Log</span>
            </h3>

            <form onSubmit={handleAddLog} className="space-y-3">
              <textarea
                required
                rows={3}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Log dispatcher reports, on-site telemetry, crew progress..."
                className="block w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-xs resize-none"
              />
              <button
                type="submit"
                className="w-full py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Publish Update Entry</span>
              </button>
            </form>
          </div>

          {/* Social / Citizens feedback */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3 text-xs">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400">Citizen Community Feedback</h3>
            
            <div className="flex gap-4 items-center bg-slate-50 p-2.5 rounded-xl border border-slate-100">
              <div className="flex items-center gap-1 text-slate-600">
                <ThumbsUp className="w-3.5 h-3.5" />
                <span className="font-mono font-bold">{issue.upvotes}</span>
              </div>
              <p className="text-[10px] text-slate-500 leading-tight">
                Citizens support prioritizing this resolution immediately.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
