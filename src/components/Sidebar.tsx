import { 
  Shield, 
  Map, 
  ListTodo, 
  BrainCircuit, 
  Building2, 
  BarChart3, 
  Settings, 
  ChevronLeft, 
  ChevronRight, 
  LogOut,
  UserCheck
} from "lucide-react";
import { UserRole, UserProfile } from "../types";

interface SidebarProps {
  currentTab: string;
  setTab: (tab: string) => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  profile: UserProfile;
  setProfile: (profile: UserProfile) => void;
  onLogout: () => void;
}

export default function Sidebar({
  currentTab,
  setTab,
  collapsed,
  setCollapsed,
  profile,
  setProfile,
  onLogout,
}: SidebarProps) {
  
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: Building2, roles: ["City Admin", "Department Manager", "Field Officer"] },
    { id: "map", label: "Live Map", icon: Map, roles: ["City Admin", "Department Manager"] },
    { id: "queue", label: "Issue Queue", icon: ListTodo, roles: ["City Admin", "Department Manager", "Field Officer"] },
    { id: "insights", label: "AI Insights", icon: BrainCircuit, roles: ["City Admin", "Department Manager"] },
    { id: "departments", label: "Departments", icon: Building2, roles: ["City Admin", "Department Manager"] },
    { id: "analytics", label: "Analytics Hub", icon: BarChart3, roles: ["City Admin", "Department Manager"] },
    { id: "settings", label: "Settings", icon: Settings, roles: ["City Admin", "Department Manager", "Field Officer"] },
  ];

  const handleRoleToggle = (newRole: UserRole) => {
    let dept = undefined;
    if (newRole === "Department Manager") {
      dept = "Water";
    } else if (newRole === "Field Officer") {
      dept = "Road";
    }
    setProfile({
      ...profile,
      role: newRole,
      name: newRole === "City Admin" 
        ? "Director Sarah Vance" 
        : newRole === "Department Manager" 
          ? "Manager Robert Chen" 
          : "Officer Dave Martinez",
      department: dept
    });
  };

  const visibleMenuItems = menuItems.filter(item => item.roles.includes(profile.role));

  return (
    <aside 
      className={`fixed top-0 left-0 h-screen bg-[#F8FAFC] border-r border-slate-100 flex flex-col justify-between transition-all duration-300 z-30 ${
        collapsed ? "w-16" : "w-64"
      }`}
    >
      {/* Brand Header */}
      <div>
        <div className="flex items-center gap-3 px-5 py-6 border-b border-slate-100/80 overflow-hidden">
          <div className="w-8 h-8 bg-[#22C55E] rounded-lg flex items-center justify-center text-white shadow-sm shrink-0">
            <Shield className="w-4 h-4" />
          </div>
          {!collapsed && (
            <span className="font-bold text-base tracking-tight text-slate-900 whitespace-nowrap">
              CommunityHero <span className="text-[#22C55E] font-semibold text-xs px-1.5 py-0.5 bg-green-50 rounded border border-green-100 ml-1">AI</span>
            </span>
          )}
        </div>

        {/* User Identity Banner */}
        <div className="p-3 border-b border-slate-100/80">
          <div className={`flex items-center gap-3 p-2.5 bg-slate-100 rounded-xl overflow-hidden ${collapsed ? "justify-center" : ""}`}>
            <div className="w-8 h-8 rounded-lg bg-[#22C55E]/10 flex items-center justify-center text-[#22C55E] border border-[#22C55E]/20 font-semibold text-sm shrink-0">
              {profile.name[0]}
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-800 truncate">{profile.name}</p>
                <div className="flex items-center gap-1 mt-0.5">
                  <span className={`text-[9px] px-1.5 py-0.2 rounded-full font-medium ${
                    profile.role === "City Admin" 
                      ? "bg-green-50 text-[#22C55E] border border-green-100" 
                      : profile.role === "Department Manager" 
                        ? "bg-sky-50 text-sky-600 border border-sky-100" 
                        : "bg-amber-50 text-amber-600 border border-amber-100"
                  }`}>
                    {profile.role}
                  </span>
                  {profile.department && (
                    <span className="text-[9px] text-slate-400 truncate">
                      ({profile.department})
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="p-3 space-y-1">
          {visibleMenuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all group relative cursor-pointer ${
                  isActive 
                    ? "bg-white text-[#22C55E] border border-slate-200 shadow-sm" 
                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-100"
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 transition-transform ${isActive ? "text-[#22C55E]" : "text-slate-400 group-hover:scale-105"}`} />
                {!collapsed && <span className="truncate">{item.label}</span>}
                {isActive && !collapsed && (
                  <span className="absolute right-3 w-1.5 h-1.5 rounded-full bg-[#22C55E] shadow-sm" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Role Switcher & Expand/Collapse Toggle */}
      <div className="p-3 border-t border-slate-100 space-y-3">
        {/* Role Switcher (Visible when expanded) */}
        {!collapsed && (
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/60">
            <div className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
              <UserCheck className="w-3.5 h-3.5 text-slate-400" />
              <span>Sandbox Role Trigger</span>
            </div>
            <div className="grid grid-cols-1 gap-1">
              {(["City Admin", "Department Manager", "Field Officer"] as UserRole[]).map((r) => (
                <button
                  key={r}
                  onClick={() => handleRoleToggle(r)}
                  className={`w-full text-left text-[11px] px-2.5 py-1.5 rounded-md transition-colors font-medium truncate cursor-pointer ${
                    profile.role === r 
                      ? "bg-white text-[#22C55E] border border-slate-200 shadow-sm font-semibold" 
                      : "text-slate-500 hover:text-slate-800 hover:bg-slate-100"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Collapsing Toggle & Logout */}
        <div className="space-y-1">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center justify-center py-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>

          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 py-2 text-xs font-semibold text-slate-500 hover:text-red-600 rounded-xl hover:bg-red-50 transition-all group cursor-pointer"
          >
            <LogOut className="w-4 h-4 shrink-0 text-slate-400 group-hover:translate-x-0.5 transition-transform group-hover:text-red-500" />
            {!collapsed && <span>Exit Dashboard</span>}
          </button>
        </div>
      </div>
    </aside>
  );
}
