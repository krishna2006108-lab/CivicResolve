import { useState, useMemo } from "react";
import { 
  Check,
  Search, 
  Trash2, 
  Sparkles, 
  AlertCircle, 
  Clock, 
  ChevronRight, 
  Filter, 
  FileSpreadsheet, 
  Zap, 
  ArrowUpDown,
  ListFilter
} from "lucide-react";
import { CivicIssue, IssueStatus, DepartmentType, IssueSeverity } from "../types";

interface IssueQueueViewProps {
  issues: CivicIssue[];
  onSelectIssue: (id: string) => void;
  onBulkUpdate: (ids: string[], updates: Partial<CivicIssue>) => void;
}

export default function IssueQueueView({
  issues,
  onSelectIssue,
  onBulkUpdate
}: IssueQueueViewProps) {
  const [activeTab, setActiveTab] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState<string>("All");
  const [severityFilter, setSeverityFilter] = useState<string>("All");
  const [sortBy, setSortBy] = useState<"date" | "severity" | "upvotes">("date");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  
  // Bulk Selection checkboxes
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const toggleSelectRow = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = (visibleIssues: CivicIssue[]) => {
    if (selectedIds.length === visibleIssues.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(visibleIssues.map(i => i.id));
    }
  };

  // Perform Filters & Sorts
  const processedIssues = useMemo(() => {
    let result = [...issues];

    // Status Tab Filter
    if (activeTab !== "All") {
      result = result.filter(i => i.status === activeTab);
    }

    // Secondary Department Filter
    if (deptFilter !== "All") {
      result = result.filter(i => i.department === deptFilter);
    }

    // Secondary Severity Filter
    if (severityFilter !== "All") {
      result = result.filter(i => i.severity === severityFilter);
    }

    // Search query
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(i => 
        i.title.toLowerCase().includes(q) || 
        i.id.toLowerCase().includes(q) || 
        i.location.address.toLowerCase().includes(q)
      );
    }

    // Sorting
    result.sort((a, b) => {
      let valA: any = a.createdAt;
      let valB: any = b.createdAt;

      if (sortBy === "upvotes") {
        valA = a.upvotes;
        valB = b.upvotes;
      } else if (sortBy === "severity") {
        const ranks: { [key: string]: number } = { "LOW": 1, "MEDIUM": 2, "HIGH": 3, "CRITICAL": 4 };
        valA = ranks[a.severity] || 0;
        valB = ranks[b.severity] || 0;
      }

      if (valA < valB) return sortOrder === "asc" ? -1 : 1;
      if (valA > valB) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [issues, activeTab, deptFilter, severityFilter, search, sortBy, sortOrder]);

  const handleBulkAction = (action: "escalate" | "assign" | "complete") => {
    if (selectedIds.length === 0) return;

    let updates: Partial<CivicIssue> = {};
    if (action === "escalate") {
      updates = { severity: "CRITICAL", priority: "URGENT" };
    } else if (action === "assign") {
      updates = { status: "ASSIGNED", assignedOfficer: "System Bulk Dispatch Unit" };
    } else if (action === "complete") {
      updates = { status: "COMPLETED", updatedAt: new Date().toISOString() };
    }

    onBulkUpdate(selectedIds, updates);
    setSelectedIds([]); // Clear selection after action
  };

  const getStatusBadge = (status: IssueStatus) => {
    switch (status) {
      case "PENDING": return "bg-red-50 text-red-600 border-red-150";
      case "ASSIGNED": return "bg-sky-50 text-sky-600 border-sky-150";
      case "IN_PROGRESS": return "bg-amber-50 text-amber-600 border-amber-150 animate-pulse";
      case "COMPLETED": return "bg-emerald-50 text-emerald-600 border-emerald-150";
      default: return "bg-violet-50 text-violet-600 border-violet-150";
    }
  };

  const getSeverityBadge = (sev: IssueSeverity) => {
    switch (sev) {
      case "CRITICAL": return "text-red-600 bg-red-100/50";
      case "HIGH": return "text-amber-600 bg-amber-100/50";
      case "MEDIUM": return "text-sky-600 bg-sky-100/50";
      default: return "text-slate-500 bg-slate-100";
    }
  };

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="space-y-5">
      {/* Search and Filters Hub */}
      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-3 justify-between items-center">
          {/* Status Tabs */}
          <div className="flex bg-slate-50 p-1 rounded-xl border border-slate-100 w-full md:w-auto overflow-x-auto">
            {["All", "PENDING", "ASSIGNED", "IN_PROGRESS", "COMPLETED", "VERIFIED"].map((status) => (
              <button
                key={status}
                onClick={() => {
                  setActiveTab(status);
                  setSelectedIds([]);
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeTab === status
                    ? "bg-white text-slate-800 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {status === "All" ? "All Queue" : status}
              </button>
            ))}
          </div>

          {/* Search Field */}
          <div className="relative w-full md:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Search className="w-3.5 h-3.5" />
            </div>
            <input
              type="text"
              placeholder="Search by ID, keyword..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="block w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/10 text-xs"
            />
          </div>
        </div>

        {/* Secondary Filter Row */}
        <div className="flex flex-wrap items-center gap-3.5 pt-3.5 border-t border-slate-50 text-xs">
          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-semibold text-slate-500 uppercase tracking-wider text-[10px]">Filters</span>
          </div>

          {/* Department Filter Selector */}
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-600 font-medium focus:outline-none text-[11px]"
          >
            <option value="All">All Departments</option>
            <option value="Road">Roads Department</option>
            <option value="Water">Water Department</option>
            <option value="Electricity">Electricity Department</option>
            <option value="Sanitation">Sanitation Department</option>
            <option value="Traffic">Traffic Department</option>
          </select>

          {/* Severity Filter Selector */}
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-600 font-medium focus:outline-none text-[11px]"
          >
            <option value="All">All Severities</option>
            <option value="CRITICAL">CRITICAL only</option>
            <option value="HIGH">HIGH and higher</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="LOW">LOW</option>
          </select>

          {/* Sort trigger button */}
          <div className="ml-auto flex items-center gap-1.5">
            <button
              onClick={() => {
                if (sortBy === "date") {
                  setSortOrder(prev => prev === "asc" ? "desc" : "asc");
                } else {
                  setSortBy("date");
                  setSortOrder("desc");
                }
              }}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-[11px] font-medium transition-colors ${
                sortBy === "date" ? "bg-slate-900 text-white border-slate-900" : "bg-white border-slate-200 text-slate-600"
              }`}
            >
              <ArrowUpDown className="w-3 h-3" />
              <span>Created Date</span>
            </button>

            <button
              onClick={() => {
                if (sortBy === "severity") {
                  setSortOrder(prev => prev === "asc" ? "desc" : "asc");
                } else {
                  setSortBy("severity");
                  setSortOrder("desc");
                }
              }}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-[11px] font-medium transition-colors ${
                sortBy === "severity" ? "bg-slate-900 text-white border-slate-900" : "bg-white border-slate-200 text-slate-600"
              }`}
            >
              <ArrowUpDown className="w-3 h-3" />
              <span>Severity</span>
            </button>

            <button
              onClick={() => {
                if (sortBy === "upvotes") {
                  setSortOrder(prev => prev === "asc" ? "desc" : "asc");
                } else {
                  setSortBy("upvotes");
                  setSortOrder("desc");
                }
              }}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-[11px] font-medium transition-colors ${
                sortBy === "upvotes" ? "bg-slate-900 text-white border-slate-900" : "bg-white border-slate-200 text-slate-600"
              }`}
            >
              <ArrowUpDown className="w-3 h-3" />
              <span>Upvotes</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bulk Action Controls Bar (Triggered when items are checked) */}
      {selectedIds.length > 0 && (
        <div className="bg-slate-900 text-white p-4 rounded-xl shadow-lg border border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-3 animate-fade-in">
          <div className="flex items-center gap-2">
            <span className="p-1 bg-emerald-500 text-slate-950 rounded-md font-mono text-[10px] font-bold">
              {selectedIds.length} Checked
            </span>
            <p className="text-xs text-slate-300">Select bulk dispatch actions for these reports:</p>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => handleBulkAction("escalate")}
              className="px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white text-xs font-semibold rounded-lg flex items-center gap-1 shrink-0"
            >
              <AlertCircle className="w-3.5 h-3.5" />
              <span>Escalate Urgent</span>
            </button>
            <button
              onClick={() => handleBulkAction("assign")}
              className="px-3 py-1.5 bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold rounded-lg flex items-center gap-1 shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
              <span>Bulk AI Dispatch</span>
            </button>
            <button
              onClick={() => handleBulkAction("complete")}
              className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-xs font-bold rounded-lg flex items-center gap-1 shrink-0"
            >
              <Check className="w-3.5 h-3.5 stroke-[3]" />
              <span>Mark Complete</span>
            </button>
          </div>
        </div>
      )}

      {/* Main High-Density Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {processedIssues.length === 0 ? (
          <div className="p-16 text-center text-slate-400">
            <ListFilter className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-sm font-semibold text-slate-600">No reports found matching criteria</p>
            <p className="text-xs mt-1 text-slate-400">Try loosening your search filters or check status tabs.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-slate-700 text-xs">
              <thead className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                <tr>
                  <th className="p-4 w-12">
                    <input
                      type="checkbox"
                      checked={selectedIds.length === processedIssues.length && processedIssues.length > 0}
                      onChange={() => toggleSelectAll(processedIssues)}
                      className="rounded border-slate-300 text-emerald-500 focus:ring-emerald-500 bg-slate-150"
                    />
                  </th>
                  <th className="p-4">Report Details</th>
                  <th className="p-4">Department</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Threat Level</th>
                  <th className="p-4">Reporter</th>
                  <th className="p-4">Date Logged</th>
                  <th className="p-4 text-center">Desk</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {processedIssues.map((issue) => {
                  const isChecked = selectedIds.includes(issue.id);
                  return (
                    <tr 
                      key={issue.id}
                      className={`hover:bg-slate-50/50 transition-colors ${isChecked ? "bg-emerald-500/5 hover:bg-emerald-500/10" : ""}`}
                    >
                      <td className="p-4">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleSelectRow(issue.id)}
                          className="rounded border-slate-300 text-emerald-500 focus:ring-emerald-500 bg-slate-150"
                        />
                      </td>
                      <td className="p-4 max-w-sm">
                        <div className="flex gap-3">
                          {/* Image preview */}
                          <div className="w-10 h-10 bg-slate-100 rounded-lg overflow-hidden border border-slate-100 shrink-0">
                            <img src={issue.imageUrl} alt="" className="w-full h-full object-cover" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[10px] font-bold text-slate-400">{issue.id}</span>
                              <span className="text-[10px] text-slate-400">• Sector {issue.location.sector.split(" - ")[0].slice(-1)}</span>
                            </div>
                            <h4 className="font-bold text-slate-800 truncate mt-0.5">{issue.title}</h4>
                            <p className="text-[10px] text-slate-400 truncate mt-0.2">{issue.location.address}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 whitespace-nowrap">
                        <span className="px-2 py-1 bg-slate-100 rounded font-medium text-slate-600">
                          {issue.department}
                        </span>
                      </td>
                      <td className="p-4 whitespace-nowrap">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${getStatusBadge(issue.status)}`}>
                          {issue.status}
                        </span>
                      </td>
                      <td className="p-4 whitespace-nowrap">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${getSeverityBadge(issue.severity)}`}>
                          {issue.severity}
                        </span>
                      </td>
                      <td className="p-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <div className="w-5 h-5 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
                            {issue.reporter.avatarUrl ? (
                              <img src={issue.reporter.avatarUrl} alt="" className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-slate-500 text-[10px] font-bold">
                                {issue.reporter.name[0]}
                              </div>
                            )}
                          </div>
                          <span className="text-slate-600 font-medium truncate max-w-[100px]">{issue.reporter.name}</span>
                        </div>
                      </td>
                      <td className="p-4 whitespace-nowrap text-slate-500 text-[11px] font-mono">
                        {formatDate(issue.createdAt)}
                      </td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() => onSelectIssue(issue.id)}
                          className="p-1.5 hover:bg-slate-200 text-slate-500 hover:text-slate-900 rounded-lg transition-colors inline-flex items-center justify-center"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
