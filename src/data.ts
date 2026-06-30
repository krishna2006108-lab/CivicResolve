import { CivicIssue, DepartmentMetrics, Hotspot, AIRecommendation, CivicNotification } from "./types";

// Helper to generate ISO strings relative to current time
const daysAgo = (days: number): string => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString();
};

const hoursAgo = (hours: number): string => {
  const date = new Date();
  date.setHours(date.getHours() - hours);
  return date.toISOString();
};

export const INITIAL_DEPARTMENT_METRICS: DepartmentMetrics[] = [
  {
    id: "Road",
    name: "Roads & Transportation",
    icon: "Truck",
    color: "#22C55E",
    openIssues: 14,
    assignedIssues: 8,
    completedIssues: 112,
    averageResolutionTime: "8.5 Hours",
    performanceScore: 94,
  },
  {
    id: "Water",
    name: "Water & Sanitation",
    icon: "Droplets",
    color: "#0EA5E9",
    openIssues: 7,
    assignedIssues: 5,
    completedIssues: 89,
    averageResolutionTime: "4.2 Hours",
    performanceScore: 97,
  },
  {
    id: "Electricity",
    name: "Electricity & Power",
    icon: "Zap",
    color: "#FBB24F",
    openIssues: 5,
    assignedIssues: 4,
    completedIssues: 74,
    averageResolutionTime: "3.1 Hours",
    performanceScore: 98,
  },
  {
    id: "Sanitation",
    name: "Waste & Sanitation",
    icon: "Trash2",
    color: "#8B5CF6",
    openIssues: 19,
    assignedIssues: 12,
    completedIssues: 142,
    averageResolutionTime: "12.4 Hours",
    performanceScore: 89,
  },
  {
    id: "Traffic",
    name: "Traffic Management",
    icon: "AlertTriangle",
    color: "#F43F5E",
    openIssues: 4,
    assignedIssues: 3,
    completedIssues: 63,
    averageResolutionTime: "2.5 Hours",
    performanceScore: 96,
  }
];

export const INITIAL_HOTSPOTS: Hotspot[] = [
  {
    id: "HOTSPOT-01",
    sector: "Downtown Core - Sector A",
    issueCount: 24,
    density: "High",
    dominantCategory: "Pothole & Road Cracks",
    lat: 40.7128,
    lng: -74.0060,
  },
  {
    id: "HOTSPOT-02",
    sector: "Industrial District - Sector D",
    issueCount: 18,
    density: "High",
    dominantCategory: "Illegal Waste Dumping",
    lat: 40.7250,
    lng: -73.9910,
  },
  {
    id: "HOTSPOT-03",
    sector: "Suburban North - Sector F",
    issueCount: 9,
    density: "Medium",
    dominantCategory: "Water Leakage",
    lat: 40.7390,
    lng: -74.0150,
  },
  {
    id: "HOTSPOT-04",
    sector: "Waterfront - Sector B",
    issueCount: 15,
    density: "Medium",
    dominantCategory: "Streetlight Outages",
    lat: 40.7010,
    lng: -74.0220,
  }
];

export const INITIAL_AI_RECOMMENDATIONS: AIRecommendation[] = [
  {
    id: "REC-001",
    title: "Proactive Sewer Line Maintenance: Sector B",
    description: "Gemini predictive engine analyzes that Sector B's sewage reports have increased 42% over the last 14 days, indicating high risk of a subterranean line clog. Scheduled vacuum flushing can prevent sewage backups.",
    impact: "Prevents immediate overflow risks for 1,200 commercial structures.",
    confidence: 96,
    category: "Preventative Maintenance",
  },
  {
    id: "REC-002",
    title: "Optimize Dispatch Route: Roads Sector A & C",
    description: "Group the 8 open pothole tickets in Sector A and 4 in Sector C into a single joint maintenance run. Analysis suggests a 35% fuel saving and 4-hour reduced crew operational overlap.",
    impact: "Saves $480 in municipal overhead and expedites 12 resolution tickets.",
    confidence: 91,
    category: "Resource Allocation",
  },
  {
    id: "REC-003",
    title: "Emergency Streetlight Installation: Sector D Outer",
    description: "Correlation between 6 reported streetlight outages and localized vehicle fender-benders indicates Sector D's dark corridors represent a critical citizen hazard. Recommend high-intensity solar LED replacement.",
    impact: "Reduces localized motor vehicle incidents by an estimated 75%.",
    confidence: 88,
    category: "Citizen Safety",
  }
];

export const INITIAL_NOTIFICATIONS: CivicNotification[] = [
  {
    id: "NOTIF-1",
    title: "CRITICAL ALERT: Main Water Valve Burst",
    body: "Water pressure dropping rapidly in Sector C. High flood warning near Pine Ave. Instant assignment requested.",
    type: "critical",
    timestamp: hoursAgo(1),
    read: false,
    relatedIssueId: "ISSUE-101",
  },
  {
    id: "NOTIF-2",
    title: "New Assignment: Electricity Department",
    body: "You have been assigned to review and dispatch a team for 'Flickering High-Voltage Transformer on Oak Street'.",
    type: "assignment",
    timestamp: hoursAgo(4),
    read: false,
    relatedIssueId: "ISSUE-103",
  },
  {
    id: "NOTIF-3",
    title: "Issue Verified by Citizen",
    body: "Reporter Jane Doe has verified the repair work on 'Sewer Clog near Market Mall' as fully resolved. Ticket closed.",
    type: "status_change",
    timestamp: daysAgo(1),
    read: true,
    relatedIssueId: "ISSUE-104",
  }
];

export const INITIAL_CIVIC_ISSUES: CivicIssue[] = [
  {
    id: "ISSUE-101",
    title: "Water Main Rupture & Street Flooding",
    description: "The main culinary water pipeline has suffered a complete rupture. Water is shooting out of the sidewalk asphalt, causing significant sheet flooding onto Pine Street. The local water pressure in surrounding apartment blocks has collapsed. Commuters are experiencing heavy delays, and there's a safety hazard for pedestrians.",
    category: "Water Main Leakage",
    status: "PENDING",
    severity: "CRITICAL",
    priority: "URGENT",
    department: "Water",
    riskLevel: "SEVERE",
    estimatedResponseTime: "45 Minutes",
    publicImpact: "High danger of localized road subsidence, basement flooding in 4 adjacent high-rises, and total tap water pressure collapse.",
    reasoning: "Uncontrolled clean water discharge at high volume is eroding road foundations. Immediate mechanical valve isolation and heavy crew dispatch is imperative.",
    summary: "Urgent deployment of Water Service Crew to locate and isolate the Sector C primary lock-valve on Pine Street, followed by asphalt excavation and pipe sleeve replacement.",
    reporter: {
      name: "Marcus Aurelius",
      email: "marcus.aurelius@gmail.com",
      phone: "+1 (555) 019-2834",
      avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120"
    },
    location: {
      lat: 40.7128,
      lng: -74.0060,
      address: "128 Pine Street, Sector C",
      sector: "Sector C - Central Business"
    },
    createdAt: hoursAgo(1),
    updatedAt: hoursAgo(1),
    imageUrl: "https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&q=80&w=600",
    timeline: [
      {
        id: "T-1",
        status: "PENDING",
        title: "Report Submitted by Citizen",
        description: "Citizen reported massive water geyser through sidewalk asphalt on Pine St.",
        date: hoursAgo(1),
        actor: "Citizen: Marcus Aurelius"
      },
      {
        id: "T-2",
        status: "PENDING",
        title: "AI Analysis Completed",
        description: "CommunityHero AI processed the image and text: automatically classified category as Water Leak, determined SEVERE risk level, and assigned priority as URGENT.",
        date: hoursAgo(0.9),
        actor: "AI Agent"
      }
    ],
    upvotes: 42,
    commentsCount: 9,
    communityReportsCount: 4,
    riskScore: 92
  },
  {
    id: "ISSUE-102",
    title: "Deep Pothole Gridlock Hazard",
    description: "A very deep, wide pothole has developed right in the middle of the active transit lane on Metro Boulevard. Multiple vehicles have suffered tyre punctures and alignment damage over the last 24 hours. Cars are swerving violently into the opposite lane to avoid it, creating extreme danger of a head-on collision during rush hour.",
    category: "Pothole & Road Cracks",
    status: "ASSIGNED",
    severity: "HIGH",
    priority: "HIGH",
    department: "Road",
    riskLevel: "HIGH",
    estimatedResponseTime: "4 Hours",
    publicImpact: "Heavy delays in commuter express lane. Swerving behavior creates a critical public safety threat with potential for severe collisions.",
    reasoning: "High-speed road segment containing a deep cavity causes structural vehicle damage and prompts erratic driving decisions.",
    summary: "Dispatch a fast-response asphalt patch unit with cold-mix compound to fill the cavity, followed by structural leveling and compaction.",
    reporter: {
      name: "Sarah Jenkins",
      email: "sarah.j@outlook.com",
      phone: "+1 (555) 014-9988",
      avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120"
    },
    location: {
      lat: 40.7250,
      lng: -73.9910,
      address: "412 Metro Boulevard, Sector A",
      sector: "Sector A - Downtown Core"
    },
    createdAt: hoursAgo(6),
    updatedAt: hoursAgo(3),
    imageUrl: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&q=80&w=600",
    timeline: [
      {
        id: "T-102-1",
        status: "PENDING",
        title: "Report Submitted",
        description: "Citizen reported deep pothole on lane 2 of Metro Boulevard.",
        date: hoursAgo(6),
        actor: "Citizen: Sarah Jenkins"
      },
      {
        id: "T-102-2",
        status: "ASSIGNED",
        title: "Assigned to Roads Department",
        description: "City Admin reviewed AI analysis and dispatched the ticket to Roads & Transportation Department.",
        date: hoursAgo(3),
        actor: "Admin: City Hub Manager"
      }
    ],
    upvotes: 28,
    commentsCount: 4,
    communityReportsCount: 1,
    riskScore: 78,
    assignedOfficer: "Officer Dave Martinez (Road Unit 4)"
  },
  {
    id: "ISSUE-103",
    title: "Exposed High-Voltage Transformer Box",
    description: "The primary electrical transformer distribution cabinet on the corner of Elm Street has been struck, likely by a commercial vehicle. The metal doors are completely bent open, exposing high-voltage terminal lines and fuses directly to the sidewalk. Heavy rainfall is forecast for tonight, raising severe risk of a massive short-circuit, localized grid blackout, or lethal electrocution.",
    category: "Electrical Grid Outage",
    status: "IN_PROGRESS",
    severity: "CRITICAL",
    priority: "URGENT",
    department: "Electricity",
    riskLevel: "SEVERE",
    estimatedResponseTime: "1 Hour",
    publicImpact: "Extremely high safety risk to pedestrians (especially children). Rainfall raises immediate high-voltage spark hazard, potentially knocking out grid power to Sector E.",
    reasoning: "Unshielded high-voltage equipment exposed to open-air public thoroughfares under wet weather forecasts is a top-tier safety breach.",
    summary: "Deploy electrical emergency technicians to shut down and isolate the terminal box safely, repair/replace the security cabinet, and restore insulated casing.",
    reporter: {
      name: "Liam O'Connor",
      email: "liam.oconnor@yahoo.com",
      phone: "+1 (555) 012-1144",
      avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120"
    },
    location: {
      lat: 40.7390,
      lng: -74.0150,
      address: "Corner of Elm St & 5th Ave, Sector E",
      sector: "Sector E - Residential North"
    },
    createdAt: hoursAgo(12),
    updatedAt: hoursAgo(10),
    imageUrl: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=600",
    timeline: [
      {
        id: "T-103-1",
        status: "PENDING",
        title: "Report Logged",
        description: "Citizen submitted report showing smashed door and sparks from cabinet.",
        date: hoursAgo(12),
        actor: "Citizen: Liam O'Connor"
      },
      {
        id: "T-103-2",
        status: "ASSIGNED",
        title: "Dispatched to Electricity Response Unit",
        description: "AI designated issue as Electricity department, severe priority. Admin dispatched power technicians.",
        date: hoursAgo(11),
        actor: "Admin: City Hub Manager"
      },
      {
        id: "T-103-3",
        status: "IN_PROGRESS",
        title: "Crew Arrived on Site",
        description: "Electricity Unit 2 arrived on site, set up perimeter cones, and initiated power decoupling sequence.",
        date: hoursAgo(10),
        actor: "Officer: Team Leader Chen"
      }
    ],
    upvotes: 56,
    commentsCount: 12,
    communityReportsCount: 8,
    riskScore: 95,
    assignedOfficer: "Electrical Service Unit 2 (Chen & Vance)"
  },
  {
    id: "ISSUE-104",
    title: "Illegal Toxic Waste Dumping",
    description: "Multiple plastic barrels containing unknown chemical sludge have been dumped overnight along the forestry lane behind the Industrial Park. The barrels are leaking a strong pungent chemical odor, causing dead vegetation on the surrounding soil. This is close to a local creek that feeds into the municipal drinking reservoir, raising intense ecological and health concerns.",
    category: "Illegal Waste Dumping",
    status: "COMPLETED",
    severity: "HIGH",
    priority: "HIGH",
    department: "Sanitation",
    riskLevel: "HIGH",
    estimatedResponseTime: "8 Hours",
    publicImpact: "Chemical seepage threatens water table, native wildlife, and municipal reservoir purity.",
    reasoning: "Industrial toxic waste disposal bypasses civic regulations, representing an immediate threat of soil pollution and water system poisoning.",
    summary: "Deploy Hazmat Sanitation units to secure the leaking barrels, excavate the contaminated topsoil, and safely transport items to municipal secure dump facilities.",
    reporter: {
      name: "Elana Rostova",
      email: "elana.r@gmail.com",
      phone: "+1 (555) 018-4422",
      avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120"
    },
    location: {
      lat: 40.7010,
      lng: -74.0220,
      address: "Forestry Trail, Industrial Park Sector D",
      sector: "Sector D - Industrial Area"
    },
    createdAt: daysAgo(2),
    updatedAt: daysAgo(1),
    imageUrl: "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=600",
    resolvedImageUrl: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=600",
    timeline: [
      {
        id: "T-104-1",
        status: "PENDING",
        title: "Citizen Report Filed",
        description: "Barrels discovered leaking chemical fluid near Industrial Parkway.",
        date: daysAgo(2),
        actor: "Citizen: Elana Rostova"
      },
      {
        id: "T-104-2",
        status: "IN_PROGRESS",
        title: "Sanitation Hazmat Team Dispatched",
        description: "Hazmat Team 3 arrived, donned chemical suites and sealed the leaks.",
        date: daysAgo(1.8),
        actor: "Officer: Hazmat Unit Leader"
      },
      {
        id: "T-104-3",
        status: "COMPLETED",
        title: "Excavation and Barrels Recovered",
        description: "All barrels safely recovered. 2 tons of contaminated soil removed. Soil testing confirmed return to safe levels. Forest path reopened.",
        date: daysAgo(1),
        actor: "Officer: Hazmat Unit Leader"
      }
    ],
    upvotes: 72,
    commentsCount: 15,
    communityReportsCount: 2,
    riskScore: 84,
    assignedOfficer: "Hazmat Response Crew 3"
  },
  {
    id: "ISSUE-105",
    title: "Broken Traffic Lights at High-Speed Junction",
    description: "The primary intersection signal lights on Broad Street and Grand Avenue have completely failed (dark screens). This is a heavy multi-lane intersection with vehicles crossing at speeds up to 60km/h. Drivers are confused, and major lockups have formed in all directions. Multiple near-miss crashes have been reported by passing residents.",
    category: "Traffic Signal Failure",
    status: "VERIFIED",
    severity: "HIGH",
    priority: "HIGH",
    department: "Traffic",
    riskLevel: "HIGH",
    estimatedResponseTime: "30 Minutes",
    publicImpact: "Immediate high risk of multi-vehicle side-impact crashes, gridlock across three primary municipal sectors.",
    reasoning: "A heavy urban intersection left unmanaged is a high-probability driver crash site.",
    summary: "Dispatch traffic control officers immediately to perform hand signals and manage traffic, while signal technicians diagnose and replace the control card.",
    reporter: {
      name: "David Miller",
      email: "david.miller@junction.org",
      phone: "+1 (555) 016-3390",
      avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120"
    },
    location: {
      lat: 40.7150,
      lng: -74.0110,
      address: "Broad St & Grand Ave, Sector B",
      sector: "Sector B - Waterfront Commercial"
    },
    createdAt: daysAgo(3),
    updatedAt: daysAgo(2.8),
    imageUrl: "https://images.unsplash.com/photo-1562184552-997c461abbe6?auto=format&fit=crop&q=80&w=600",
    resolvedImageUrl: "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&q=80&w=600",
    timeline: [
      {
        id: "T-105-1",
        status: "PENDING",
        title: "Report Created",
        description: "Citizen reported dark traffic signal panels causing extreme congestion.",
        date: daysAgo(3),
        actor: "Citizen: David Miller"
      },
      {
        id: "T-105-2",
        status: "IN_PROGRESS",
        title: "Traffic Police Arrived",
        description: "Officer deployed to control junction; signal tech began repair.",
        date: daysAgo(2.9),
        actor: "Traffic Officer Davis"
      },
      {
        id: "T-105-3",
        status: "COMPLETED",
        title: "Control Board Replaced",
        description: "Damaged controller card replaced, signals rebooted and fully synchronized.",
        date: daysAgo(2.8),
        actor: "Signal Tech: Peter Parker"
      },
      {
        id: "T-105-4",
        status: "VERIFIED",
        title: "Resolution Verified",
        description: "Administrative audit and reporter confirmed the intersection is flowing normally.",
        date: daysAgo(2.8),
        actor: "Admin: City Hub Manager"
      }
    ],
    upvotes: 35,
    commentsCount: 3,
    communityReportsCount: 3,
    riskScore: 82,
    assignedOfficer: "Traffic Division Unit 9"
  }
];
