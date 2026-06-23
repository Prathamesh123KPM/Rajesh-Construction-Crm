import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  Building2, Users, UserCheck, RefreshCw, BarChart3, Search, Filter, 
  CheckSquare, Square, UserPlus, Check, Trash2, Mail, Phone, Calendar, 
  TrendingUp, AlertCircle, MessageSquare, Clock, ArrowRight, Plus, 
  ExternalLink, ChevronRight, CheckCircle2, X, AlertTriangle, ShieldCheck,
  Wrench, Hammer, CheckSquare as CheckSquareIcon, IndianRupee, UserRound,
  Sparkles, LayoutDashboard, ArrowLeft, LogOut, Menu
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useCRM } from "../context/CRMContext";
import { TodaysWork } from "./TodaysWork";
import { StaffActivityTracker } from "./StaffActivityTracker";

// Types
interface Note {
  id: string;
  text: string;
  date: string;
  author: string;
}

interface HistoryItem {
  id: string;
  action: string;
  date: string;
  author: string;
}

interface ServiceRecord {
  id: string;
  type: string; // e.g. Plumbing, Electrical, Waterproofing, AC Maintenance, Carpentry
  description: string;
  cost: number;
  date: string;
  status: 'Pending' | 'In Progress' | 'Completed';
  technician: string; // staff_1, staff_2, etc.
}

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  campaign: string;
  date: string;
  status: 'New' | 'Contacted' | 'In Progress' | 'Converted' | 'Lost' | 'Attempted' | 'Details Sent' | 'Interested' | 'Visit Scheduled' | 'Post Visit' | 'Negotiation' | 'Documentation' | 'Deal Closed' | 'Not Interested' | 'Dead / No Response' | 'Re-Nurture' | 'Duplicates';
  assignedTo: string | null; // staff_1, staff_2, staff_3, staff_4
  notes: Note[];
  history: HistoryItem[];
  budget?: string;
  serviceRecords?: ServiceRecord[];
  subStatus?: string;
  rating?: 'Hot' | 'Warm' | 'Cold' | '';
  followUpDate?: string;
  notesText?: string;
}

interface Campaign {
  id: string;
  name: string;
  status: 'Active' | 'Paused';
  leadsCount: number;
  spent: number;
  cpl: number;
}

// Configuration Constants
const STAFF_MEMBERS = [
  { id: 'staff_1', name: 'Vishal Shah', role: 'Sales Head', avatar: 'VS', color: 'bg-emerald-500 text-white', textColors: 'text-emerald-700 bg-emerald-50 border-emerald-200', email: 'vishal.s@rajeshgroup.com' },
  { id: 'staff_2', name: 'Priya Sharma', role: 'Sales Executive', avatar: 'PS', color: 'bg-blue-500 text-white', textColors: 'text-blue-700 bg-blue-50 border-blue-200', email: 'priya.s@rajeshgroup.com' },
  { id: 'staff_3', name: 'Vikram Malhotra', role: 'Property Agent', avatar: 'VM', color: 'bg-indigo-500 text-white', textColors: 'text-indigo-700 bg-indigo-50 border-indigo-200', email: 'vikram.m@rajeshgroup.com' },
  { id: 'staff_4', name: 'Sneha Patil', role: 'Client Coordinator', avatar: 'SP', color: 'bg-purple-500 text-white', textColors: 'text-purple-700 bg-purple-50 border-purple-200', email: 'sneha.p@rajeshgroup.com' },
];

const INITIAL_CAMPAIGNS: Campaign[] = [
  { id: 'camp-1', name: 'Luxury 3BHK Villas - Palghar', status: 'Active', leadsCount: 42, spent: 45000, cpl: 1071 },
  { id: 'camp-2', name: 'Rajesh Commercial Hub - Andheri', status: 'Active', leadsCount: 28, spent: 38000, cpl: 1357 },
  { id: 'camp-3', name: 'Smart Homes - Palghar East', status: 'Active', leadsCount: 64, spent: 35000, cpl: 546 },
  { id: 'camp-4', name: 'Affordable Housing Scheme', status: 'Paused', leadsCount: 110, spent: 50000, cpl: 454 },
];

const INITIAL_LEADS: Lead[] = [
  {
    id: 'lead-1',
    name: 'Amit Shah',
    email: 'amit.shah@gmail.com',
    phone: '+91 98201 12345',
    campaign: 'Luxury 3BHK Villas - Palghar',
    date: '2026-06-08 09:12',
    status: 'New',
    assignedTo: null,
    budget: '₹1.5 Cr',
    notes: [],
    history: [{ id: 'h1', action: 'Lead generated via Facebook Lead Form', date: '2026-06-08 09:12', author: 'System' }],
    serviceRecords: []
  },
  {
    id: 'lead-2',
    name: 'Rohan Mehta',
    email: 'rohan.mehta@yahoo.com',
    phone: '+91 98765 43210',
    campaign: 'Rajesh Commercial Hub - Andheri',
    date: '2026-06-07 14:30',
    status: 'Converted',
    assignedTo: 'staff_2',
    budget: '₹2.2 Cr',
    notes: [
      { id: 'n1', text: 'Interested in retail space, budget around 2.2Cr. Needs floor plan and commercial yield details.', date: '2026-06-07 16:00', author: 'Priya Sharma' }
    ],
    history: [
      { id: 'h2', action: 'Lead generated via Facebook Lead Form', date: '2026-06-07 14:30', author: 'System' },
      { id: 'h3', action: 'Assigned to Priya Sharma', date: '2026-06-07 14:35', author: 'Admin' },
      { id: 'h4', action: 'Status changed to Contacted', date: '2026-06-07 16:00', author: 'Priya Sharma' }
    ],
    serviceRecords: [
      {
        id: 'srv-1',
        type: 'Waterproofing Inspection',
        description: 'Conducted waterproofing checks in bathroom slab prior to tiling handoff.',
        cost: 4500,
        date: '2026-06-08 10:00',
        status: 'Completed',
        technician: 'staff_2'
      }
    ]
  },
  {
    id: 'lead-3',
    name: 'Neha Deshmukh',
    email: 'neha.d@outlook.com',
    phone: '+91 91678 55432',
    campaign: 'Smart Homes - Palghar East',
    date: '2026-06-07 11:15',
    status: 'In Progress',
    assignedTo: 'staff_1',
    budget: '₹65 Lakhs',
    notes: [
      { id: 'n2', text: 'Client requested SBI home loan subsidy eligibility document.', date: '2026-06-07 12:00', author: 'Vishal Shah' }
    ],
    history: [
      { id: 'h5', action: 'Lead generated via Facebook Lead Form', date: '2026-06-07 11:15', author: 'System' },
      { id: 'h6', action: 'Assigned to Vishal Shah', date: '2026-06-07 11:20', author: 'Admin' },
      { id: 'h7', action: 'Status changed to In Progress', date: '2026-06-07 12:00', author: 'Vishal Shah' }
    ],
    serviceRecords: []
  },
  {
    id: 'lead-4',
    name: 'Vikram Singh',
    email: 'vikram.singh@gmail.com',
    phone: '+91 98199 88776',
    campaign: 'Luxury 3BHK Villas - Palghar',
    date: '2026-06-06 18:45',
    status: 'Converted',
    assignedTo: 'staff_3',
    budget: '₹1.8 Cr',
    notes: [
      { id: 'n3', text: 'Token amount of 2 Lakhs received. Sales agreement drafted and sent for review.', date: '2026-06-07 10:30', author: 'Vikram Malhotra' }
    ],
    history: [
      { id: 'h8', action: 'Lead generated via Facebook Lead Form', date: '2026-06-06 18:45', author: 'System' },
      { id: 'h9', action: 'Assigned to Vikram Malhotra', date: '2026-06-06 19:00', author: 'Admin' },
      { id: 'h10', action: 'Status changed to Converted', date: '2026-06-07 10:30', author: 'Vikram Malhotra' }
    ],
    serviceRecords: [
      {
        id: 'srv-2',
        type: 'Electrical wiring repair',
        description: 'Swapped faulty switches in master bedroom and fitted premium modular cover plates.',
        cost: 2500,
        date: '2026-06-07 12:00',
        status: 'Completed',
        technician: 'staff_3'
      },
      {
        id: 'srv-3',
        type: 'Plumbing & Kitchen Leakage',
        description: 'Fixed sink outlet coupling leakage and aligned composite plumbing connections.',
        cost: 3200,
        date: '2026-06-08 14:15',
        status: 'In Progress',
        technician: 'staff_3'
      }
    ]
  },
  {
    id: 'lead-5',
    name: 'Divya Patel',
    email: 'divya.patel@gmail.com',
    phone: '+91 93222 11100',
    campaign: 'Affordable Housing Scheme',
    date: '2026-06-06 10:20',
    status: 'Lost',
    assignedTo: 'staff_4',
    budget: '₹30 Lakhs',
    notes: [
      { id: 'n4', text: 'Budget mismatch. Looking for property under 15 Lakhs in Vasai/Palghar. Transferred to secondary budget database.', date: '2026-06-06 14:00', author: 'Sneha Patil' }
    ],
    history: [
      { id: 'h11', action: 'Lead generated via Facebook Lead Form', date: '2026-06-06 10:20', author: 'System' },
      { id: 'h12', action: 'Assigned to Sneha Patil', date: '2026-06-06 10:30', author: 'Admin' },
      { id: 'h13', action: 'Status changed to Lost', date: '2026-06-06 14:00', author: 'Sneha Patil' }
    ],
    serviceRecords: []
  },
  {
    id: 'lead-6',
    name: 'Karan Malhotra',
    email: 'karan.m@gmail.com',
    phone: '+91 99300 44556',
    campaign: 'Rajesh Commercial Hub - Andheri',
    date: '2026-06-05 15:40',
    status: 'New',
    assignedTo: null,
    budget: '₹3.5 Cr',
    notes: [],
    history: [{ id: 'h14', action: 'Lead generated via Facebook Lead Form', date: '2026-06-05 15:40', author: 'System' }],
    serviceRecords: []
  },
  {
    id: 'lead-7',
    name: 'Anjali Sharma',
    email: 'anjali.s@gmail.com',
    phone: '+91 98111 22233',
    campaign: 'Smart Homes - Palghar East',
    date: '2026-06-05 11:00',
    status: 'Contacted',
    assignedTo: 'staff_1',
    budget: '₹75 Lakhs',
    notes: [
      { id: 'n5', text: 'Brochure shared via WhatsApp. Client will discuss with husband and call back on Wednesday.', date: '2026-06-05 12:15', author: 'Vishal Shah' }
    ],
    history: [
      { id: 'h15', action: 'Lead generated via Facebook Lead Form', date: '2026-06-05 11:00', author: 'System' },
      { id: 'h16', action: 'Assigned to Vishal Shah', date: '2026-06-05 11:10', author: 'Admin' },
      { id: 'h17', action: 'Status changed to Contacted', date: '2026-06-05 12:15', author: 'Vishal Shah' }
    ],
    serviceRecords: [
      {
        id: 'srv-4',
        type: 'Masonry plaster touch-up',
        description: 'Rectified hair cracks on entry balcony column and applied matching weathercoat primer.',
        cost: 1800,
        date: '2026-06-06 16:30',
        status: 'Completed',
        technician: 'staff_1'
      }
    ]
  }
];

export function CRM({ initialTab }: { initialTab?: string }) {
  const navigate = useNavigate();

  // Navigation & Role Selection
  const [currentView, setCurrentView] = useState<'admin' | 'staff_1' | 'staff_2' | 'staff_3' | 'staff_4'>('admin');
  
  const {
    leads,
    setLeads,
    campaigns,
    setCampaigns,
    toasts,
    showToast,
    saveLeadsToStorage
  } = useCRM();

  // Sidebar Tab ('dashboard' | 'leads' | 'todays-work' | 'services' | 'meta' | 'staff-track')
  const [activeTab, setActiveTab] = useState<'dashboard' | 'leads' | 'todays-work' | 'services' | 'meta' | 'staff-track'>(
    'dashboard'
  );

  // Auto-switch active tab if role changes to employee and activeTab is admin-only or service/tracker tab
  useEffect(() => {
    if (currentView !== 'admin' && activeTab !== 'leads' && activeTab !== 'todays-work') {
      setActiveTab('leads');
    }
  }, [currentView]);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Close mobile sidebar on tab change
  useEffect(() => {
    setIsMobileSidebarOpen(false);
  }, [activeTab]);
  
  // Lead Drawer Tabs ('profile' | 'services' | 'logs')
  const [drawerTab, setDrawerTab] = useState<'profile' | 'services' | 'logs'>('profile');
  
  // UI States
  const [selectedLeads, setSelectedLeads] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [campaignFilter, setCampaignFilter] = useState<string>("All");
  const [assignmentFilter, setAssignmentFilter] = useState<string>("All");
  
  // Service filter states (For repairs sub-tab)
  const [serviceStatusFilter, setServiceStatusFilter] = useState<string>("All");
  const [serviceTechnicianFilter, setServiceTechnicianFilter] = useState<string>("All");
  
  // Facebook Lead Ads Sync Simulation State
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStep, setSyncStep] = useState(0);
  const [syncLogs, setSyncLogs] = useState<string[]>([]);
  const [syncedLeadsCount, setSyncedLeadsCount] = useState(0);
  const [selectedFbCampaign, setSelectedFbCampaign] = useState<string>(INITIAL_CAMPAIGNS[0].name);
  
  // Detailed View Drawer/Modal State
  const [viewingLead, setViewingLead] = useState<Lead | null>(null);
  const [newNoteText, setNewNoteText] = useState("");
  
  // Add Service Record Form State
  const [isAddingService, setIsAddingService] = useState(false);
  const [newSrvType, setNewSrvType] = useState("Plumbing");
  const [newSrvDesc, setNewSrvDesc] = useState("");
  const [newSrvCost, setNewSrvCost] = useState("");
  const [newSrvStatus, setNewSrvStatus] = useState<'Pending' | 'In Progress' | 'Completed'>('Pending');
  const [newSrvTech, setNewSrvTech] = useState("");

  // Add Lead Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newLeadName, setNewLeadName] = useState("");
  const [newLeadPhone, setNewLeadPhone] = useState("");
  const [newLeadEmail, setNewLeadEmail] = useState("");
  const [newLeadCampaign, setNewLeadCampaign] = useState(INITIAL_CAMPAIGNS[0].name);
  const [newLeadBudget, setNewLeadBudget] = useState("");

  // Lead selection helpers
  const handleSelectAll = (filteredLeads: Lead[]) => {
    const filteredIds = filteredLeads.map(l => l.id);
    const allSelected = filteredIds.every(id => selectedLeads.includes(id));
    if (allSelected) {
      setSelectedLeads(prev => prev.filter(id => !filteredIds.includes(id)));
    } else {
      setSelectedLeads(prev => {
        const union = new Set([...prev, ...filteredIds]);
        return Array.from(union);
      });
    }
  };

  const handleSelectLead = (leadId: string) => {
    setSelectedLeads(prev => 
      prev.includes(leadId) ? prev.filter(id => id !== leadId) : [...prev, leadId]
    );
  };

  // Distribution Engine
  const assignLeadsToAgent = (agentId: string | null) => {
    if (selectedLeads.length === 0) return;
    
    const agentName = agentId ? STAFF_MEMBERS.find(s => s.id === agentId)?.name : null;
    const author = currentView === 'admin' ? 'Admin' : STAFF_MEMBERS.find(s => s.id === currentView)?.name || 'Admin';

    const updatedLeads = leads.map(lead => {
      if (selectedLeads.includes(lead.id)) {
        const history: HistoryItem[] = [
          ...lead.history,
          {
            id: Math.random().toString(36).substring(2, 9),
            action: agentName ? `Assigned to ${agentName}` : 'Unassigned',
            date: new Date().toISOString().slice(0, 16).replace('T', ' '),
            author: author
          }
        ];
        return {
          ...lead,
          assignedTo: agentId,
          history
        };
      }
      return lead;
    });

    saveLeadsToStorage(updatedLeads);
    setSelectedLeads([]);
    showToast(
      agentName 
        ? `Successfully assigned ${selectedLeads.length} leads to ${agentName}` 
        : `Successfully unassigned ${selectedLeads.length} leads`,
      'success'
    );
  };

  const assignSingleLeadToAgent = (leadId: string, agentId: string | null) => {
    const agentName = agentId ? STAFF_MEMBERS.find(s => s.id === agentId)?.name : null;
    const author = currentView === 'admin' ? 'Admin' : STAFF_MEMBERS.find(s => s.id === currentView)?.name || 'Admin';

    const updatedLeads = leads.map(lead => {
      if (lead.id === leadId) {
        const history: HistoryItem[] = [
          ...lead.history,
          {
            id: Math.random().toString(36).substring(2, 9),
            action: agentName ? `Assigned to ${agentName}` : 'Unassigned',
            date: new Date().toISOString().slice(0, 16).replace('T', ' '),
            author: author
          }
        ];
        return {
          ...lead,
          assignedTo: agentId,
          history
        };
      }
      return lead;
    });

    saveLeadsToStorage(updatedLeads);
    
    // Sync current viewed lead state if drawer is open
    const currentLead = updatedLeads.find(l => l.id === leadId);
    if (currentLead && viewingLead && viewingLead.id === leadId) {
      setViewingLead(currentLead);
    }

    showToast(
      agentName 
        ? `Lead successfully assigned to ${agentName}` 
        : `Lead unassigned successfully`,
      'success'
    );
  };

  const distributeRoundRobin = () => {
    if (selectedLeads.length === 0) return;

    let staffIndex = 0;
    const author = currentView === 'admin' ? 'Admin' : STAFF_MEMBERS.find(s => s.id === currentView)?.name || 'Admin';

    const updatedLeads = leads.map(lead => {
      if (selectedLeads.includes(lead.id)) {
        const agent = STAFF_MEMBERS[staffIndex];
        // Rotate agent
        staffIndex = (staffIndex + 1) % STAFF_MEMBERS.length;

        const history: HistoryItem[] = [
          ...lead.history,
          {
            id: Math.random().toString(36).substring(2, 9),
            action: `Assigned to ${agent.name} via Round Robin`,
            date: new Date().toISOString().slice(0, 16).replace('T', ' '),
            author: author
          }
        ];

        return {
          ...lead,
          assignedTo: agent.id,
          history
        };
      }
      return lead;
    });

    saveLeadsToStorage(updatedLeads);
    setSelectedLeads([]);
    showToast(`Distributed ${selectedLeads.length} leads equally among 4 staff members.`, 'success');
  };

  const handleDeleteLeads = () => {
    if (selectedLeads.length === 0) return;
    if (!window.confirm(`Are you sure you want to delete ${selectedLeads.length} leads?`)) return;

    const updatedLeads = leads.filter(lead => !selectedLeads.includes(lead.id));
    saveLeadsToStorage(updatedLeads);
    setSelectedLeads([]);
    showToast(`Deleted ${selectedLeads.length} leads from database`, 'warning');
  };

  // Add Lead Manually
  const handleAddLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLeadName || !newLeadPhone) {
      showToast("Please enter Name and Phone number", "warning");
      return;
    }

    const newLead: Lead = {
      id: `lead-${Date.now()}`,
      name: newLeadName,
      email: newLeadEmail || 'n/a',
      phone: newLeadPhone,
      campaign: newLeadCampaign,
      date: new Date().toISOString().slice(0, 16).replace('T', ' '),
      status: 'New',
      assignedTo: null,
      budget: newLeadBudget || 'Not specified',
      notes: [],
      history: [{
        id: `h-${Date.now()}`,
        action: 'Lead added manually in CRM panel',
        date: new Date().toISOString().slice(0, 16).replace('T', ' '),
        author: 'Admin'
      }],
      serviceRecords: []
    };

    saveLeadsToStorage([newLead, ...leads]);
    
    // Update campaign metrics
    setCampaigns(prev => prev.map(c => {
      if (c.name === newLeadCampaign) {
        return { ...c, leadsCount: c.leadsCount + 1 };
      }
      return c;
    }));

    setIsAddModalOpen(false);
    setNewLeadName("");
    setNewLeadPhone("");
    setNewLeadEmail("");
    setNewLeadBudget("");
    showToast(`Lead for ${newLeadName} created successfully`, 'success');
  };

  // Facebook Leads Sync Simulator
  const handleFacebookSync = () => {
    setIsSyncing(true);
    setSyncStep(1);
    setSyncLogs(["[FB API] Authenticating Meta OAuth token for Rajesh Group...", "[FB API] Status: Connected"]);
    
    setTimeout(() => {
      setSyncStep(2);
      setSyncLogs(prev => [...prev, `[FB Graph] Querying form submissions for campaign: "${selectedFbCampaign}"...`, `[Webhook] Checking events in real-time...`]);
    }, 1200);

    setTimeout(() => {
      setSyncStep(3);
      const generatedCount = Math.floor(Math.random() * 3) + 3; // generates 3-5 leads
      setSyncedLeadsCount(generatedCount);
      setSyncLogs(prev => [
        ...prev, 
        `[Webhook payload] Received secure webhook POST event.`, 
        `[FB API] Decrypting 256-bit customer entries...`,
        `[Success] Downloaded ${generatedCount} new verified leads.`
      ]);
    }, 2800);

    setTimeout(() => {
      setSyncStep(4);
    }, 4200);
  };

  const importSyncedLeads = () => {
    // Generate simulated Facebook lead entries
    const names = [
      "Sunil Kulkarni", "Kiran Rane", "Shweta Joshi", 
      "Rahul Deshpande", "Pallavi Patil", "Rajesh Sawant", 
      "Meera Nair", "Abhishek Shah", "Prashant Jadhav"
    ];
    const emailDomains = ["gmail.com", "yahoo.com", "outlook.com", "icloud.com"];
    
    const newFbLeads: Lead[] = [];
    const now = new Date();

    for (let i = 0; i < syncedLeadsCount; i++) {
      const randomName = names[Math.floor(Math.random() * names.length) + i] || "Client " + i;
      // remove from array to avoid duplicate name in single batch
      const nameIdx = names.indexOf(randomName);
      if (nameIdx > -1) names.splice(nameIdx, 1);

      const email = `${randomName.toLowerCase().replace(" ", ".")}@${emailDomains[Math.floor(Math.random() * emailDomains.length)]}`;
      const phone = `+91 9${Math.floor(Math.random() * 90000000 + 10000000)}`;
      const minutesAgo = (i + 1) * 8;
      const leadTime = new Date(now.getTime() - minutesAgo * 60000);
      const formattedDate = leadTime.toISOString().slice(0, 16).replace('T', ' ');

      const budgets = ['₹45 Lakhs', '₹60 Lakhs', '₹1.2 Cr', '₹80 Lakhs', '₹2.5 Cr'];
      const randomBudget = budgets[Math.floor(Math.random() * budgets.length)];

      newFbLeads.push({
        id: `fb-lead-${Date.now()}-${i}`,
        name: randomName,
        email,
        phone,
        campaign: selectedFbCampaign,
        date: formattedDate,
        status: 'New',
        assignedTo: null,
        budget: randomBudget,
        notes: [],
        history: [{
          id: `h-fb-${Date.now()}-${i}`,
          action: `Lead fetched dynamically via Facebook Ad Campaign: ${selectedFbCampaign}`,
          date: formattedDate,
          author: 'Meta Webhook API'
        }],
        serviceRecords: []
      });
    }

    // Save
    const combinedLeads = [...newFbLeads, ...leads];
    saveLeadsToStorage(combinedLeads);

    // Update campaign metrics
    setCampaigns(prev => prev.map(c => {
      if (c.name === selectedFbCampaign) {
        return { 
          ...c, 
          leadsCount: c.leadsCount + syncedLeadsCount,
          spent: c.spent + (syncedLeadsCount * c.cpl)
        };
      }
      return c;
    }));

    setIsSyncing(false);
    setSyncStep(0);
    setSyncLogs([]);
    showToast(`Successfully synced ${syncedLeadsCount} Facebook leads into database!`, 'success');
  };

  // Staff lead editing logic
  const handleUpdateStatus = (leadId: string, newStatus: Lead['status']) => {
    const author = currentView === 'admin' ? 'Admin' : STAFF_MEMBERS.find(s => s.id === currentView)?.name || 'Staff';
    
    const updatedLeads = leads.map(lead => {
      if (lead.id === leadId) {
        const history: HistoryItem[] = [
          ...lead.history,
          {
            id: Math.random().toString(36).substring(2, 9),
            action: `Status updated from ${lead.status} to ${newStatus}`,
            date: new Date().toISOString().slice(0, 16).replace('T', ' '),
            author: author
          }
        ];
        return {
          ...lead,
          status: newStatus,
          history
        };
      }
      return lead;
    });

    saveLeadsToStorage(updatedLeads);
    // Sync current viewed lead state
    const currentLead = updatedLeads.find(l => l.id === leadId);
    if (currentLead) setViewingLead(currentLead);
    showToast(`Lead status updated to ${newStatus}`, 'success');
  };

  const handleAddNote = (e: React.FormEvent, leadId: string) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;

    const author = currentView === 'admin' ? 'Admin' : STAFF_MEMBERS.find(s => s.id === currentView)?.name || 'Staff';
    const timestamp = new Date().toISOString().slice(0, 16).replace('T', ' ');

    const newNote: Note = {
      id: `n-${Date.now()}`,
      text: newNoteText,
      date: timestamp,
      author: author
    };

    const updatedLeads = leads.map(lead => {
      if (lead.id === leadId) {
        return {
          ...lead,
          notes: [...lead.notes, newNote],
          history: [
            ...lead.history,
            {
              id: `h-note-${Date.now()}`,
              action: `Added client interaction note`,
              date: timestamp,
              author: author
            }
          ]
        };
      }
      return lead;
    });

    saveLeadsToStorage(updatedLeads);
    // Sync current viewed lead state
    const currentLead = updatedLeads.find(l => l.id === leadId);
    if (currentLead) setViewingLead(currentLead);
    setNewNoteText("");
    showToast("Interaction note logged successfully", "success");
  };

  // Add Service Record (Repair job)
  const handleAddServiceRecord = (e: React.FormEvent, leadId: string) => {
    e.preventDefault();
    if (!newSrvDesc.trim() || !newSrvCost) {
      showToast("Please enter a description and cost", "warning");
      return;
    }

    const assignedTechId = newSrvTech || currentView; // Defaults to current logged-in user if not selected
    const technicianName = STAFF_MEMBERS.find(s => s.id === assignedTechId)?.name || 'Unassigned';
    const author = currentView === 'admin' ? 'Admin' : STAFF_MEMBERS.find(s => s.id === currentView)?.name || 'Staff';
    const timestamp = new Date().toISOString().slice(0, 16).replace('T', ' ');

    const newRecord: ServiceRecord = {
      id: `srv-${Date.now()}`,
      type: newSrvType,
      description: newSrvDesc,
      cost: parseFloat(newSrvCost) || 0,
      date: timestamp,
      status: newSrvStatus,
      technician: assignedTechId
    };

    const updatedLeads = leads.map(lead => {
      if (lead.id === leadId) {
        const records = lead.serviceRecords || [];
        return {
          ...lead,
          serviceRecords: [...records, newRecord],
          history: [
            ...lead.history,
            {
              id: `h-srv-${Date.now()}`,
              action: `Logged repair/service record: "${newSrvType}" supervised by ${technicianName}`,
              date: timestamp,
              author: author
            }
          ]
        };
      }
      return lead;
    });

    saveLeadsToStorage(updatedLeads);
    const currentLead = updatedLeads.find(l => l.id === leadId);
    if (currentLead) setViewingLead(currentLead);

    // Reset Form
    setIsAddingService(false);
    setNewSrvDesc("");
    setNewSrvCost("");
    setNewSrvStatus("Pending");
    showToast(`Service repair task logged successfully under ${currentLead?.name}`, "success");
  };

  const handleUpdateServiceStatus = (leadId: string, recordId: string, status: ServiceRecord['status']) => {
    const author = currentView === 'admin' ? 'Admin' : STAFF_MEMBERS.find(s => s.id === currentView)?.name || 'Staff';
    const timestamp = new Date().toISOString().slice(0, 16).replace('T', ' ');

    const updatedLeads = leads.map(lead => {
      if (lead.id === leadId) {
        const records = (lead.serviceRecords || []).map(rec => {
          if (rec.id === recordId) {
            return { ...rec, status };
          }
          return rec;
        });

        const targetRecordName = lead.serviceRecords?.find(r => r.id === recordId)?.type || 'Service';

        return {
          ...lead,
          serviceRecords: records,
          history: [
            ...lead.history,
            {
              id: `h-srvup-${Date.now()}`,
              action: `Updated repair job "${targetRecordName}" status to: ${status}`,
              date: timestamp,
              author: author
            }
          ]
        };
      }
      return lead;
    });

    saveLeadsToStorage(updatedLeads);
    const currentLead = updatedLeads.find(l => l.id === leadId);
    if (currentLead) setViewingLead(currentLead);
    showToast(`Repair status updated to ${status}`, "success");
  };

  // Filters calculation
  const getFilteredLeads = () => {
    let result = [...leads];

    // Staff Filter: if an employee page is active, only show their leads
    if (currentView !== 'admin') {
      result = result.filter(lead => lead.assignedTo === currentView);
    } else {
      // Admin specific filters
      if (assignmentFilter === "Assigned") {
        result = result.filter(lead => lead.assignedTo !== null);
      } else if (assignmentFilter === "Unassigned") {
        result = result.filter(lead => lead.assignedTo === null);
      } else if (assignmentFilter !== "All") {
        result = result.filter(lead => lead.assignedTo === assignmentFilter);
      }
    }

    // Common Filters
    if (statusFilter !== "All") {
      result = result.filter(lead => lead.status === statusFilter);
    }
    if (campaignFilter !== "All") {
      result = result.filter(lead => lead.campaign === campaignFilter);
    }

    // Search Query (name, email, phone, budget)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(lead => 
        lead.name.toLowerCase().includes(q) ||
        lead.email.toLowerCase().includes(q) ||
        lead.phone.includes(q) ||
        (lead.budget && lead.budget.toLowerCase().includes(q))
      );
    }

    return result;
  };

  const filteredLeads = getFilteredLeads();

  // Aggregate Repair Logs (For Admin panel Global Service tab)
  interface FlatServiceLog {
    leadId: string;
    clientName: string;
    clientPhone: string;
    record: ServiceRecord;
  }

  const getGlobalServiceLogs = (): FlatServiceLog[] => {
    const logs: FlatServiceLog[] = [];
    
    // Gather all service records
    leads.forEach(lead => {
      if (lead.serviceRecords) {
        lead.serviceRecords.forEach(rec => {
          // If viewing as an employee, only gather their assigned repair jobs
          if (currentView !== 'admin' && rec.technician !== currentView) {
            return;
          }
          logs.push({
            leadId: lead.id,
            clientName: lead.name,
            clientPhone: lead.phone,
            record: rec
          });
        });
      }
    });

    // Apply filters specific to services
    let filteredLogs = [...logs];
    
    if (serviceStatusFilter !== "All") {
      filteredLogs = filteredLogs.filter(l => l.record.status === serviceStatusFilter);
    }

    if (currentView === 'admin' && serviceTechnicianFilter !== "All") {
      filteredLogs = filteredLogs.filter(l => l.record.technician === serviceTechnicianFilter);
    }

    // Sort by date descending
    return filteredLogs.sort((a, b) => b.record.date.localeCompare(a.record.date));
  };

  const globalServiceLogs = getGlobalServiceLogs();

  // Service Metrics
  const allCompletedRepairs = leads.flatMap(l => l.serviceRecords || []).filter(r => r.status === 'Completed');
  const activeRepairsCount = leads.flatMap(l => l.serviceRecords || []).filter(r => r.status !== 'Completed').length;
  const totalRepairsCompletedCount = allCompletedRepairs.length;
  const totalServiceRevenue = allCompletedRepairs.reduce((sum, r) => sum + r.cost, 0);

  // Metrics helper
  const totalLeadsCount = leads.length;
  const unassignedLeadsCount = leads.filter(l => l.assignedTo === null).length;
  const assignedLeadsCount = leads.filter(l => l.assignedTo !== null).length;
  const conversionRate = totalLeadsCount > 0 
    ? Math.round((leads.filter(l => l.status === 'Converted').length / totalLeadsCount) * 100) 
    : 0;

  // Render Status Badge
  const getStatusBadge = (status: Lead['status']) => {
    const styles = {
      New: "bg-emerald-50 text-emerald-700 border border-emerald-200",
      Contacted: "bg-blue-50 text-blue-700 border border-blue-200",
      'In Progress': "bg-amber-50 text-amber-700 border border-amber-200",
      Converted: "bg-purple-50 text-purple-700 border border-purple-200 font-bold",
      Lost: "bg-slate-100 text-slate-600 border border-slate-200",
      Attempted: "bg-slate-100 text-slate-700 border border-slate-200",
      'Details Sent': "bg-sky-50 text-sky-700 border border-sky-200",
      Interested: "bg-indigo-50 text-indigo-700 border border-indigo-200",
      'Visit Scheduled': "bg-purple-50 text-purple-700 border border-purple-200",
      'Post Visit': "bg-fuchsia-50 text-fuchsia-700 border border-fuchsia-200",
      Negotiation: "bg-orange-50 text-orange-700 border border-orange-200",
      Documentation: "bg-cyan-50 text-cyan-700 border border-cyan-200",
      'Deal Closed': "bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold",
      'Not Interested': "bg-rose-50 text-rose-700 border border-rose-200",
      'Dead / No Response': "bg-red-50 text-red-700 border border-red-200",
      'Re-Nurture': "bg-amber-100 text-amber-800 border border-amber-300",
      Duplicates: "bg-zinc-100 text-zinc-650 border border-zinc-250",
    };
    return (
      <span className={`px-2.5 py-1 text-xs font-semibold rounded-full uppercase tracking-wider whitespace-nowrap ${styles[status] || "bg-slate-100 text-slate-655"}`}>
        {status}
      </span>
    );
  };

  // Render Interactive Status Dropdown Select
  const getStatusDropdown = (leadId: string, currentStatus: Lead['status']) => {
    const styles = {
      New: "bg-emerald-50 text-emerald-700 border border-emerald-200",
      Contacted: "bg-blue-50 text-blue-700 border border-blue-200",
      'In Progress': "bg-amber-50 text-amber-700 border border-amber-200",
      Converted: "bg-purple-50 text-purple-700 border border-purple-200 font-bold",
      Lost: "bg-slate-100 text-slate-600 border border-slate-200",
      Attempted: "bg-slate-100 text-slate-700 border border-slate-200",
      'Details Sent': "bg-sky-50 text-sky-700 border border-sky-200",
      Interested: "bg-indigo-50 text-indigo-700 border border-indigo-200",
      'Visit Scheduled': "bg-purple-50 text-purple-700 border border-purple-200",
      'Post Visit': "bg-fuchsia-50 text-fuchsia-700 border border-fuchsia-200",
      Negotiation: "bg-orange-50 text-orange-700 border border-orange-200",
      Documentation: "bg-cyan-50 text-cyan-700 border border-cyan-200",
      'Deal Closed': "bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold",
      'Not Interested': "bg-rose-50 text-rose-700 border border-rose-200",
      'Dead / No Response': "bg-red-50 text-red-700 border border-red-200",
      'Re-Nurture': "bg-amber-100 text-amber-800 border border-amber-300",
      Duplicates: "bg-zinc-100 text-zinc-650 border border-zinc-250",
    };
    return (
      <select
        value={currentStatus}
        onChange={(e) => handleUpdateStatus(leadId, e.target.value as Lead['status'])}
        onClick={(e) => e.stopPropagation()}
        className={`px-2.5 py-1 text-xs font-semibold rounded-full uppercase tracking-wider bg-white border cursor-pointer outline-none focus:ring-1 focus:ring-amber-500 ${styles[currentStatus] || "bg-slate-50 text-slate-655"}`}
      >
        {([
          'Attempted', 'Details Sent', 'Interested', 'Visit Scheduled', 'Post Visit', 
          'Negotiation', 'Documentation', 'Deal Closed', 'Not Interested', 
          'Dead / No Response', 'Re-Nurture', 'Duplicates',
          'New', 'Contacted', 'In Progress', 'Converted', 'Lost'
        ] as Lead['status'][]).map(st => (
          <option key={st} value={st} className="bg-white text-slate-800 normal-case">{st}</option>
        ))}
      </select>
    );
  };

  const getServiceStatusBadge = (status: ServiceRecord['status']) => {
    const styles = {
      Pending: "bg-yellow-50 text-yellow-700 border border-yellow-250",
      'In Progress': "bg-sky-50 text-sky-700 border border-sky-250",
      Completed: "bg-emerald-50 text-emerald-700 border border-emerald-250",
    };
    return (
      <span className={`px-2.5 py-1 text-xs font-bold rounded-full uppercase tracking-wider whitespace-nowrap ${styles[status]}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="flex h-screen bg-slate-50 text-slate-800 font-sans overflow-hidden w-full">
      
      {/* Toast Notifications */}
      <div className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2 max-w-sm w-full">
        <AnimatePresence>
          {toasts.map(t => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`p-4 rounded-lg shadow-xl border flex items-start gap-3 backdrop-blur-md ${
                t.type === 'warning' 
                  ? 'bg-rose-50 border-rose-200 text-rose-800' 
                  : t.type === 'info' 
                  ? 'bg-sky-50 border-sky-200 text-sky-800' 
                  : 'bg-emerald-50 border-emerald-200 text-emerald-800'
              }`}
            >
              {t.type === 'warning' ? <AlertTriangle className="w-5 h-5 flex-shrink-0 text-rose-550" /> : 
               t.type === 'info' ? <AlertCircle className="w-5 h-5 flex-shrink-0 text-sky-550" /> : 
               <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-550" />}
              <div className="text-sm font-medium">{t.message}</div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isMobileSidebarOpen && (
        <div 
          onClick={() => setIsMobileSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-40 md:hidden"
        />
      )}

      {/* Left Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-primary text-white flex flex-col justify-between border-r border-white/10 select-none transition-transform duration-300 md:static md:translate-x-0 ${
        isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div>
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-secondary rounded flex items-center justify-center shadow-xs shrink-0">
                <Building2 className="text-[#0A2342] w-5 h-5 font-bold" />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-display font-bold text-base leading-none tracking-wider uppercase">
                  Rajesh Group
                </span>
                <span className="text-secondary text-[10px] uppercase tracking-widest font-semibold mt-1">
                  CRM Portal
                </span>
              </div>
            </div>
            {/* Mobile Close Button */}
            <button 
              onClick={() => setIsMobileSidebarOpen(false)}
              className="md:hidden text-white/75 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Sidebar Nav Items */}
          <nav className="p-4 space-y-1">
            {currentView === 'admin' ? (
              <>
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    activeTab === 'dashboard'
                      ? 'bg-secondary text-slate-950 font-bold shadow-xs'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  CRM Dashboard
                </button>

                <button
                  onClick={() => setActiveTab('leads')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    activeTab === 'leads'
                      ? 'bg-secondary text-slate-950 font-bold shadow-xs'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Users className="w-4 h-4" />
                  Leads Registry
                </button>

                <button
                  onClick={() => setActiveTab('todays-work')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    activeTab === 'todays-work'
                      ? 'bg-secondary text-slate-950 font-bold shadow-xs'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  Today's Focus
                </button>

                <button
                  onClick={() => setActiveTab('staff-track')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    activeTab === 'staff-track'
                      ? 'bg-secondary text-slate-950 font-bold shadow-xs'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <UserCheck className="w-4 h-4" />
                  Staff Activity
                </button>

                <button
                  onClick={() => setActiveTab('services')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    activeTab === 'services'
                      ? 'bg-secondary text-slate-950 font-bold shadow-xs'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Wrench className="w-4 h-4" />
                  Repairs Registry
                </button>

                <button
                  onClick={() => setActiveTab('meta')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    activeTab === 'meta'
                      ? 'bg-secondary text-slate-950 font-bold shadow-xs'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <RefreshCw className="w-4 h-4" />
                  Meta Ad Connect
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setActiveTab('leads')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    activeTab === 'leads'
                      ? 'bg-secondary text-slate-950 font-bold shadow-xs'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Users className="w-4 h-4" />
                  My Assigned Leads
                </button>

                <button
                  onClick={() => setActiveTab('todays-work')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    activeTab === 'todays-work'
                      ? 'bg-secondary text-slate-950 font-bold shadow-xs'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  Today's Tasks
                </button>
              </>
            )}
          </nav>
        </div>

        {/* User profile widget + Role Switcher */}
        <div className="p-4 border-t border-white/10 bg-black/20 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 select-none ${
                currentView === 'admin' 
                  ? 'bg-slate-700 text-white' 
                  : STAFF_MEMBERS.find(s => s.id === currentView)?.color
              }`}>
                {currentView === 'admin' ? 'AD' : STAFF_MEMBERS.find(s => s.id === currentView)?.avatar}
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="text-xs font-semibold text-white truncate max-w-[110px]">
                  {currentView === 'admin' ? 'Administrator' : STAFF_MEMBERS.find(s => s.id === currentView)?.name}
                </span>
                <span className="text-[10px] text-slate-450 capitalize font-medium">
                  {currentView === 'admin' ? 'System Owner' : STAFF_MEMBERS.find(s => s.id === currentView)?.role}
                </span>
              </div>
            </div>
            
            <select
              value={currentView}
              onChange={(e) => {
                setCurrentView(e.target.value as any);
                setSelectedLeads([]);
              }}
              className="bg-transparent hover:bg-white/5 text-white py-1 px-1.5 rounded cursor-pointer outline-none border border-white/20 text-[11px] font-semibold w-[76px] shrink-0"
            >
              <option value="admin" className="bg-[#0A2342] text-white">Admin</option>
              {STAFF_MEMBERS.map(staff => (
                <option key={staff.id} value={staff.id} className="bg-[#0A2342] text-white">
                  {staff.name.split(' ')[0]}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => navigate('/')}
            className="w-full flex items-center justify-center gap-2 py-2 border border-white/15 hover:border-white/30 rounded-lg text-slate-300 hover:text-white transition-colors text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Exit Portal
          </button>
        </div>
      </aside>

      {/* Main Content Pane */}
      <div className="flex-grow flex flex-col overflow-hidden bg-[#F8FAFC]">
        {/* Top Header Bar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 shrink-0">
          <div className="flex items-center gap-2 md:gap-3">
            <button 
              onClick={() => setIsMobileSidebarOpen(true)}
              className="md:hidden text-slate-650 hover:text-slate-900 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="text-slate-400 font-medium text-xs hidden sm:inline">Control Center</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300 hidden sm:inline" />
            <span className="text-slate-900 font-display font-bold text-sm tracking-wide capitalize truncate max-w-[120px] sm:max-w-none">
              {activeTab === 'todays-work' ? "Today's Focus" : activeTab === 'meta' ? 'Meta Integration' : activeTab === 'staff-track' ? 'Staff Tracker' : activeTab}
            </span>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
              <span className="text-[9px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-wider truncate max-w-[80px] sm:max-w-none">
                {currentView === 'admin' ? 'Admin' : 'Staff Mode'}
              </span>
            </div>
            {currentView === 'admin' && activeTab === 'leads' && (
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="px-4 py-2 bg-[#0A2342] hover:bg-[#123866] text-white text-xs font-bold uppercase tracking-wider rounded-lg flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add Lead Entry
              </button>
            )}
          </div>
        </header>

        {/* Scrollable page body */}
        <div className="flex-grow overflow-y-auto p-4 md:p-8 max-w-[1600px] w-full mx-auto">
          {currentView === 'admin' && (
          <div className="space-y-8">
            {activeTab === 'dashboard' && (
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <div className="text-[10px] font-bold uppercase text-slate-400 mb-2">Total FB Leads</div>
                <div className="text-2xl font-extrabold text-slate-950">{totalLeadsCount}</div>
                <div className="text-[10px] text-emerald-600 font-semibold mt-1">+18% sync yield</div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <div className="text-[10px] font-bold uppercase text-slate-400 mb-2">Unassigned</div>
                <div className="text-2xl font-extrabold text-slate-950 flex items-center gap-1.5">
                  {unassignedLeadsCount}
                  {unassignedLeadsCount > 0 && <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>}
                </div>
                <div className="text-[10px] text-slate-500 mt-1">Pending allocation</div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <div className="text-[10px] font-bold uppercase text-slate-400 mb-2">Active Service Jobs</div>
                <div className="text-2xl font-extrabold text-slate-950 flex items-center gap-1.5 text-blue-600">
                  <Wrench className="w-5 h-5 text-slate-400" />
                  {activeRepairsCount}
                </div>
                <div className="text-[10px] text-slate-500 mt-1">Repairs in progress</div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <div className="text-[10px] font-bold uppercase text-slate-400 mb-2">Service Completed</div>
                <div className="text-2xl font-extrabold text-slate-950 text-emerald-600 flex items-center gap-1.5">
                  <CheckCircle2 className="w-5 h-5 text-slate-400" />
                  {totalRepairsCompletedCount}
                </div>
                <div className="text-[10px] text-emerald-600 font-semibold mt-1">100% resolution</div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm col-span-2 lg:col-span-1">
                <div className="text-[10px] font-bold uppercase text-slate-400 mb-2">Service Cost Billing</div>
                <div className="text-2xl font-extrabold text-amber-600 flex items-center">
                  <IndianRupee className="w-4 h-4" />
                  {totalServiceRevenue.toLocaleString()}
                </div>
                <div className="text-[10px] text-slate-555 mt-1">Completed repair revenue</div>
              </div>
            </div>
            )}

            {/* Campaign Integration & Meta Connector section */}
            {activeTab === 'meta' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Facebook Ad Campaigns Status */}
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm lg:col-span-2">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-ping"></div>
                    <h3 className="font-display font-bold text-lg text-slate-900">Facebook Ad Campaigns Status</h3>
                  </div>
                  <span className="text-xs text-blue-600 font-semibold border border-blue-500/20 px-2 py-0.5 rounded bg-blue-50">
                    Live Meta Integration
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {campaigns.map(camp => (
                    <div key={camp.id} className="bg-slate-50 p-4 rounded-lg border border-slate-200 hover:border-slate-300 transition-all">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-sm text-slate-800 line-clamp-1">{camp.name}</h4>
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                          camp.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                        }`}>
                          {camp.status}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-slate-200 text-center">
                        <div>
                          <div className="text-[10px] uppercase text-slate-400 font-bold">Leads</div>
                          <div className="text-sm font-extrabold text-slate-800 mt-0.5">{camp.leadsCount}</div>
                        </div>
                        <div>
                          <div className="text-[10px] uppercase text-slate-400 font-bold">Spent</div>
                          <div className="text-sm font-extrabold text-slate-700 mt-0.5">₹{camp.spent.toLocaleString()}</div>
                        </div>
                        <div>
                          <div className="text-[10px] uppercase text-slate-400 font-bold">Avg. CPL</div>
                          <div className="text-sm font-extrabold text-amber-600 mt-0.5">₹{camp.cpl}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sync Facebook Leads Simulator Box */}
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl pointer-events-none"></div>
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="bg-blue-600 p-1.5 rounded text-white">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Ad webhook integration</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Simulate FB Ad Leads</h3>
                  <p className="text-xs text-slate-500 leading-relaxed mb-6">
                    Connect and pull lead capture forms directly from Rajesh Group Facebook Ads Manager. Simulates Graph API Webhooks.
                  </p>

                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-550 mb-1">
                        Select FB Campaign Form
                      </label>
                      <select
                        value={selectedFbCampaign}
                        onChange={(e) => setSelectedFbCampaign(e.target.value)}
                        className="w-full text-xs bg-slate-50 border border-slate-200 rounded px-2.5 py-2 text-slate-800 outline-none focus:border-amber-500 focus:bg-white"
                      >
                        {campaigns.map(c => (
                          <option key={c.id} value={c.name}>{c.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {isSyncing ? (
                  <div className="bg-slate-950 p-4 rounded-lg border border-slate-900 mb-2 font-mono text-[11px] text-slate-355 min-h-[140px] flex flex-col justify-between">
                    <div className="space-y-1">
                      {syncLogs.map((log, idx) => (
                        <div key={idx} className={`${idx === syncLogs.length - 1 ? 'text-amber-400' : 'text-slate-400'}`}>
                          {log}
                        </div>
                      ))}
                      {syncStep < 3 && (
                        <div className="flex items-center gap-1.5 text-blue-400 mt-1">
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Requesting Graph API endpoint...</span>
                        </div>
                      )}
                    </div>
                    
                    {syncStep === 4 && (
                      <button
                        onClick={importSyncedLeads}
                        className="w-full mt-4 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold uppercase tracking-wider text-xs py-2 px-3 rounded flex items-center justify-center gap-1 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" /> Approve & Import {syncedLeadsCount} Leads
                      </button>
                    )}
                  </div>
                ) : (
                  <button
                    onClick={handleFacebookSync}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold uppercase tracking-wider text-xs py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Sync facebook Leads
                  </button>
                )}
              </div>
            </div>
            )}

            {/* Central Work Ledger Section */}
            <div className="space-y-4">
              {activeTab === 'leads' && (
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                  {/* Header & Filter Row */}
                  <div className="p-6 border-b border-slate-200 bg-slate-50/50">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                      <h3 className="font-display font-bold text-lg text-slate-900">Leads Database</h3>
                      <button
                        onClick={() => setIsAddModalOpen(true)}
                        className="px-4 py-2 bg-[#0A2342] hover:bg-[#123866] text-white font-bold text-xs uppercase tracking-wider rounded flex items-center gap-2 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add Lead Manually
                      </button>
                    </div>

                    {/* Filters Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                          <Search className="w-4 h-4" />
                        </span>
                        <input
                          type="text"
                          placeholder="Search name, phone, budget..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 bg-white border border-slate-250 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-amber-500"
                        />
                      </div>

                      <div className="flex items-center gap-2 bg-white border border-slate-250 rounded-lg px-2 py-1">
                        <span className="text-[10px] font-bold uppercase text-slate-400 px-1">Status</span>
                        <select
                          value={statusFilter}
                          onChange={(e) => setStatusFilter(e.target.value)}
                          className="flex-grow bg-transparent text-xs text-slate-700 border-none outline-none pr-6 cursor-pointer"
                        >
                          <option value="All">All Statuses</option>
                          <option value="Attempted">Attempted</option>
                          <option value="Details Sent">Details Sent</option>
                          <option value="Interested">Interested</option>
                          <option value="Visit Scheduled">Visit Scheduled</option>
                          <option value="Post Visit">Post Visit</option>
                          <option value="Negotiation">Negotiation</option>
                          <option value="Documentation">Documentation</option>
                          <option value="Deal Closed">Deal Closed</option>
                          <option value="Not Interested">Not Interested</option>
                          <option value="Dead / No Response">Dead / No Response</option>
                          <option value="Re-Nurture">Re-Nurture</option>
                          <option value="Duplicates">Duplicates</option>
                          <option value="New">New (Legacy)</option>
                          <option value="Contacted">Contacted (Legacy)</option>
                          <option value="In Progress">In Progress (Legacy)</option>
                          <option value="Converted">Converted (Legacy)</option>
                          <option value="Lost">Lost (Legacy)</option>
                        </select>
                      </div>

                      <div className="flex items-center gap-2 bg-white border border-slate-250 rounded-lg px-2 py-1">
                        <span className="text-[10px] font-bold uppercase text-slate-400 px-1">Campaign</span>
                        <select
                          value={campaignFilter}
                          onChange={(e) => setCampaignFilter(e.target.value)}
                          className="flex-grow bg-transparent text-xs text-slate-700 border-none outline-none pr-6 cursor-pointer"
                        >
                          <option value="All">All Campaigns</option>
                          {campaigns.map(c => (
                            <option key={c.id} value={c.name}>{c.name.split(" - ")[0]}</option>
                          ))}
                        </select>
                      </div>

                      <div className="flex items-center gap-2 bg-white border border-slate-250 rounded-lg px-2 py-1">
                        <span className="text-[10px] font-bold uppercase text-slate-400 px-1">Agent</span>
                        <select
                          value={assignmentFilter}
                          onChange={(e) => setAssignmentFilter(e.target.value)}
                          className="flex-grow bg-transparent text-xs text-slate-700 border-none outline-none pr-6 cursor-pointer"
                        >
                          <option value="All">All Assignments</option>
                          <option value="Unassigned">Unassigned Only</option>
                          <option value="Assigned">Assigned Only</option>
                          {STAFF_MEMBERS.map(staff => (
                            <option key={staff.id} value={staff.id}>{staff.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Bulk Actions floating bar */}
                  <AnimatePresence>
                    {selectedLeads.length > 0 && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="bg-amber-500/10 border-b border-amber-500/20 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3">
                          <span className="bg-[#0A2342] text-white px-2.5 py-0.5 rounded text-xs font-bold font-mono">
                            {selectedLeads.length} selected
                          </span>
                          <span className="text-xs text-slate-650 font-bold">Bulk Distribution:</span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            onClick={distributeRoundRobin}
                            className="px-3.5 py-1.5 bg-white hover:bg-slate-55 text-slate-850 border border-slate-300 rounded text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 shadow-sm transition-colors"
                          >
                            <UserPlus className="w-3.5 h-3.5 text-amber-600" /> Auto-Distribute (Round-Robin)
                          </button>

                          <div className="flex items-center bg-white border border-slate-350 rounded text-xs shadow-sm">
                            <span className="text-[10px] text-slate-400 uppercase font-bold px-2">Assign to:</span>
                            <select
                              onChange={(e) => {
                                if (e.target.value === "") return;
                                assignLeadsToAgent(e.target.value === "none" ? null : e.target.value);
                                e.target.value = "";
                              }}
                              className="bg-transparent text-slate-700 border-none outline-none py-1.5 pr-8 pl-1 cursor-pointer"
                            >
                              <option value="">Choose Agent...</option>
                              <option value="none">Unassigned (Clear)</option>
                              {STAFF_MEMBERS.map(staff => (
                                <option key={staff.id} value={staff.id}>{staff.name}</option>
                              ))}
                            </select>
                          </div>

                          <button
                            onClick={handleDeleteLeads}
                            className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded transition-colors shadow-sm"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-wider">
                          <th className="py-4 px-6 w-12 text-center">
                            <button
                              onClick={() => handleSelectAll(filteredLeads)}
                              className="text-slate-400 hover:text-slate-700"
                            >
                              {filteredLeads.length > 0 && filteredLeads.every(l => selectedLeads.includes(l.id)) ? (
                                <CheckSquare className="w-4 h-4 text-amber-600" />
                              ) : (
                                <Square className="w-4 h-4" />
                              )}
                            </button>
                          </th>
                          <th className="py-4 px-4">Lead Info</th>
                          <th className="py-4 px-4">Meta Campaign</th>
                          <th className="py-4 px-4">Budget</th>
                          <th className="py-4 px-4">Repairs Logs</th>
                          <th className="py-4 px-4">Status</th>
                          <th className="py-4 px-4">Assigned Agent</th>
                          <th className="py-4 px-4 text-center">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 text-xs">
                        {filteredLeads.length === 0 ? (
                          <tr>
                            <td colSpan={8} className="text-center py-12 text-slate-400 font-medium">
                              No leads found matching current filters.
                            </td>
                          </tr>
                        ) : (
                          filteredLeads.map(lead => {
                            const assignedAgent = STAFF_MEMBERS.find(s => s.id === lead.assignedTo);
                            const isSelected = selectedLeads.includes(lead.id);
                            const repairsCount = lead.serviceRecords?.length || 0;
                            const completedRepairs = lead.serviceRecords?.filter(r => r.status === 'Completed').length || 0;
                            
                            return (
                              <tr 
                                key={lead.id} 
                                className={`hover:bg-slate-50/50 transition-colors ${
                                  isSelected ? 'bg-amber-500/5' : ''
                                }`}
                              >
                                <td className="py-4 px-6 text-center">
                                  <button onClick={() => handleSelectLead(lead.id)} className="text-slate-400">
                                    {isSelected ? <CheckSquare className="w-4 h-4 text-amber-600" /> : <Square className="w-4 h-4" />}
                                  </button>
                                </td>

                                <td className="py-4 px-4">
                                  <div className="font-semibold text-slate-900 text-sm mb-1">{lead.name}</div>
                                  <div className="flex flex-col gap-1 text-[11px] text-slate-500">
                                    <span className="flex items-center gap-1"><Phone className="w-3 h-3 text-slate-400" /> {lead.phone}</span>
                                    <span className="flex items-center gap-1"><Mail className="w-3 h-3 text-slate-400" /> {lead.email}</span>
                                  </div>
                                </td>

                                <td className="py-4 px-4">
                                  <div className="text-slate-800 font-medium max-w-[150px] truncate">{lead.campaign.split(" - ")[0]}</div>
                                  <div className="text-[10px] text-slate-400 mt-1 font-mono">{lead.date}</div>
                                </td>

                                <td className="py-4 px-4 font-semibold text-slate-700">
                                  {lead.budget || 'Not specified'}
                                </td>

                                {/* Repairs list indicator */}
                                <td className="py-4 px-4">
                                  {repairsCount > 0 ? (
                                    <div className="flex flex-col gap-1">
                                      <span className="text-[11px] font-bold text-slate-750 flex items-center gap-1">
                                        <Wrench className="w-3.5 h-3.5 text-amber-500 animate-spin-slow" /> {repairsCount} Jobs Logged
                                      </span>
                                      <span className="text-[10px] text-slate-500">
                                        ({completedRepairs}/{repairsCount} Completed)
                                      </span>
                                    </div>
                                  ) : (
                                    <span className="text-slate-400 italic text-[11px]">No services requested</span>
                                  )}
                                </td>

                                <td className="py-4 px-4">{getStatusDropdown(lead.id, lead.status)}</td>

                                <td className="py-4 px-4">
                                  <div className="flex items-center gap-1.5">
                                    <select
                                      value={lead.assignedTo || ""}
                                      onChange={(e) => {
                                        const newAgentId = e.target.value === "" ? null : e.target.value;
                                        assignSingleLeadToAgent(lead.id, newAgentId);
                                      }}
                                      className={`text-xs font-semibold rounded-lg px-2 py-1.5 border outline-none cursor-pointer w-full max-w-[155px] ${
                                        assignedAgent 
                                          ? 'bg-slate-50 border-slate-300 text-slate-800 font-medium' 
                                          : 'bg-rose-50/50 border-rose-200 text-rose-700 font-bold'
                                      }`}
                                    >
                                      <option value="">Unassigned</option>
                                      {STAFF_MEMBERS.map(staff => (
                                        <option key={staff.id} value={staff.id}>
                                          {staff.name}
                                        </option>
                                      ))}
                                    </select>
                                  </div>
                                </td>

                                <td className="py-4 px-4 text-center">
                                  <button
                                    onClick={() => { setViewingLead(lead); setDrawerTab('profile'); }}
                                    className="px-3 py-1 bg-white hover:bg-slate-55 text-slate-700 rounded font-semibold text-[11px] inline-flex items-center gap-1 transition-colors border border-slate-350 shadow-sm"
                                  >
                                    Manage Lead
                                    <ChevronRight className="w-3.5 h-3.5" />
                                  </button>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Sub-Tab 2: Global Service / Repair logs */}
              {activeTab === 'services' && (
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                  
                  {/* Service filter header */}
                  <div className="p-6 border-b border-slate-200 bg-slate-50/50">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h3 className="font-display font-bold text-lg text-slate-900">After-Sales Repair Registry</h3>
                        <p className="text-xs text-slate-500 mt-1">Audit log of plumbing, electrical, waterproof, and maintenance works completed for buyers.</p>
                      </div>

                      {/* Filters */}
                      <div className="flex flex-wrap gap-2">
                        <select
                          value={serviceStatusFilter}
                          onChange={(e) => setServiceStatusFilter(e.target.value)}
                          className="bg-white border border-slate-250 rounded px-2.5 py-1.5 text-xs text-slate-700 outline-none"
                        >
                          <option value="All">All Repair Statuses</option>
                          <option value="Pending">Pending</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Completed">Completed</option>
                        </select>

                        <select
                          value={serviceTechnicianFilter}
                          onChange={(e) => setServiceTechnicianFilter(e.target.value)}
                          className="bg-white border border-slate-250 rounded px-2.5 py-1.5 text-xs text-slate-700 outline-none"
                        >
                          <option value="All">All Supervisors (Staff)</option>
                          {STAFF_MEMBERS.map(staff => (
                            <option key={staff.id} value={staff.id}>{staff.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Repair Logs Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-wider">
                          <th className="py-4 px-6">Customer (Buyer)</th>
                          <th className="py-4 px-4">Repair Job Type</th>
                          <th className="py-4 px-4">Description</th>
                          <th className="py-4 px-4">Service Cost</th>
                          <th className="py-4 px-4">Date Logged</th>
                          <th className="py-4 px-4">Supervisor Assigned</th>
                          <th className="py-4 px-4">Status</th>
                          <th className="py-4 px-6 text-center">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 text-xs">
                        {globalServiceLogs.length === 0 ? (
                          <tr>
                            <td colSpan={8} className="text-center py-12 text-slate-450 italic">
                              No repair requests logged matching filters.
                            </td>
                          </tr>
                        ) : (
                          globalServiceLogs.map(log => {
                            const tech = STAFF_MEMBERS.find(s => s.id === log.record.technician);
                            
                            return (
                              <tr key={log.record.id} className="hover:bg-slate-50/50 transition-colors">
                                {/* Buyer client */}
                                <td className="py-4 px-6">
                                  <div className="font-semibold text-slate-900">{log.clientName}</div>
                                  <div className="text-[10px] text-slate-500 mt-0.5">{log.clientPhone}</div>
                                </td>

                                {/* Repair type */}
                                <td className="py-4 px-4">
                                  <span className="font-semibold text-slate-800 flex items-center gap-1.5">
                                    <Hammer className="w-3.5 h-3.5 text-slate-400" />
                                    {log.record.type}
                                  </span>
                                </td>

                                {/* Description */}
                                <td className="py-4 px-4 max-w-[200px] truncate" title={log.record.description}>
                                  {log.record.description}
                                </td>

                                {/* Billing */}
                                <td className="py-4 px-4 font-bold text-slate-800">
                                  ₹{log.record.cost.toLocaleString()}
                                </td>

                                {/* Date */}
                                <td className="py-4 px-4 text-slate-500 font-mono">
                                  {log.record.date}
                                </td>

                                {/* Tech supervisor */}
                                <td className="py-4 px-4">
                                  {tech ? (
                                    <span className="inline-flex items-center gap-1.5">
                                      <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold ${tech.color}`}>
                                        {tech.avatar}
                                      </span>
                                      <span className="font-medium text-slate-750">{tech.name}</span>
                                    </span>
                                  ) : (
                                    <span className="text-slate-400 italic">Unassigned</span>
                                  )}
                                </td>

                                {/* Status */}
                                <td className="py-4 px-4">
                                  {getServiceStatusBadge(log.record.status)}
                                </td>

                                {/* Action to jump to Lead */}
                                <td className="py-4 px-6 text-center">
                                  <button
                                    onClick={() => {
                                      const fullLead = leads.find(l => l.id === log.leadId);
                                      if (fullLead) {
                                        setViewingLead(fullLead);
                                        setDrawerTab('services');
                                      }
                                    }}
                                    className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded text-[10px] font-bold transition-colors"
                                  >
                                    View / Edit
                                  </button>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Sub-Tab 3: Today's Work suggestions */}
              {activeTab === 'todays-work' && (
                <div className="bg-[#F5F7FA] rounded-xl border border-slate-200 shadow-sm p-4 md:p-6">
                  <TodaysWork embedded={true} />
                </div>
              )}

              {/* Sub-Tab 4: Staff Activity Tracker */}
              {activeTab === 'staff-track' && (
                <div className="space-y-4">
                  <StaffActivityTracker 
                    onViewLead={(lead) => {
                      setViewingLead(lead);
                    }}
                    onSetDrawerTab={setDrawerTab}
                  />
                </div>
              )}

            </div>

            {/* Custom Analytics Section */}
            {activeTab === 'dashboard' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Agent Performance Chart */}
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h4 className="font-display font-bold text-base text-slate-900 mb-4 flex items-center gap-2">
                  <Users className="w-4 h-4 text-amber-500" /> Staff Distribution & Conversion
                </h4>
                <div className="space-y-4">
                  {STAFF_MEMBERS.map(staff => {
                    const staffLeads = leads.filter(l => l.assignedTo === staff.id);
                    const totalCount = staffLeads.length;
                    const convertedCount = staffLeads.filter(l => l.status === 'Converted').length;
                    const rate = totalCount > 0 ? Math.round((convertedCount / totalCount) * 100) : 0;
                    const maxLeads = Math.max(...STAFF_MEMBERS.map(s => leads.filter(l => l.assignedTo === s.id).length), 1);
                    const pctOfMax = (totalCount / maxLeads) * 100;

                    return (
                      <div key={staff.id} className="space-y-1.5">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-700">{staff.name}</span>
                          <span className="text-slate-555 font-mono">
                            {totalCount} leads assigned <span className="text-purple-600 ml-1">({rate}% converted)</span>
                          </span>
                        </div>
                        <div className="w-full bg-slate-100 h-3 rounded overflow-hidden flex">
                          <div style={{ width: `${pctOfMax}%` }} className={`${staff.color.split(' ')[0]} h-full rounded transition-all duration-500`}></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Status breakdown Chart */}
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h4 className="font-display font-bold text-base text-slate-900 mb-4 flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-amber-500" /> Status Breakdown
                </h4>
                <div className="space-y-4">
                  {['Attempted', 'Details Sent', 'Interested', 'Visit Scheduled', 'Post Visit', 'Negotiation', 'Documentation', 'Deal Closed', 'Not Interested', 'Dead / No Response', 'Re-Nurture', 'Duplicates', 'New', 'Contacted', 'In Progress', 'Converted', 'Lost'].map(statusName => {
                    const count = leads.filter(l => l.status === statusName).length;
                    const maxCount = Math.max(...['Attempted', 'Details Sent', 'Interested', 'Visit Scheduled', 'Post Visit', 'Negotiation', 'Documentation', 'Deal Closed', 'Not Interested', 'Dead / No Response', 'Re-Nurture', 'Duplicates', 'New', 'Contacted', 'In Progress', 'Converted', 'Lost'].map(s => leads.filter(l => l.status === s).length), 1);
                    const percent = totalLeadsCount > 0 ? Math.round((count / totalLeadsCount) * 100) : 0;
                    const barScale = (count / maxCount) * 100;

                    const barColors: Record<string, string> = {
                      New: "bg-emerald-500",
                      Contacted: "bg-blue-500",
                      'In Progress': "bg-amber-500",
                      Converted: "bg-purple-500",
                      Lost: "bg-slate-400",
                      Attempted: "bg-slate-500",
                      'Details Sent': "bg-sky-500",
                      Interested: "bg-indigo-500",
                      'Visit Scheduled': "bg-purple-650",
                      'Post Visit': "bg-fuchsia-500",
                      Negotiation: "bg-orange-500",
                      Documentation: "bg-cyan-500",
                      'Deal Closed': "bg-emerald-600",
                      'Not Interested': "bg-rose-500",
                      'Dead / No Response': "bg-red-500",
                      'Re-Nurture': "bg-amber-600",
                      Duplicates: "bg-zinc-400",
                    };

                    return (
                      <div key={statusName} className="space-y-1.5">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-700">{statusName}</span>
                          <span className="text-slate-555 font-mono">
                            {count} leads <span className="text-slate-400">({percent}%)</span>
                          </span>
                        </div>
                        <div className="w-full bg-slate-100 h-3 rounded overflow-hidden">
                          <div style={{ width: `${barScale}%` }} className={`${barColors[statusName as Lead['status']]} h-full rounded transition-all duration-500`}></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            )}

          </div>
        )}

        {/* ========================================================================= */}
        {/* EMPLOYEE PORTAL VIEW */}
        {/* ========================================================================= */}
        {currentView !== 'admin' && (
          (() => {
            const currentStaff = STAFF_MEMBERS.find(s => s.id === currentView);
            if (!currentStaff) return null;

            const myLeads = leads.filter(l => l.assignedTo === currentView);
            const myNewLeads = myLeads.filter(l => l.status === 'New').length;
            const myConvertedLeads = myLeads.filter(l => l.status === 'Converted').length;

            return (
              <div className="space-y-8">
                
                {/* Employee Welcome Info Banner */}
                <div className="bg-[#0A2342] text-white p-6 rounded-2xl border border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <span className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-bold shrink-0 ${currentStaff.color}`}>
                      {currentStaff.avatar}
                    </span>
                    <div>
                      <h2 className="text-xl font-bold font-display">{currentStaff.name}</h2>
                      <p className="text-xs text-slate-300 mt-0.5">{currentStaff.role} • {currentStaff.email}</p>
                      <div className="inline-block mt-2 px-2.5 py-0.5 bg-white/10 text-[10px] text-slate-350 rounded-md font-mono border border-white/10">
                        Staff Authorization Token Active
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4 border-t border-slate-700 md:border-none pt-4 md:pt-0">
                    <div className="bg-white/5 px-5 py-3 rounded-lg text-center border border-white/10 min-w-[90px]">
                      <div className="text-[10px] uppercase text-slate-400 font-bold">My Leads</div>
                      <div className="text-2xl font-extrabold text-white mt-0.5">{myLeads.length}</div>
                    </div>
                    <div className="bg-white/5 px-5 py-3 rounded-lg text-center border border-white/10 min-w-[90px]">
                      <div className="text-[10px] uppercase text-slate-400 font-bold">New Alert</div>
                      <div className={`text-2xl font-extrabold mt-0.5 ${myNewLeads > 0 ? 'text-amber-400 animate-pulse' : 'text-slate-400'}`}>
                        {myNewLeads}
                      </div>
                    </div>
                    <div className="bg-white/5 px-5 py-3 rounded-lg text-center border border-white/10 min-w-[90px]">
                      <div className="text-[10px] uppercase text-slate-400 font-bold font-display">Converted</div>
                      <div className="text-2xl font-extrabold text-purple-400 mt-0.5">{myConvertedLeads}</div>
                    </div>
                  </div>
                </div>

                {/* Today's Tasks suggestions for staff */}
                {activeTab === 'todays-work' && (
                  <div className="bg-[#F5F7FA] rounded-xl border border-slate-200 shadow-sm p-4 md:p-6 animate-in fade-in duration-300">
                    <TodaysWork embedded={true} agentId={currentView} />
                  </div>
                )}

                {/* Staff View: Leads list */}
                {activeTab === 'leads' && (
                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <h3 className="font-display font-bold text-lg text-slate-900">Leads Assigned to Me</h3>

                      <div className="flex gap-3">
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                            <Search className="w-4 h-4" />
                          </span>
                          <input
                            type="text"
                            placeholder="Search my leads..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9 pr-3 py-1.5 bg-white border border-slate-250 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-amber-500"
                          />
                        </div>
                        
                        <select
                          value={statusFilter}
                          onChange={(e) => setStatusFilter(e.target.value)}
                          className="bg-white border border-slate-250 rounded px-2 py-1.5 text-xs text-slate-700 outline-none"
                        >
                          <option value="All">All Statuses</option>
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Converted">Converted</option>
                          <option value="Lost">Lost</option>
                        </select>
                      </div>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-left">
                        <thead>
                          <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-wider">
                            <th className="py-4 px-6">Lead Info</th>
                            <th className="py-4 px-4">FB Campaign</th>
                            <th className="py-4 px-4">Client Budget</th>
                            <th className="py-4 px-4">Status</th>
                            <th className="py-4 px-6 text-center">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 text-xs">
                          {filteredLeads.length === 0 ? (
                            <tr>
                              <td colSpan={5} className="text-center py-12 text-slate-400 font-medium">
                                No active leads assigned matching your criteria.
                              </td>
                            </tr>
                          ) : (
                            filteredLeads.map(lead => {
                              return (
                                <tr key={lead.id} className="hover:bg-slate-50/50 transition-colors">
                                  
                                  <td className="py-4 px-6">
                                    <div className="font-semibold text-slate-900 text-sm mb-1">{lead.name}</div>
                                    <div className="flex flex-col gap-1 text-[11px] text-slate-500">
                                      <span className="flex items-center gap-1"><Phone className="w-3 h-3 text-slate-450" /> {lead.phone}</span>
                                      <span className="flex items-center gap-1"><Mail className="w-3 h-3 text-slate-450" /> {lead.email}</span>
                                    </div>
                                  </td>

                                  <td className="py-4 px-4">
                                    <div className="text-slate-800 font-medium">{lead.campaign.split(" - ")[0]}</div>
                                    <div className="text-[10px] text-slate-400 mt-1 font-mono">{lead.date}</div>
                                  </td>

                                  <td className="py-4 px-4 font-semibold text-slate-700">
                                    {lead.budget || 'Not specified'}
                                  </td>

                                  <td className="py-4 px-4">
                                    {getStatusDropdown(lead.id, lead.status)}
                                  </td>

                                  <td className="py-4 px-6 text-center">
                                    <button
                                      onClick={() => { setViewingLead(lead); setDrawerTab('profile'); }}
                                      className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded text-[11px] inline-flex items-center gap-1 transition-colors"
                                    >
                                      Process Lead
                                      <ArrowRight className="w-3.5 h-3.5" />
                                    </button>
                                  </td>
                                </tr>
                              );
                            })
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Staff Sub-tab 2: Supervised repairs list */}
                {activeTab === 'services' && (
                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-slate-200 bg-slate-50/50">
                      <h3 className="font-display font-bold text-lg text-slate-900 font-display">My Repair Jobs Panel</h3>
                      <p className="text-xs text-slate-500 mt-1">Repairs assigned to you to supervise, coordinate or fix. Filtered for {currentStaff.name}.</p>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-left">
                        <thead>
                          <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-wider">
                            <th className="py-4 px-6">Client / Buyer</th>
                            <th className="py-4 px-4">Repair type</th>
                            <th className="py-4 px-4">Job Description</th>
                            <th className="py-4 px-4">Cost Billing</th>
                            <th className="py-4 px-4">Date Logged</th>
                            <th className="py-4 px-4">Status</th>
                            <th className="py-4 px-6 text-center">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 text-xs">
                          {globalServiceLogs.length === 0 ? (
                            <tr>
                              <td colSpan={7} className="text-center py-12 text-slate-450 italic">
                                No repair tasks under your supervision currently.
                              </td>
                            </tr>
                          ) : (
                            globalServiceLogs.map(log => (
                              <tr key={log.record.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="py-4 px-6 font-semibold text-slate-900">{log.clientName}</td>
                                <td className="py-4 px-4 font-bold text-slate-850 flex items-center gap-1"><Hammer className="w-3.5 h-3.5 text-slate-400" />{log.record.type}</td>
                                <td className="py-4 px-4 max-w-[200px] truncate">{log.record.description}</td>
                                <td className="py-4 px-4 font-bold text-slate-800">₹{log.record.cost.toLocaleString()}</td>
                                <td className="py-4 px-4 text-slate-550 font-mono">{log.record.date}</td>
                                <td className="py-4 px-4">{getServiceStatusBadge(log.record.status)}</td>
                                <td className="py-4 px-6 text-center">
                                  <button
                                    onClick={() => {
                                      const fullLead = leads.find(l => l.id === log.leadId);
                                      if (fullLead) {
                                        setViewingLead(fullLead);
                                        setDrawerTab('services');
                                      }
                                    }}
                                    className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded text-[10px] font-bold"
                                  >
                                    Manage Job
                                  </button>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

              </div>
            );
          })()
        )}

        </div>

        {/* ========================================================================= */}
        {/* INTERACTIVE LEAD DETAIL DRAWER (SLIDE OUT OR MODAL) */}
        {/* ========================================================================= */}
        <AnimatePresence>
          {viewingLead && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                exit={{ opacity: 0 }}
                onClick={() => { setViewingLead(null); setIsAddingService(false); }}
                className="fixed inset-0 bg-black z-40"
              />

              {/* Drawer Container */}
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed inset-y-0 right-0 max-w-xl w-full bg-white border-l border-slate-200 z-50 shadow-2xl flex flex-col text-slate-800"
              >
                
                {/* Header */}
                <div className="p-6 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-amber-655 mb-1 block">
                      Lead ID: {viewingLead.id}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900">{viewingLead.name}</h3>
                  </div>
                  <button
                    onClick={() => { setViewingLead(null); setIsAddingService(false); }}
                    className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-200"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Sub Tab selection inside Drawer (Client Profile vs Service logs vs Audit history) */}
                <div className="flex border-b border-slate-200 bg-slate-50 px-6 overflow-x-auto whitespace-nowrap scrollbar-none">
                  <button
                    onClick={() => setDrawerTab('profile')}
                    className={`py-3 px-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all shrink-0 ${
                      drawerTab === 'profile' ? 'border-amber-500 text-slate-900' : 'border-transparent text-slate-450 hover:text-slate-700'
                    }`}
                  >
                    Client Details & Notes
                  </button>
                  {currentView === 'admin' && (
                    <button
                      onClick={() => setDrawerTab('services')}
                      className={`py-3 px-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all shrink-0 ${
                        drawerTab === 'services' ? 'border-amber-500 text-slate-900' : 'border-transparent text-slate-450 hover:text-slate-700'
                      }`}
                    >
                      After-Sales Service Logs ({(viewingLead.serviceRecords || []).length})
                    </button>
                  )}
                  <button
                    onClick={() => setDrawerTab('logs')}
                    className={`py-3 px-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all shrink-0 ${
                      drawerTab === 'logs' ? 'border-amber-500 text-slate-900' : 'border-transparent text-slate-450 hover:text-slate-700'
                    }`}
                  >
                    Update Logs ({(viewingLead.history || []).length})
                  </button>
                </div>

                {/* Content - Scrollable */}
                <div className="flex-grow overflow-y-auto p-6 space-y-6">
                  
                  {/* TAB 1: CLIENT PROFILE */}
                  {drawerTab === 'profile' && (
                    <>
                      {/* Action Step Bar: Status Update */}
                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-550 mb-3">
                          Update Lead Stage (Workflow Pipeline)
                        </label>
                        <div className="flex gap-2">
                          <select
                            value={viewingLead.status}
                            onChange={(e) => handleUpdateStatus(viewingLead.id, e.target.value as Lead['status'])}
                            className="w-full bg-white border border-slate-250 text-xs font-semibold text-slate-700 py-2.5 px-3 rounded-lg focus:outline-none focus:border-amber-500 cursor-pointer"
                          >
                            {([
                              'Attempted', 'Details Sent', 'Interested', 'Visit Scheduled', 'Post Visit', 
                              'Negotiation', 'Documentation', 'Deal Closed', 'Not Interested', 
                              'Dead / No Response', 'Re-Nurture', 'Duplicates',
                              'New', 'Contacted', 'In Progress', 'Converted', 'Lost'
                            ] as Lead['status'][]).map(st => (
                              <option key={st} value={st}>{st}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Information Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                          <div className="text-[10px] font-bold text-slate-450 uppercase tracking-wider">Phone</div>
                          <a href={`tel:${viewingLead.phone}`} className="text-sm font-semibold text-slate-800 hover:text-amber-600 mt-1 block flex items-center gap-1">
                            <Phone className="w-3.5 h-3.5 text-slate-400" /> {viewingLead.phone}
                          </a>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                          <div className="text-[10px] font-bold text-slate-450 uppercase tracking-wider">Email</div>
                          <a href={`mailto:${viewingLead.email}`} className="text-sm font-semibold text-slate-800 hover:text-amber-600 mt-1 block flex items-center gap-1 truncate">
                            <Mail className="w-3.5 h-3.5 text-slate-400" /> {viewingLead.email}
                          </a>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 col-span-2">
                          <div className="text-[10px] font-bold text-slate-450 uppercase tracking-wider">Facebook Campaign Form</div>
                          <div className="text-sm font-medium text-slate-800 mt-1 flex items-center gap-1.5">
                            <ExternalLink className="w-3.5 h-3.5 text-blue-600" /> {viewingLead.campaign}
                          </div>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                          <div className="text-[10px] font-bold text-slate-450 uppercase tracking-wider">Estimated Budget</div>
                          <div className="text-sm font-semibold text-amber-600 mt-1">
                            {viewingLead.budget || 'Not specified'}
                          </div>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                          <div className="text-[10px] font-bold text-slate-450 uppercase tracking-wider">Created Date</div>
                          <div className="text-sm font-medium text-slate-600 mt-1">
                            {viewingLead.date}
                          </div>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 col-span-2">
                          <div className="text-[10px] font-bold text-slate-450 uppercase tracking-wider mb-1.5">Assigned Agent</div>
                          {currentView === 'admin' ? (
                            <select
                              value={viewingLead.assignedTo || ""}
                              onChange={(e) => {
                                const newAgentId = e.target.value === "" ? null : e.target.value;
                                assignSingleLeadToAgent(viewingLead.id, newAgentId);
                              }}
                              className="w-full bg-white border border-slate-250 p-2 rounded text-xs text-slate-800 outline-none focus:border-amber-500 cursor-pointer"
                            >
                              <option value="">Unassigned</option>
                              {STAFF_MEMBERS.map(staff => (
                                <option key={staff.id} value={staff.id}>{staff.name} ({staff.role})</option>
                              ))}
                            </select>
                          ) : (
                            <div className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                              {(() => {
                                const tech = STAFF_MEMBERS.find(s => s.id === viewingLead.assignedTo);
                                return tech ? (
                                  <>
                                    <span className={`w-5.5 h-5.5 rounded-full flex items-center justify-center text-[9px] font-bold ${tech.color}`}>{tech.avatar}</span>
                                    <span>{tech.name} ({tech.role})</span>
                                  </>
                                ) : (
                                  <span className="text-slate-400 italic">Unassigned</span>
                                );
                              })()}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Add Notes */}
                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                        <h4 className="font-bold text-sm text-slate-800 mb-3 flex items-center gap-1.5">
                          <MessageSquare className="w-4 h-4 text-amber-600" /> Record Client Interaction (Log)
                        </h4>
                        <form onSubmit={(e) => handleAddNote(e, viewingLead.id)} className="space-y-3">
                          <textarea
                            value={newNoteText}
                            onChange={(e) => setNewNoteText(e.target.value)}
                            placeholder="Write details of phone call, query, or pricing negotiation..."
                            rows={3}
                            className="w-full bg-white border border-slate-250 rounded-lg p-3 text-xs text-slate-800 outline-none focus:border-amber-500 placeholder-slate-400"
                          />
                          <div className="flex justify-end">
                            <button
                              type="submit"
                              className="px-4 py-2 bg-[#0A2342] hover:bg-[#123866] text-white font-bold uppercase tracking-wider text-xs rounded transition-colors"
                            >
                              Submit Note
                            </button>
                          </div>
                        </form>
                      </div>

                      {/* Notes Timeline feed */}
                      <div className="space-y-3">
                        <h4 className="font-bold text-sm text-slate-800 border-b border-slate-200 pb-2">
                          Interaction Notes ({viewingLead.notes.length})
                        </h4>
                        {viewingLead.notes.length === 0 ? (
                          <p className="text-xs text-slate-400 italic">No notes recorded yet for this client.</p>
                        ) : (
                          <div className="space-y-3 max-h-[200px] overflow-y-auto pr-1">
                            {viewingLead.notes.map(note => (
                              <div key={note.id} className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs">
                                <div className="flex justify-between text-[10px] font-bold text-slate-400 mb-1">
                                  <span className="text-slate-700">{note.author}</span>
                                  <span className="font-mono">{note.date}</span>
                                </div>
                                <p className="text-slate-650 leading-relaxed font-normal">{note.text}</p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Full History */}
                      <div className="space-y-3 pt-4 border-t border-slate-200">
                        <h4 className="font-bold text-sm text-slate-800 flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-slate-500" /> Complete Audit Log / History
                        </h4>
                        <div className="space-y-3 border-l border-slate-200 ml-2.5 pl-4 relative">
                          {viewingLead.history.map(hist => (
                            <div key={hist.id} className="relative text-[11px] leading-relaxed">
                              <div className="absolute -left-[21.5px] top-1 w-2.5 h-2.5 bg-white rounded-full border border-slate-300"></div>
                              <div className="text-slate-650 font-semibold">{hist.action}</div>
                              <div className="text-[10px] text-slate-400 mt-0.5">By {hist.author} • {hist.date}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  {/* TAB 2: AFTER-SALES SERVICE & REPAIR LOGS */}
                  {drawerTab === 'services' && currentView === 'admin' && (
                    <div className="space-y-6">
                      
                      {/* Section Title & Add Action Button */}
                      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                        <h4 className="font-bold text-sm text-slate-800 flex items-center gap-1.5">
                          <Wrench className="w-4 h-4 text-amber-600 animate-spin-slow" /> After-Sales Repair Requests
                        </h4>
                        <button
                          onClick={() => {
                            setIsAddingService(!isAddingService);
                            setNewSrvTech(viewingLead.assignedTo || STAFF_MEMBERS[0].id);
                          }}
                          className="px-3 py-1 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold uppercase tracking-wider rounded flex items-center gap-1 transition-colors"
                        >
                          {isAddingService ? "Close Form" : "Log Repair Job"}
                        </button>
                      </div>

                      {/* Add Service Record Form */}
                      <AnimatePresence>
                        {isAddingService && (
                          <motion.form
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            onSubmit={(e) => handleAddServiceRecord(e, viewingLead.id)}
                            className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-4 overflow-hidden text-xs"
                          >
                            <h5 className="font-bold text-slate-900 border-b border-slate-200 pb-2">Create New Repair Ticket</h5>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div>
                                <label className="block text-[10px] font-bold text-slate-450 uppercase mb-1">Repair Category</label>
                                <select
                                  value={newSrvType}
                                  onChange={(e) => setNewSrvType(e.target.value)}
                                  className="w-full bg-white border border-slate-250 p-2 rounded text-slate-800 outline-none focus:border-amber-500"
                                >
                                  <option value="Plumbing">Plumbing</option>
                                  <option value="Electrical Repair">Electrical Repair</option>
                                  <option value="Waterproofing">Waterproofing</option>
                                  <option value="Masonry & Plaster">Masonry & Plaster</option>
                                  <option value="AC Maintenance">AC Maintenance</option>
                                  <option value="Painting touch-up">Painting touch-up</option>
                                  <option value="Carpentry Fix">Carpentry Fix</option>
                                  <option value="Others">Others</option>
                                </select>
                              </div>

                              <div>
                                <label className="block text-[10px] font-bold text-slate-450 uppercase mb-1">Service Bill (INR)</label>
                                <input
                                  type="number"
                                  required
                                  placeholder="e.g. 3500"
                                  value={newSrvCost}
                                  onChange={(e) => setNewSrvCost(e.target.value)}
                                  className="w-full bg-white border border-slate-250 p-2 rounded text-slate-800 outline-none focus:border-amber-500"
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block text-[10px] font-bold text-slate-450 uppercase mb-1">Repair Details & Description</label>
                              <textarea
                                required
                                rows={2.5}
                                placeholder="Describe cracks, leakage, broken components or supervisor tasks..."
                                value={newSrvDesc}
                                onChange={(e) => setNewSrvDesc(e.target.value)}
                                className="w-full bg-white border border-slate-250 p-2 rounded text-slate-800 outline-none focus:border-amber-500 placeholder-slate-400"
                              />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div>
                                <label className="block text-[10px] font-bold text-slate-450 uppercase mb-1">Supervising Officer</label>
                                <select
                                  value={newSrvTech}
                                  onChange={(e) => setNewSrvTech(e.target.value)}
                                  className="w-full bg-white border border-slate-250 p-2 rounded text-slate-800 outline-none focus:border-amber-500"
                                >
                                  {STAFF_MEMBERS.map(staff => (
                                    <option key={staff.id} value={staff.id}>{staff.name} ({staff.role.split(' ')[0]})</option>
                                  ))}
                                </select>
                              </div>

                              <div>
                                <label className="block text-[10px] font-bold text-slate-450 uppercase mb-1">Initial Status</label>
                                <select
                                  value={newSrvStatus}
                                  onChange={(e) => setNewSrvStatus(e.target.value as any)}
                                  className="w-full bg-white border border-slate-250 p-2 rounded text-slate-800 outline-none focus:border-amber-500"
                                >
                                  <option value="Pending">Pending</option>
                                  <option value="In Progress">In Progress</option>
                                  <option value="Completed">Completed</option>
                                </select>
                              </div>
                            </div>

                            <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                              <button
                                type="button"
                                onClick={() => setIsAddingService(false)}
                                className="px-3.5 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded uppercase tracking-wider text-[10px]"
                              >
                                Cancel
                              </button>
                              <button
                                type="submit"
                                className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded uppercase tracking-wider text-[10px]"
                              >
                                Save Job Ticket
                              </button>
                            </div>
                          </motion.form>
                        )}
                      </AnimatePresence>

                      {/* Display Client Repairs */}
                      <div className="space-y-4">
                        {(!viewingLead.serviceRecords || viewingLead.serviceRecords.length === 0) ? (
                          <div className="text-center py-8 bg-slate-50 border border-dashed border-slate-200 rounded-xl">
                            <Wrench className="w-8 h-8 text-slate-350 mx-auto mb-2" />
                            <p className="text-xs text-slate-500">No post-sale repair or service logged for this customer.</p>
                          </div>
                        ) : (
                          viewingLead.serviceRecords.map(rec => {
                            const tech = STAFF_MEMBERS.find(s => s.id === rec.technician);
                            
                            return (
                              <div key={rec.id} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3 relative text-xs">
                                <div className="flex justify-between items-start">
                                  <div>
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">{rec.date}</span>
                                    <h5 className="font-extrabold text-sm text-slate-850">{rec.type}</h5>
                                  </div>
                                  <div>
                                    {getServiceStatusBadge(rec.status)}
                                  </div>
                                </div>

                                <p className="text-slate-650 leading-relaxed font-light">{rec.description}</p>
                                
                                <div className="grid grid-cols-2 gap-2 pt-2.5 border-t border-slate-200 text-[11px] items-center">
                                  <div className="text-slate-600 font-semibold flex items-center gap-1">
                                    <IndianRupee className="w-3.5 h-3.5 text-slate-400" /> Cost: ₹{rec.cost.toLocaleString()}
                                  </div>
                                  <div className="text-slate-500 flex items-center gap-1.5 justify-end">
                                    <span className="text-[10px] uppercase font-bold text-slate-400">Supervisor:</span>
                                    {tech ? (
                                      <span className="font-semibold text-slate-700">{tech.name.split(' ')[0]}</span>
                                    ) : (
                                      <span className="italic">Unassigned</span>
                                    )}
                                  </div>
                                </div>

                                {/* Quick state toggler buttons for staff */}
                                <div className="flex justify-end gap-1.5 pt-2 border-t border-slate-200/60">
                                  <span className="text-[9px] uppercase font-bold text-slate-400 self-center mr-auto">Change status:</span>
                                  {rec.status !== 'Pending' && (
                                    <button
                                      onClick={() => handleUpdateServiceStatus(viewingLead.id, rec.id, 'Pending')}
                                      className="px-2 py-0.5 bg-white border border-slate-250 hover:bg-slate-50 rounded text-[9px] font-bold text-slate-600"
                                    >
                                      Pending
                                    </button>
                                  )}
                                  {rec.status !== 'In Progress' && (
                                    <button
                                      onClick={() => handleUpdateServiceStatus(viewingLead.id, rec.id, 'In Progress')}
                                      className="px-2 py-0.5 bg-white border border-slate-250 hover:bg-slate-55 rounded text-[9px] font-bold text-slate-600"
                                    >
                                      In Progress
                                    </button>
                                  )}
                                  {rec.status !== 'Completed' && (
                                    <button
                                      onClick={() => handleUpdateServiceStatus(viewingLead.id, rec.id, 'Completed')}
                                      className="px-2 py-0.5 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 rounded text-[9px] font-bold text-emerald-700"
                                    >
                                      Completed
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

                  {/* TAB 3: UPDATE & AUDIT HISTORY LOGS */}
                  {drawerTab === 'logs' && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                        <h4 className="font-bold text-sm text-slate-800 flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-slate-500" /> Lead Update & Audit Trail
                        </h4>
                      </div>
                      {viewingLead.history && viewingLead.history.length === 0 ? (
                        <p className="text-xs text-slate-400 italic">No activity logs recorded yet.</p>
                      ) : (
                        <div className="space-y-4 border-l border-slate-200 ml-2.5 pl-4 relative py-2">
                          {viewingLead.history.map(hist => (
                            <div key={hist.id} className="relative text-[11px] leading-relaxed">
                              <div className="absolute -left-[21.5px] top-1 w-2.5 h-2.5 bg-amber-500 rounded-full border border-white shadow-sm ring-2 ring-amber-50"></div>
                              <div className="text-slate-850 font-bold">{hist.action}</div>
                              <div className="text-[10px] text-slate-450 mt-0.5">By {hist.author} • {hist.date}</div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                </div>

              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* ========================================================================= */}
        {/* ADD MANUAL LEAD MODAL */}
        {/* ========================================================================= */}
        <AnimatePresence>
          {isAddModalOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsAddModalOpen(false)}
                className="fixed inset-0 bg-black z-40"
              />

              {/* Modal Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="fixed inset-0 m-auto max-w-md w-full h-fit bg-white border border-slate-200 z-50 rounded-xl shadow-2xl overflow-hidden"
              >
                <div className="p-6 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900">Create New Lead Entry</h3>
                  <button
                    onClick={() => setIsAddModalOpen(false)}
                    className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleAddLead} className="p-6 space-y-4 text-slate-800">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-550 mb-1">
                      Lead Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={newLeadName}
                      onChange={(e) => setNewLeadName(e.target.value)}
                      placeholder="e.g. Ramesh Patel"
                      className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 text-xs text-slate-800 outline-none focus:border-amber-500 focus:bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-550 mb-1">
                        Phone *
                      </label>
                      <input
                        type="text"
                        required
                        value={newLeadPhone}
                        onChange={(e) => setNewLeadPhone(e.target.value)}
                        placeholder="e.g. +91 98200 11223"
                        className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 text-xs text-slate-800 outline-none focus:border-amber-500 focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-550 mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        value={newLeadEmail}
                        onChange={(e) => setNewLeadEmail(e.target.value)}
                        placeholder="e.g. info@email.com"
                        className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 text-xs text-slate-800 outline-none focus:border-amber-500 focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-550 mb-1">
                      Select Source Ad Campaign Form
                    </label>
                    <select
                      value={newLeadCampaign}
                      onChange={(e) => setNewLeadCampaign(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 text-xs text-slate-800 outline-none focus:border-amber-500 focus:bg-white"
                    >
                      {campaigns.map(c => (
                        <option key={c.id} value={c.name}>{c.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-550 mb-1">
                      Estimated Budget
                    </label>
                    <input
                      type="text"
                      value={newLeadBudget}
                      onChange={(e) => setNewLeadBudget(e.target.value)}
                      placeholder="e.g. ₹80 Lakhs"
                      className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 text-xs text-slate-800 outline-none focus:border-amber-500 focus:bg-white"
                    />
                  </div>

                  <div className="flex gap-3 justify-end pt-4 border-t border-slate-200">
                    <button
                      type="button"
                      onClick={() => setIsAddModalOpen(false)}
                      className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold uppercase tracking-wider text-xs rounded transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold uppercase tracking-wider text-xs rounded transition-colors"
                    >
                      Create Entry
                    </button>
                  </div>
                </form>
              </motion.div>
            </>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
