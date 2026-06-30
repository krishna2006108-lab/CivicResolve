import { useState, useTransition } from "react";
import AuthView from "./components/AuthView";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import DashboardView from "./components/DashboardView";
import LiveMapView from "./components/LiveMapView";
import IssueQueueView from "./components/IssueQueueView";
import IssueDetailsView from "./components/IssueDetailsView";
import AIInsightsView from "./components/AIInsightsView";
import DepartmentDashboardView from "./components/DepartmentDashboardView";
import AnalyticsView from "./components/AnalyticsView";
import SettingsView from "./components/SettingsView";

import { 
  INITIAL_CIVIC_ISSUES, 
  INITIAL_DEPARTMENT_METRICS, 
  INITIAL_HOTSPOTS, 
  INITIAL_AI_RECOMMENDATIONS, 
  INITIAL_NOTIFICATIONS 
} from "./data";

import { CivicIssue, UserProfile, CivicNotification, DepartmentType } from "./types";

export default function App() {
  // Authentication & Session
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [profile, setProfile] = useState<UserProfile>({
    id: "U-101",
    name: "Director Sarah Vance",
    email: "sarah.vance@metropolis.gov",
    role: "City Admin",
    phone: "+1 (555) 901-2026"
  });

  // Navigation and Layout Tabs
  const [currentTab, setTab] = useState("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(null);

  // Database Caches State
  const [issues, setIssues] = useState<CivicIssue[]>(INITIAL_CIVIC_ISSUES);
  const [metrics, setMetrics] = useState(INITIAL_DEPARTMENT_METRICS);
  const [notifications, setNotifications] = useState<CivicNotification[]>(INITIAL_NOTIFICATIONS);

  // Search Query Filter state (from global top header search bar)
  const [searchQuery, setSearchQuery] = useState("");

  // Transitions
  const [isPending, startTransition] = useTransition();

  // Reset database back to factory mock datasets
  const handleResetDatabase = () => {
    setIssues(INITIAL_CIVIC_ISSUES);
    setMetrics(INITIAL_DEPARTMENT_METRICS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setTab("dashboard");
    setSelectedIssueId(null);
  };

  // Auth togglers
  const handleLoginSuccess = (userProfile: UserProfile) => {
    setProfile(userProfile);
    setIsAuthenticated(true);
    setTab("dashboard");
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setSelectedIssueId(null);
  };

  // Notification actions
  const handleMarkNotifRead = (id: string) => {
    setNotifications(prev =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleClearAllNotifs = () => {
    setNotifications([]);
  };

  // Issue CRUD and bulk interactions
  const handleAddIssue = (newIssue: CivicIssue) => {
    setIssues(prev => [newIssue, ...prev]);

    // Push new alerts for all administrators to experience live notifications!
    const alertId = `NOTIF-${Date.now()}`;
    const newAlert: CivicNotification = {
      id: alertId,
      title: "New Crisis Logged",
      body: `Incident ${newIssue.id} classified as ${newIssue.severity} priority. Allocated to ${newIssue.department} Department.`,
      timestamp: new Date().toISOString(),
      read: false,
      type: "critical",
      relatedIssueId: newIssue.id
    };
    setNotifications(prev => [newAlert, ...prev]);
  };

  const handleUpdateIssue = (updated: CivicIssue) => {
    setIssues(prev => prev.map(i => i.id === updated.id ? updated : i));

    // Also push real-time notifications about dispatch modifications!
    const alertId = `NOTIF-${Date.now()}`;
    const updateAlert: CivicNotification = {
      id: alertId,
      title: "SLA Field Dispatch Synced",
      body: `Ticket ${updated.id} status modified to ${updated.status}. Assigned Crew: ${updated.assignedOfficer || "Unassigned"}.`,
      timestamp: new Date().toISOString(),
      read: false,
      type: "assignment",
      relatedIssueId: updated.id
    };
    setNotifications(prev => [updateAlert, ...prev]);
  };

  const handleBulkUpdateIssues = (ids: string[], updates: Partial<CivicIssue>) => {
    setIssues(prev => 
      prev.map(i => ids.includes(i.id) ? { ...i, ...updates, updatedAt: new Date().toISOString() } : i)
    );

    const alertId = `NOTIF-${Date.now()}`;
    const bulkAlert: CivicNotification = {
      id: alertId,
      title: "Bulk Operational Sync",
      body: `Dispatcher executed bulk actions on ${ids.length} incidents. State indices re-balanced automatically.`,
      timestamp: new Date().toISOString(),
      read: false,
      type: "assignment"
    };
    setNotifications(prev => [bulkAlert, ...prev]);
  };

  // Department Mobilization Simulation Handlers
  const handleTriggerDepartmentAudit = (deptId: DepartmentType) => {
    const updatedMetrics = metrics.map((m) => {
      if (m.id === deptId) {
        return {
          ...m,
          performanceScore: Math.min(100, m.performanceScore + 2),
          completedIssues: m.completedIssues + 1
        };
      }
      return m;
    });
    setMetrics(updatedMetrics);

    const alertId = `NOTIF-${Date.now()}`;
    const auditAlert: CivicNotification = {
      id: alertId,
      title: "SLA Department Audit Generated",
      body: `SLA compliance report successfully exported for the ${deptId} Division. Score logged.`,
      timestamp: new Date().toISOString(),
      read: false,
      type: "assignment"
    };
    setNotifications(prev => [auditAlert, ...prev]);
  };

  const handleRebalanceCrews = (deptId: DepartmentType) => {
    const updatedMetrics = metrics.map((m) => {
      if (m.id === deptId) {
        return {
          ...m,
          assignedIssues: Math.max(1, m.assignedIssues - 1),
          performanceScore: Math.min(100, m.performanceScore + 3)
        };
      }
      return m;
    });
    setMetrics(updatedMetrics);

    const alertId = `NOTIF-${Date.now()}`;
    const rebalanceAlert: CivicNotification = {
      id: alertId,
      title: "Crew Load Rebalanced",
      body: `Gemini cognitive routing rebalanced workload vectors for the ${deptId} Division. Efficiency indices optimal.`,
      timestamp: new Date().toISOString(),
      read: false,
      type: "assignment"
    };
    setNotifications(prev => [rebalanceAlert, ...prev]);
  };

  // Jump to specific issue details from notifications or maps
  const handleJumpToIssue = (id: string) => {
    setSelectedIssueId(id);
    setTab("queue");
  };

  // Main UI router
  const renderTabContent = () => {
    if (selectedIssueId) {
      const selectedIssue = issues.find(i => i.id === selectedIssueId);
      if (selectedIssue) {
        return (
          <IssueDetailsView 
            issue={selectedIssue}
            onBack={() => setSelectedIssueId(null)}
            onUpdateIssue={handleUpdateIssue}
          />
        );
      }
    }

    switch (currentTab) {
      case "dashboard":
        return (
          <DashboardView 
            issues={issues}
            metrics={metrics}
            recommendations={INITIAL_AI_RECOMMENDATIONS}
            onSelectIssue={handleJumpToIssue}
            onAddIssue={handleAddIssue}
            setTab={setTab}
          />
        );
      case "map":
        return (
          <LiveMapView 
            issues={issues}
            hotspots={INITIAL_HOTSPOTS}
            onSelectIssue={handleJumpToIssue}
          />
        );
      case "queue":
        return (
          <IssueQueueView 
            issues={issues}
            onSelectIssue={handleJumpToIssue}
            onBulkUpdate={handleBulkUpdateIssues}
          />
        );
      case "insights":
        return (
          <AIInsightsView 
            issues={issues}
            hotspots={INITIAL_HOTSPOTS}
            recommendations={INITIAL_AI_RECOMMENDATIONS}
          />
        );
      case "departments":
        return (
          <DepartmentDashboardView 
            metrics={metrics}
            onTriggerAudit={handleTriggerDepartmentAudit}
            onRebalanceCrews={handleRebalanceCrews}
          />
        );
      case "analytics":
        return <AnalyticsView issues={issues} />;
      case "settings":
        return (
          <SettingsView 
            profile={profile}
            setProfile={setProfile}
            onResetDatabase={handleResetDatabase}
          />
        );
      default:
        return <div>Blank view</div>;
    }
  };

  // If not authenticated, force Stripe-style Authentication View
  if (!isAuthenticated) {
    return <AuthView onLoginSuccess={handleLoginSuccess} />;
  }

  // Active Tab Human Header title mapped
  const pageTitles: { [key: string]: string } = {
    dashboard: "Command Overview",
    map: "Metropolis Sector GIS Map",
    queue: "Audited Municipal Incident Queue",
    insights: "Cognitive Trends & Preventative Maintenance Insights",
    departments: "Division Service Level Agreement (SLA) Matrix",
    analytics: "Municipal SLA & Cost-Savings Analytical Hub",
    settings: "Metropolis Administrator Credentials Settings"
  };

  const getPageHeaderTitle = () => {
    if (selectedIssueId) {
      return `Operational Dispatch Incident: #${selectedIssueId}`;
    }
    return pageTitles[currentTab] || "Civic Intelligence Platform";
  };

  return (
    <div className="min-h-screen bg-white font-sans flex text-slate-900">
      {/* Sidebar Navigation */}
      <Sidebar 
        currentTab={currentTab}
        setTab={(t) => {
          setSelectedIssueId(null);
          setTab(t);
        }}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
        profile={profile}
        setProfile={setProfile}
        onLogout={handleLogout}
      />

      {/* Main Right Side Content Container */}
      <div 
        className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ${
          sidebarCollapsed ? "ml-16" : "ml-64"
        }`}
      >
        {/* Sticky Header Nav */}
        <Header 
          title={getPageHeaderTitle()}
          notifications={notifications}
          onMarkRead={handleMarkNotifRead}
          onClearAll={handleClearAllNotifs}
          onSelectIssue={handleJumpToIssue}
          onSearchChange={setSearchQuery}
        />

        {/* Scrollable Workspace Stage */}
        <main className="p-6 flex-1 max-w-[1600px] w-full mx-auto animate-fade-in">
          {renderTabContent()}
        </main>
      </div>
    </div>
  );
}
