import { useState, useRef, useEffect } from "react";
import { 
  Bell, 
  Search, 
  Calendar, 
  CheckCheck, 
  Trash2, 
  AlertOctagon, 
  CheckCircle, 
  Users, 
  FileText 
} from "lucide-react";
import { CivicNotification } from "../types";

interface HeaderProps {
  notifications: CivicNotification[];
  onMarkRead: (id: string) => void;
  onClearAll: () => void;
  onSelectIssue: (id: string) => void;
  onSearchChange: (val: string) => void;
  title: string;
}

export default function Header({
  notifications,
  onMarkRead,
  onClearAll,
  onSelectIssue,
  onSearchChange,
  title,
}: HeaderProps) {
  const [showNotif, setShowNotif] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotif(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const formatTimestamp = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const formattedDate = new Date("2026-06-30T11:18:11-07:00").toLocaleDateString(
    "en-US",
    { weekday: "short", month: "short", day: "numeric", year: "numeric" }
  );

  return (
    <header className="sticky top-0 right-0 left-0 bg-white/80 backdrop-blur-md border-b border-slate-100 h-16 flex items-center justify-between px-8 z-20">
      {/* Title & Path */}
      <div className="flex flex-col">
        <h1 className="text-sm font-bold text-slate-900 tracking-tight leading-tight">
          {title}
        </h1>
        <p className="text-[10px] text-slate-400 hidden sm:block">
          Real-time civic intelligence & response network
        </p>
      </div>

      {/* Utilities */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative max-w-xs hidden sm:block">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Search reports, assets, ID..."
            onChange={(e) => onSearchChange(e.target.value)}
            className="bg-slate-50 border-none rounded-full py-2 pl-10 pr-4 text-xs w-64 focus:ring-1 focus:ring-[#22C55E] outline-none transition-all"
          />
        </div>

        {/* Calendar Date */}
        <div className="flex items-center gap-1.5 text-slate-500 text-xs font-medium border-r border-slate-100 pr-4">
          <Calendar className="w-3.5 h-3.5 text-slate-400" />
          <span>{formattedDate}</span>
        </div>

        {/* Notifications Hub */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setShowNotif(!showNotif)}
            className="p-2 text-slate-500 hover:text-slate-800 rounded-xl hover:bg-slate-100 transition-colors relative"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-white font-semibold text-[9px] rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown Drawer */}
          {showNotif && (
            <div className="absolute right-0 mt-2.5 w-80 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 overflow-hidden">
              {/* Notif Header */}
              <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <span className="text-xs font-bold text-slate-800">Municipal Signal Log</span>
                <div className="flex gap-2">
                  <button
                    onClick={onClearAll}
                    className="flex items-center gap-1 text-[10px] text-slate-400 hover:text-red-500"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Clear All</span>
                  </button>
                </div>
              </div>

              {/* Notif List */}
              <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                {notifications.length === 0 ? (
                  <div className="p-8 text-center text-slate-400">
                    <CheckCircle className="w-8 h-8 text-emerald-400 mx-auto mb-2 opacity-60" />
                    <p className="text-xs font-medium">All systems normal</p>
                    <p className="text-[10px] mt-0.5">No active alerts logged.</p>
                  </div>
                ) : (
                  notifications.map((n) => {
                    let Icon = FileText;
                    let color = "text-sky-500 bg-sky-50";
                    if (n.type === "critical") {
                      Icon = AlertOctagon;
                      color = "text-red-500 bg-red-50 animate-pulse";
                    } else if (n.type === "assignment") {
                      Icon = Users;
                      color = "text-amber-500 bg-amber-50";
                    }

                    return (
                      <div
                        key={n.id}
                        className={`p-3.5 hover:bg-slate-50 transition-colors flex gap-3 cursor-pointer ${
                          !n.read ? "bg-slate-50/40" : ""
                        }`}
                        onClick={() => {
                          onMarkRead(n.id);
                          if (n.relatedIssueId) {
                            onSelectIssue(n.relatedIssueId);
                          }
                          setShowNotif(false);
                        }}
                      >
                        <div className={`p-1.5 rounded-lg shrink-0 w-8 h-8 flex items-center justify-center ${color}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex justify-between items-start gap-1">
                            <p className={`text-xs truncate ${!n.read ? "font-bold text-slate-900" : "text-slate-600"}`}>
                              {n.title}
                            </p>
                            <span className="text-[9px] text-slate-400 whitespace-nowrap">
                              {formatTimestamp(n.timestamp)}
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-500 line-clamp-2 mt-0.5">
                            {n.body}
                          </p>
                          {!n.read && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onMarkRead(n.id);
                              }}
                              className="mt-1.5 flex items-center gap-1 text-[9px] text-emerald-500 hover:text-emerald-600"
                            >
                              <CheckCheck className="w-3 h-3" />
                              <span>Acknowledge</span>
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
