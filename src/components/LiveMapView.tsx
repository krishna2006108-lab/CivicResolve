import { useState, useMemo } from "react";
import { 
  MapPin, 
  Search, 
  Layers, 
  Flame, 
  Compass, 
  ZoomIn, 
  ZoomOut, 
  Maximize2,
  SlidersHorizontal,
  ChevronRight,
  Sparkles,
  Info
} from "lucide-react";
import { CivicIssue, Hotspot } from "../types";

interface LiveMapViewProps {
  issues: CivicIssue[];
  hotspots: Hotspot[];
  onSelectIssue: (id: string) => void;
}

export default function LiveMapView({ issues, hotspots, onSelectIssue }: LiveMapViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDept, setSelectedDept] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");
  const [showHotspots, setShowHotspots] = useState(false);
  const [showClusters, setShowClusters] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(12);
  const [activeMarker, setActiveMarker] = useState<CivicIssue | null>(null);

  // Sector coordinates bounding box inside Metropolis Sector GIS Vector Canvas
  // Map dimensions are mapped from lat/long to percent coordinates (0% - 100%)
  const minLat = 40.695;
  const maxLat = 40.745;
  const minLng = -74.030;
  const maxLng = -73.980;

  const mapToPercent = (lat: number, lng: number) => {
    // Prevent Division by Zero
    const x = ((lng - minLng) / (maxLng - minLng)) * 100;
    const y = (1 - (lat - minLat) / (maxLat - minLat)) * 100; // Invert Y for screen coords
    return { x: Math.min(95, Math.max(5, x)), y: Math.min(95, Math.max(5, y)) };
  };

  // Filter Issues
  const filteredIssues = useMemo(() => {
    return issues.filter((issue) => {
      const matchSearch = 
        issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        issue.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        issue.location.address.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchDept = selectedDept === "All" || issue.department === selectedDept;
      const matchStatus = selectedStatus === "All" || issue.status === selectedStatus;

      return matchSearch && matchDept && matchStatus;
    });
  }, [issues, searchQuery, selectedDept, selectedStatus]);

  // Handle marker clustering
  // If clustering is enabled, group issues that are in the same sector together
  const clusteredIssues = useMemo(() => {
    if (!showClusters) return filteredIssues.map(i => ({ ...i, isCluster: false, count: 1 }));

    const sectors: { [key: string]: CivicIssue[] } = {};
    filteredIssues.forEach((issue) => {
      const secName = issue.location.sector.split(" - ")[0];
      if (!sectors[secName]) sectors[secName] = [];
      sectors[secName].push(issue);
    });

    const result: any[] = [];
    Object.keys(sectors).forEach((sec) => {
      const items = sectors[sec];
      if (items.length > 1) {
        // Create cluster representation using the first item's coordinates
        result.push({
          ...items[0],
          isCluster: true,
          count: items.length,
          clusterItems: items
        });
      } else if (items.length === 1) {
        result.push({ ...items[0], isCluster: false, count: 1 });
      }
    });

    return result;
  }, [filteredIssues, showClusters]);

  const handleMarkerClick = (issue: any) => {
    if (issue.isCluster) {
      // Zoom into cluster and show standard markers
      setZoomLevel(prev => Math.min(15, prev + 1));
      setShowClusters(false);
    } else {
      setActiveMarker(issue);
    }
  };

  const getSeverityColor = (sev: string) => {
    switch (sev) {
      case "CRITICAL": return "bg-red-500 ring-red-400 text-red-500 border-red-200";
      case "HIGH": return "bg-amber-500 ring-amber-400 text-amber-500 border-amber-200";
      case "MEDIUM": return "bg-sky-500 ring-sky-400 text-sky-500 border-sky-200";
      default: return "bg-slate-400 ring-slate-300 text-slate-400 border-slate-200";
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-10rem)]">
      {/* Sidebar: Filters & Searches */}
      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between h-full">
        <div className="space-y-5 overflow-y-auto">
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Map Layer Control</span>
            </h3>
            
            {/* Search */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Search className="w-3.5 h-3.5" />
              </div>
              <input
                type="text"
                placeholder="Search location or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-xs transition-all"
              />
            </div>
          </div>

          {/* Department Filter */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Department Segment</label>
            <div className="grid grid-cols-2 gap-1.5">
              {["All", "Road", "Water", "Electricity", "Sanitation", "Traffic"].map((dept) => (
                <button
                  key={dept}
                  onClick={() => setSelectedDept(dept)}
                  className={`px-3 py-2 text-xs font-medium rounded-lg text-left transition-colors border ${
                    selectedDept === dept
                      ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
                      : "bg-slate-50 text-slate-600 border-slate-200/50 hover:bg-slate-100"
                  }`}
                >
                  {dept === "All" ? "All Departments" : dept}
                </button>
              ))}
            </div>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Resolution Status</label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="block w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-xs"
            >
              <option value="All">All Statuses</option>
              <option value="PENDING">Pending Approval</option>
              <option value="ASSIGNED">Assigned Crews</option>
              <option value="IN_PROGRESS">Active Operations</option>
              <option value="COMPLETED">Resolved Work</option>
              <option value="VERIFIED">Audited & Verified</option>
            </select>
          </div>

          {/* Analytical overlays */}
          <div className="pt-4 border-t border-slate-100 space-y-2">
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">GIS Analysis Overlays</label>
            
            <button
              onClick={() => setShowHotspots(!showHotspots)}
              className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-xs font-semibold transition-all ${
                showHotspots 
                  ? "bg-red-500/10 border-red-200 text-red-600" 
                  : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
              }`}
            >
              <div className="flex items-center gap-2">
                <Flame className={`w-4 h-4 ${showHotspots ? "animate-pulse" : ""}`} />
                <span>Show Hotspot Density</span>
              </div>
              <span className={`w-2 h-2 rounded-full ${showHotspots ? "bg-red-500 animate-ping" : "bg-slate-300"}`} />
            </button>

            <button
              onClick={() => setShowClusters(!showClusters)}
              className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-xs font-semibold transition-all ${
                showClusters 
                  ? "bg-sky-500/10 border-sky-200 text-sky-600" 
                  : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
              }`}
            >
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4" />
                <span>Cluster Dense Sectors</span>
              </div>
              <span className={`w-2 h-2 rounded-full ${showClusters ? "bg-sky-500" : "bg-slate-300"}`} />
            </button>
          </div>
        </div>

        {/* Info panel */}
        <div className="bg-emerald-50/50 p-3 rounded-xl border border-emerald-100 flex items-start gap-2.5">
          <Info className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <p className="text-[10px] text-slate-600 leading-relaxed">
            Metropolis Vector GIS aggregates citizen submittals into sector indices. Overlays re-evaluate automatically.
          </p>
        </div>
      </div>

      {/* Main Map Canvas */}
      <div className="bg-slate-50 rounded-2xl border border-slate-200/60 shadow-inner col-span-3 h-full relative overflow-hidden flex items-center justify-center">
        {/* SVG Base GIS Map Vector Layers */}
        <div className="absolute inset-0 select-none pointer-events-none opacity-40">
          {/* Grid lines */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#E2E8F0_1px,transparent_1px),linear-gradient(to_bottom,#E2E8F0_1px,transparent_1px)] bg-[size:30px_30px]" />
          
          {/* Simulated sector boundaries */}
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            {/* Sector A - Central */}
            <rect x="5" y="5" width="40" height="40" fill="transparent" stroke="#94A3B8" strokeWidth="0.2" strokeDasharray="1 1" />
            <text x="7" y="10" fill="#94A3B8" fontSize="1.5" fontFamily="monospace">SECTOR A - CENTRAL CORE</text>

            {/* Sector B - Waterfront */}
            <rect x="45" y="5" width="50" height="40" fill="transparent" stroke="#94A3B8" strokeWidth="0.2" strokeDasharray="1 1" />
            <text x="47" y="10" fill="#94A3B8" fontSize="1.5" fontFamily="monospace">SECTOR B - WATERFRONT</text>

            {/* Sector C - South */}
            <rect x="5" y="45" width="50" height="50" fill="transparent" stroke="#94A3B8" strokeWidth="0.2" strokeDasharray="1 1" />
            <text x="7" y="50" fill="#94A3B8" fontSize="1.5" fontFamily="monospace">SECTOR C - CENTRAL BUSINESS</text>

            {/* Sector D - Industrial */}
            <rect x="55" y="45" width="40" height="50" fill="transparent" stroke="#94A3B8" strokeWidth="0.2" strokeDasharray="1 1" />
            <text x="57" y="50" fill="#94A3B8" fontSize="1.5" fontFamily="monospace">SECTOR D - INDUSTRIAL PARK</text>

            {/* Simulated River Vector */}
            <path d="M 0 35 Q 30 40 50 65 T 100 80" fill="transparent" stroke="#BAE6FD" strokeWidth="3" opacity="0.6" />
            <path d="M 0 35 Q 30 40 50 65 T 100 80" fill="transparent" stroke="#38BDF8" strokeWidth="0.5" opacity="0.4" />
          </svg>
        </div>

        {/* Map Vector Streets Backdrop */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            {/* Simulated primary road vectors */}
            <line x1="5" y1="20" x2="95" y2="20" stroke="#64748B" strokeWidth="0.8" />
            <line x1="25" y1="5" x2="25" y2="95" stroke="#64748B" strokeWidth="0.8" />
            <line x1="5" y1="60" x2="95" y2="60" stroke="#64748B" strokeWidth="0.8" />
            <line x1="75" y1="5" x2="75" y2="95" stroke="#64748B" strokeWidth="0.8" />
          </svg>
        </div>

        {/* Live Heatmap Hotspots Overlay */}
        {showHotspots && (
          <div className="absolute inset-0 pointer-events-none animate-pulse-slow">
            {hotspots.map((h) => {
              const { x, y } = mapToPercent(h.lat, h.lng);
              const densityColor = h.density === "High" ? "from-red-500/40" : "from-amber-500/30";
              return (
                <div
                  key={h.id}
                  style={{ left: `${x}%`, top: `${y}%` }}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2"
                >
                  <div className={`w-32 h-32 rounded-full bg-gradient-radial ${densityColor} to-transparent blur-xl`} />
                  <div className="w-4 h-4 rounded-full bg-red-500/20 border border-red-500/30 animate-ping absolute top-14 left-14" />
                </div>
              );
            })}
          </div>
        )}

        {/* Map Navigation Utility Panel */}
        <div className="absolute top-4 left-4 flex flex-col bg-white border border-slate-200 shadow-lg rounded-xl overflow-hidden z-10 p-1">
          <button 
            onClick={() => setZoomLevel(prev => Math.min(18, prev + 1))}
            className="p-1.5 hover:bg-slate-100 text-slate-500 hover:text-slate-800 rounded-lg"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setZoomLevel(prev => Math.max(10, prev - 1))}
            className="p-1.5 hover:bg-slate-100 text-slate-500 hover:text-slate-800 rounded-lg border-t border-slate-100"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button className="p-1.5 hover:bg-slate-100 text-slate-500 hover:text-slate-800 rounded-lg border-t border-slate-100">
            <Compass className="w-4 h-4" />
          </button>
        </div>

        {/* Active Markers Overlay */}
        <div className="absolute inset-0 overflow-hidden">
          {clusteredIssues.map((issue) => {
            const { x, y } = mapToPercent(issue.location.lat, issue.location.lng);
            const sevColor = getSeverityColor(issue.severity);
            const isSelected = activeMarker?.id === issue.id;

            if (issue.isCluster) {
              return (
                <button
                  key={`cluster-${issue.id}`}
                  onClick={() => handleMarkerClick(issue)}
                  style={{ left: `${x}%`, top: `${y}%` }}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center bg-sky-500 text-white rounded-full font-mono text-xs font-bold w-9 h-9 border-2 border-white shadow-lg shadow-sky-500/30 hover:scale-105 active:scale-95 transition-all cursor-pointer animate-pulse-slow"
                >
                  {issue.count}
                </button>
              );
            }

            return (
              <button
                key={issue.id}
                onClick={() => handleMarkerClick(issue)}
                style={{ left: `${x}%`, top: `${y}%` }}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 z-15 group cursor-pointer transition-transform hover:scale-110"
              >
                {/* Visual marker */}
                <div className="relative">
                  {/* Ping Animation for Urgent items */}
                  {(issue.severity === "CRITICAL" || issue.priority === "URGENT") && (
                    <span className="absolute -inset-1.5 rounded-full bg-red-400 animate-ping opacity-45" />
                  )}

                  <div className={`p-2 rounded-full border-2 bg-white text-slate-900 shadow-md transition-all ${
                    isSelected ? "ring-4 ring-emerald-500/20 border-emerald-500" : "border-slate-100 hover:border-slate-300"
                  }`}>
                    <MapPin className={`w-4 h-4 ${issue.severity === "CRITICAL" ? "text-red-500" : issue.severity === "HIGH" ? "text-amber-500" : "text-sky-500"}`} />
                  </div>
                </div>

                {/* Floating ID label */}
                <span className="hidden group-hover:block absolute top-9 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white text-[9px] font-mono px-1.5 py-0.5 rounded shadow-md whitespace-nowrap z-20">
                  {issue.id}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Marker Bottom/Right Details Drawer */}
        {activeMarker && (
          <div className="absolute bottom-4 right-4 max-w-sm bg-white border border-slate-200 rounded-2xl shadow-2xl z-20 p-4 animate-fade-in flex flex-col gap-3">
            <div className="flex justify-between items-start gap-3">
              <div>
                <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded ${
                  activeMarker.severity === "CRITICAL" 
                    ? "bg-red-50 text-red-600" 
                    : activeMarker.severity === "HIGH"
                      ? "bg-amber-50 text-amber-600"
                      : "bg-sky-50 text-sky-600"
                }`}>
                  {activeMarker.id} • {activeMarker.severity}
                </span>
                <h4 className="text-xs font-bold text-slate-900 mt-1.5 line-clamp-1">{activeMarker.title}</h4>
                <p className="text-[10px] text-slate-500 mt-0.5 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-slate-400" />
                  <span className="truncate">{activeMarker.location.address}</span>
                </p>
              </div>
              <button 
                onClick={() => setActiveMarker(null)}
                className="text-slate-400 hover:text-slate-600 text-xs p-1"
              >
                ✕
              </button>
            </div>

            <div className="flex gap-3">
              <div className="w-16 h-16 rounded-lg bg-slate-100 overflow-hidden shrink-0 border border-slate-100">
                <img 
                  src={activeMarker.imageUrl} 
                  alt={activeMarker.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="text-[11px] text-slate-600 line-clamp-3 leading-relaxed">
                {activeMarker.description}
              </div>
            </div>

            <div className="flex justify-between items-center pt-2.5 border-t border-slate-100">
              <span className="text-[10px] font-medium text-slate-500">
                SLA Estimate: <span className="font-bold text-slate-700">{activeMarker.estimatedResponseTime}</span>
              </span>
              <button
                onClick={() => onSelectIssue(activeMarker.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 text-white rounded-lg text-[10px] font-bold hover:bg-slate-800 transition-colors"
              >
                <span>Operational Desk</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
