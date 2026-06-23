import React, { useState, useEffect } from "react";
import { useCRM, Lead, HistoryItem } from "../context/CRMContext";
import { 
  CheckCircle2, Calendar, Sparkles, Clock, Phone, Mail, 
  ChevronRight, AlertCircle, X, ClipboardList, PenTool, 
  Trash2, User, PhoneCall, RefreshCw, BarChart3, Search, Filter
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Status Colors mapping for tags
const statusColors: { [key: string]: string } = {
  'New': 'bg-blue-50 text-blue-700 border border-blue-200',
  'New Lead': 'bg-blue-50 text-blue-700 border border-blue-200',
  'Contacted': 'bg-cyan-50 text-cyan-700 border border-cyan-200',
  'In Progress': 'bg-indigo-50 text-indigo-700 border border-indigo-200',
  'Attempted': 'bg-amber-50 text-amber-700 border border-amber-200',
  'Details Sent': 'bg-purple-50 text-purple-700 border border-purple-200',
  'Interested': 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  'Visit Scheduled': 'bg-rose-50 text-rose-700 border border-rose-200',
  'Post Visit': 'bg-pink-50 text-pink-700 border border-pink-200',
  'Negotiation': 'bg-orange-50 text-orange-700 border border-orange-200',
  'Documentation': 'bg-teal-50 text-teal-700 border border-teal-200',
  'Converted': 'bg-green-50 text-green-700 border border-green-200',
  'Lost': 'bg-red-50 text-red-700 border border-red-200',
  'Not Interested': 'bg-gray-150 text-gray-700 border border-gray-300',
  'Dead / No Response': 'bg-red-100 text-red-800 border border-red-300',
  'Re-Nurture': 'bg-violet-50 text-violet-700 border border-violet-200',
  'Duplicates': 'bg-slate-100 text-slate-700 border border-slate-300',
};

const subStatusColors: { [key: string]: string } = {
  'Busy/No Answer': 'bg-amber-55 text-amber-800 border border-amber-200',
  'Callback Later': 'bg-blue-55 text-blue-800 border border-blue-200',
  'Invalid Number': 'bg-red-55 text-red-800 border border-red-200',
  'WhatsApp Sent': 'bg-emerald-55 text-emerald-800 border border-emerald-250',
  'Email Sent': 'bg-sky-55 text-sky-800 border border-sky-200',
  'Budget Match': 'bg-green-55 text-green-800 border border-green-200',
  'Location Match': 'bg-purple-55 text-purple-800 border border-purple-200',
  'First Visit': 'bg-pink-55 text-pink-850 border border-pink-200',
  'Re-visit Scheduled': 'bg-rose-55 text-rose-850 border border-rose-200',
  'Positive Feedback': 'bg-emerald-55 text-emerald-800 border border-emerald-250',
  'Thinking': 'bg-slate-55 text-slate-800 border border-slate-200',
  'Comparing Project': 'bg-yellow-55 text-yellow-850 border border-yellow-200',
  'Price Negotiation': 'bg-orange-55 text-orange-850 border border-orange-200',
  'Loan Discussion': 'bg-sky-55 text-sky-850 border border-sky-200',
  'Token Pending': 'bg-yellow-55 text-yellow-850 border border-yellow-250',
  'Token Received': 'bg-emerald-55 text-emerald-850 border border-emerald-250',
};

const subStatuses: { [key: string]: string[] } = {
  'Attempted': ['Busy/No Answer', 'Callback Later', 'Invalid Number'],
  'Details Sent': ['WhatsApp Sent', 'Email Sent'],
  'Interested': ['Budget Match', 'Location Match'],
  'Visit Scheduled': ['First Visit', 'Re-visit Scheduled'],
  'Post Visit': ['Positive Feedback', 'Thinking', 'Comparing Project'],
  'Negotiation': ['Price Negotiation', 'Loan Discussion', 'Token Pending', 'Token Received'],
};

export function TodaysWork({ embedded = false, agentId = 'admin' }: { embedded?: boolean; agentId?: string }) {
  const {
    leads: allLeads,
    updateLeadStatus,
    updateLeadSubStatus,
    updateLeadNotes,
    updateLeadRating,
    updateLeadFollowUp,
    deleteLead
  } = useCRM();

  const leads = agentId === 'admin'
    ? allLeads
    : allLeads.filter((l) => l.assignedTo === agentId);

  const [activeTab, setActiveTab] = useState<'all' | 'new-leads' | 'follow-ups' | 're-nurture'>('all');
  const [selectedDate, setSelectedDate] = useState(() => {
    const d = new Date();
    return d.toISOString().split('T')[0];
  });

  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isEditingNotes, setIsEditingNotes] = useState(false);
  const [tempNotes, setTempNotes] = useState('');
  const [drawerTab, setDrawerTab] = useState<'profile' | 'logs'>('profile');

  // Track currently viewed lead from store directly so state stays reactive
  const currentSelectedLead = selectedLead ? leads.find((l) => l.id === selectedLead.id) || selectedLead : null;

  // Format header date
  const today = new Date();
  const fullFormattedDate = today.toLocaleDateString('en-US', { 
    weekday: 'long', 
    day: 'numeric', 
    month: 'long', 
    year: 'numeric' 
  });

  // Local date getters
  const getLocalDateString = (offset = 0) => {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    return d.toISOString().split('T')[0];
  };

  const todayStr = getLocalDateString(0);
  const tomorrowStr = getLocalDateString(1);

  // 1. Daily Activity Log calculations
  const getLocalDateFromISO = (isoStr: string) => {
    try {
      return isoStr.split(' ')[0] || isoStr.split('T')[0];
    } catch (e) {
      return isoStr;
    }
  };

  const allActivities: any[] = [];
  leads.forEach((l) => {
    if (l.history && Array.isArray(l.history)) {
      l.history.forEach((act) => {
        allActivities.push({
          id: act.id,
          title: act.action,
          description: `By: ${act.author}`,
          timestamp: act.date,
          by: act.author,
          leadName: l.name,
          leadId: l.id,
          lead: l,
          type: act.action.includes('Status') ? 'status_updated' :
                act.action.includes('notes') ? 'notes_updated' :
                act.action.includes('Follow-up') ? 'followup_scheduled' :
                act.action.includes('generated') || act.action.includes('added') ? 'created' : 'other'
        });
      });
    }
  });

  // Filter activities on selected date
  const filteredActivities = allActivities
    .filter((act) => getLocalDateFromISO(act.timestamp) === selectedDate)
    .sort((a, b) => new Date(b.timestamp.replace(' ', 'T')).getTime() - new Date(a.timestamp.replace(' ', 'T')).getTime());

  // Helper to extract location from campaign names
  const getLeadLocation = (lead: Lead) => {
    if (lead.campaign.includes('Palghar')) return 'Palghar';
    if (lead.campaign.includes('Andheri')) return 'Andheri';
    return 'Mumbai';
  };

  // 2. Untouched New Leads Pool
  // Status is 'New' or 'New Lead', notes are untouched (no notes, or notes array empty)
  const untouchedNewLeads = leads
    .filter((l) => {
      const isNew = l.status === 'New' || l.status === 'New Lead';
      const isUntouched = (!l.notes || l.notes.length === 0) && (!l.notesText || l.notesText.trim() === '');
      return isNew && isUntouched;
    })
    .sort((a, b) => new Date(a.date.replace(' ', 'T')).getTime() - new Date(b.date.replace(' ', 'T')).getTime());

  // Quota allocations
  const todayQueue = untouchedNewLeads.slice(0, 10);
  const tomorrowQueue = untouchedNewLeads.slice(10, 20);
  const day3Queue = untouchedNewLeads.slice(20, 30);
  const futureQueue = untouchedNewLeads.slice(30);

  // 3. Active Follow-ups Only (Today/Tomorrow)
  const activeFollowups = leads.filter((l) => l.followUpDate === todayStr || l.followUpDate === tomorrowStr);
  const todayFollowups = activeFollowups.filter((l) => l.followUpDate === todayStr);
  const tomorrowFollowups = activeFollowups.filter((l) => l.followUpDate === tomorrowStr);

  // 4. Re-nurture Warm Leads
  // Filter leads with rating 'Hot' or 'Warm' that have been inactive for exactly 5 days (due today) or 4 days (due tomorrow)
  const getLastActivityDate = (lead: Lead) => {
    if (lead.history && lead.history.length > 0) {
      const timestamps = lead.history.map((h) => new Date(h.date.replace(' ', 'T')).getTime());
      return new Date(Math.max(...timestamps));
    }
    return new Date(lead.date.replace(' ', 'T'));
  };

  const getDaysOfInactivity = (lead: Lead) => {
    const lastAct = getLastActivityDate(lead);
    const d1 = new Date(lastAct.getFullYear(), lastAct.getMonth(), lastAct.getDate());
    const d2 = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const diff = d2.getTime() - d1.getTime();
    return Math.floor(diff / (1000 * 60 * 60 * 24));
  };

  const reNurtureLeads = leads.filter((l) => {
    const isHotOrWarm = l.rating === 'Hot' || l.rating === 'Warm';
    if (!isHotOrWarm) return false;
    const days = getDaysOfInactivity(l);
    return days === 4 || days === 5;
  });

  const todayReNurture = reNurtureLeads.filter((l) => getDaysOfInactivity(l) === 5);
  const tomorrowReNurture = reNurtureLeads.filter((l) => getDaysOfInactivity(l) === 4);

  const handleOpenLead = (lead: Lead) => {
    setSelectedLead(lead);
    setDrawerTab('profile');
    setIsEditingNotes(false);
  };

  return (
    <div className={embedded ? "text-slate-800 font-sans space-y-6" : "bg-[#F5F7FA] min-h-screen text-slate-800 font-sans pt-28 pb-16"}>
      <div className={embedded ? "space-y-6 animate-in fade-in duration-500" : "container mx-auto px-4 max-w-7xl space-y-8 animate-in fade-in duration-500"}>
        
        {/* Header */}
        {!embedded && (
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border-b border-slate-200 pb-6">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <span className="bg-[#D4A017] text-slate-950 px-2 py-0.5 rounded text-[10px] font-bold tracking-widest uppercase">
                  Suggestions Engine
                </span>
                <span className="text-slate-500 text-xs font-semibold">
                  Daily Focus Suggestions
                </span>
              </div>
              <h1 className="text-3xl font-display font-extrabold tracking-tight text-slate-900">
                Today's Work sugerencias & Activities
              </h1>
              <p className="text-sm text-slate-550 mt-1">
                {fullFormattedDate} — Focused calling queues, follow-up alerts, and chronological lead updates.
              </p>
            </div>
          </div>
        )}

        {/* Tabbed Filter Panel */}
        <div className="bg-white p-2 rounded-xl border border-slate-200 shadow-xs flex flex-wrap gap-2">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
              activeTab === 'all'
                ? 'bg-[#0A2342] text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            All Suggestions
            <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${activeTab === 'all' ? 'bg-[#D4A017] text-slate-950' : 'bg-slate-100 text-slate-600'}`}>
              {untouchedNewLeads.length + activeFollowups.length + reNurtureLeads.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('new-leads')}
            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
              activeTab === 'new-leads'
                ? 'bg-[#0A2342] text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            New Leads to Call
            {untouchedNewLeads.length > 0 && (
              <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-blue-100 text-blue-700 font-bold">
                {untouchedNewLeads.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('follow-ups')}
            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
              activeTab === 'follow-ups'
                ? 'bg-[#0A2342] text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            Follow-ups Due
            {activeFollowups.length > 0 && (
              <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-emerald-100 text-emerald-700 font-bold">
                {activeFollowups.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('re-nurture')}
            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
              activeTab === 're-nurture'
                ? 'bg-[#0A2342] text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            Re-nurture Warm
            {reNurtureLeads.length > 0 && (
              <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-amber-100 text-amber-800 font-bold">
                {reNurtureLeads.length}
              </span>
            )}
          </button>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Focused calling lists (8 Columns) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* 1. NEW LEADS CALLING QUEUE */}
            {(activeTab === 'all' || activeTab === 'new-leads') && (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <h2 className="text-xl font-display font-bold text-[#0A2342] flex items-center gap-2">
                    <PhoneCall className="h-5 w-5 text-[#D4A017]" />
                    Untouched New Leads Calling Queue
                  </h2>
                  <span className="bg-slate-200 text-slate-700 text-xs px-2.5 py-1 rounded-full font-bold">
                    {untouchedNewLeads.length} leads total
                  </span>
                </div>

                {untouchedNewLeads.length === 0 ? (
                  <div className="bg-white border border-dashed border-slate-300 p-8 rounded-xl text-center text-slate-400">
                    <Sparkles className="h-10 w-10 mx-auto mb-2 text-[#D4A017] opacity-60 animate-pulse" />
                    <p className="font-semibold text-slate-700">All new leads have been contacted!</p>
                    <p className="text-xs text-slate-500 mt-1">Excellent job! The calling queue is completely empty.</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    
                    {/* Today's Queue Card (1-10) */}
                    {todayQueue.length > 0 && (
                      <div className="bg-white rounded-2xl border border-emerald-250/60 overflow-hidden shadow-xs">
                        <div className="bg-emerald-50/65 py-3 px-5 border-b border-emerald-100 flex justify-between items-center">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                            Today's calling queue (Quota: 10 leads)
                          </h3>
                          <span className="bg-emerald-600 text-white font-bold text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider">
                            Priority quota
                          </span>
                        </div>
                        <div className="p-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {todayQueue.map((lead, idx) => (
                              <div
                                key={lead.id}
                                onClick={() => handleOpenLead(lead)}
                                className="bg-slate-50 hover:bg-white border border-slate-200 hover:border-emerald-400 p-4 rounded-xl shadow-2xs hover:shadow-md cursor-pointer transition-all flex flex-col justify-between"
                              >
                                <div className="flex justify-between items-start">
                                  <div>
                                    <div className="text-slate-405 text-[10px] font-bold uppercase tracking-wider">#{idx + 1} New Lead</div>
                                    <h4 className="font-bold text-slate-900 mt-0.5">{lead.name}</h4>
                                    <p className="text-slate-500 text-xs mt-1 truncate max-w-[170px]">{lead.email}</p>
                                  </div>
                                  <span className="bg-slate-200 text-slate-700 text-[10px] px-2 py-0.5 rounded-md font-bold uppercase">
                                    {getLeadLocation(lead)}
                                  </span>
                                </div>
                                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                                  <span className="font-semibold">{lead.budget || 'No budget'}</span>
                                  <span className="text-blue-600 font-bold flex items-center gap-0.5">
                                    Action <ChevronRight className="h-3 w-3" />
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Tomorrow's Queue (11-20) */}
                    {tomorrowQueue.length > 0 && (
                      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
                        <div className="bg-slate-50 py-3 px-5 border-b border-slate-200">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                            Tomorrow's calling queue (Leads 11-20)
                          </h3>
                        </div>
                        <div className="p-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {tomorrowQueue.map((lead, idx) => (
                              <div
                                key={lead.id}
                                onClick={() => handleOpenLead(lead)}
                                className="bg-white hover:bg-slate-50 border border-slate-150 hover:border-slate-350 p-4 rounded-xl cursor-pointer transition-all flex flex-col justify-between"
                              >
                                <div className="flex justify-between items-start">
                                  <div>
                                    <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">#{idx + 11} Queue</div>
                                    <h4 className="font-bold text-slate-900 mt-0.5">{lead.name}</h4>
                                  </div>
                                  <span className="bg-slate-105 text-slate-600 text-[10px] px-1.5 py-0.5 rounded font-semibold">
                                    {getLeadLocation(lead)}
                                  </span>
                                </div>
                                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                                  <span>{lead.budget || 'No budget'}</span>
                                  <span className="text-slate-400 font-bold">Scheduled</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Day 3 Queue (21-30) */}
                    {day3Queue.length > 0 && (
                      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
                        <div className="bg-slate-50 py-3 px-5 border-b border-slate-200">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                            Day 3 calling queue (Leads 21-30)
                          </h3>
                        </div>
                        <div className="p-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {day3Queue.map((lead, idx) => (
                              <div
                                key={lead.id}
                                onClick={() => handleOpenLead(lead)}
                                className="bg-white hover:bg-slate-50 border border-slate-150 hover:border-slate-350 p-4 rounded-xl cursor-pointer transition-all flex flex-col justify-between opacity-80"
                              >
                                <div className="flex justify-between items-start">
                                  <div>
                                    <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">#{idx + 21} Queue</div>
                                    <h4 className="font-semibold text-slate-800 mt-0.5">{lead.name}</h4>
                                  </div>
                                </div>
                                <div className="mt-3 pt-2 border-t border-slate-100 flex justify-between text-[11px] text-slate-500">
                                  <span>{getLeadLocation(lead)} • {lead.budget || 'N/A'}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Future Queue */}
                    {futureQueue.length > 0 && (
                      <div className="text-xs text-slate-500 pl-2">
                        And {futureQueue.length} more new leads scheduled in future pools...
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* 2. ACTIVE FOLLOW-UPS */}
            {(activeTab === 'all' || activeTab === 'follow-ups') && (
              <div className="space-y-4 pt-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <h2 className="text-xl font-display font-bold text-[#0A2342] flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-[#D4A017]" />
                    Active Follow-ups Due
                  </h2>
                  <span className="bg-slate-200 text-slate-700 text-xs px-2.5 py-1 rounded-full font-bold">
                    {activeFollowups.length} follow-ups scheduled
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Today's Follow-ups */}
                  <div className="bg-white rounded-2xl border border-blue-200 shadow-xs overflow-hidden">
                    <div className="bg-blue-50/50 py-3 px-5 border-b border-blue-105 flex justify-between items-center">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-blue-900 flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-blue-500 animate-pulse" />
                        Today's follow-ups
                      </h3>
                      <span className="bg-blue-600 text-white font-bold text-[10px] px-2 py-0.5 rounded">
                        {todayFollowups.length}
                      </span>
                    </div>
                    <div className="p-4 space-y-4">
                      {todayFollowups.length === 0 ? (
                        <div className="text-center py-8 text-slate-400 text-xs">
                          No follow-ups due today.
                        </div>
                      ) : (
                        todayFollowups.map((lead) => (
                          <div
                            key={lead.id}
                            onClick={() => handleOpenLead(lead)}
                            className="bg-slate-50 hover:bg-white border border-slate-200 hover:border-blue-300 p-4 rounded-xl cursor-pointer transition-all"
                          >
                            <div className="flex justify-between items-center">
                              <h4 className="font-bold text-slate-900">{lead.name}</h4>
                              <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full ${
                                lead.rating === 'Hot' ? 'bg-rose-50 text-rose-700 border border-rose-200' :
                                lead.rating === 'Warm' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                                'bg-blue-50 text-blue-700 border border-blue-200'
                              }`}>
                                {lead.rating || 'No Rating'}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 mt-1">Phone: {lead.phone} • Status: {lead.status}</p>
                            {lead.notesText && (
                              <p className="text-xs text-slate-600 italic border-l-2 border-slate-300 pl-2 mt-3 line-clamp-2 bg-slate-100/40 p-1.5 rounded">
                                "{lead.notesText}"
                              </p>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  {/* Tomorrow's Follow-ups */}
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                    <div className="bg-slate-50 py-3 px-5 border-b border-slate-200 flex justify-between items-center">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-650">
                        Tomorrow's follow-ups
                      </h3>
                      <span className="bg-slate-200 text-slate-700 font-bold text-[10px] px-2 py-0.5 rounded">
                        {tomorrowFollowups.length}
                      </span>
                    </div>
                    <div className="p-4 space-y-4">
                      {tomorrowFollowups.length === 0 ? (
                        <div className="text-center py-8 text-slate-400 text-xs">
                          No follow-ups scheduled for tomorrow.
                        </div>
                      ) : (
                        tomorrowFollowups.map((lead) => (
                          <div
                            key={lead.id}
                            onClick={() => handleOpenLead(lead)}
                            className="bg-slate-50/60 hover:bg-slate-50 border border-slate-150 hover:border-slate-350 p-4 rounded-xl cursor-pointer transition-all"
                          >
                            <div className="flex justify-between items-center">
                              <h4 className="font-bold text-slate-900">{lead.name}</h4>
                              <span className="text-[9px] font-semibold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                                {lead.rating || 'No Rating'}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 mt-1">Phone: {lead.phone} • Status: {lead.status}</p>
                            {lead.notesText && (
                              <p className="text-xs text-slate-600 italic border-l-2 border-slate-300 pl-2 mt-3 line-clamp-2 bg-slate-100/40 p-1.5 rounded">
                                "{lead.notesText}"
                              </p>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* 3. RE-NURTURE WARM LEADS */}
            {(activeTab === 'all' || activeTab === 're-nurture') && (
              <div className="space-y-4 pt-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <h2 className="text-xl font-display font-bold text-[#0A2342] flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-[#D4A017]" />
                    Inactivity Alerts (Re-nurture Warm Leads)
                  </h2>
                  <span className="bg-slate-200 text-slate-700 text-xs px-2.5 py-1 rounded-full font-bold">
                    {reNurtureLeads.length} leads idle
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Idle 5 Days (Due Today) */}
                  <div className="bg-white rounded-2xl border border-amber-250 shadow-xs overflow-hidden">
                    <div className="bg-amber-50/50 py-3 px-5 border-b border-amber-100 flex justify-between items-center">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
                        <AlertCircle className="h-4 w-4 text-[#D4A017] animate-bounce" />
                        Due today (5 Days Idle)
                      </h3>
                      <span className="bg-amber-600 text-white font-bold text-[10px] px-2 py-0.5 rounded">
                        {todayReNurture.length}
                      </span>
                    </div>
                    <div className="p-4 space-y-4">
                      {todayReNurture.length === 0 ? (
                        <div className="text-center py-8 text-slate-400 text-xs">
                          No rated leads inactive for exactly 5 days today.
                        </div>
                      ) : (
                        todayReNurture.map((lead) => {
                          const lastAct = getLastActivityDate(lead);
                          return (
                            <div
                              key={lead.id}
                              onClick={() => handleOpenLead(lead)}
                              className="bg-slate-50 hover:bg-white border border-slate-205 hover:border-amber-400 p-4 rounded-xl cursor-pointer transition-all"
                            >
                              <div className="flex justify-between items-start">
                                <div>
                                  <h4 className="font-bold text-slate-900">{lead.name}</h4>
                                  <p className="text-[10px] text-red-500 font-bold uppercase tracking-wider mt-0.5 flex items-center gap-1">
                                    <AlertCircle className="h-3 w-3" /> Nurturing callback due!
                                  </p>
                                </div>
                                <span className="text-[9px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded">
                                  {lead.rating}
                                </span>
                              </div>
                              <div className="mt-3 pt-2 border-t border-slate-100 text-[10px] text-slate-500 flex justify-between">
                                <span>Status: {lead.status}</span>
                                <span>Last action: {lastAct.toLocaleDateString()}</span>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>

                  {/* Idle 4 Days (Due Tomorrow) */}
                  <div className="bg-white rounded-2xl border border-slate-205 shadow-xs overflow-hidden">
                    <div className="bg-slate-50 py-3 px-5 border-b border-slate-200 flex justify-between items-center">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                        Due tomorrow (4 Days Idle)
                      </h3>
                      <span className="bg-slate-200 text-slate-700 font-bold text-[10px] px-2 py-0.5 rounded">
                        {tomorrowReNurture.length}
                      </span>
                    </div>
                    <div className="p-4 space-y-4">
                      {tomorrowReNurture.length === 0 ? (
                        <div className="text-center py-8 text-slate-400 text-xs">
                          No rated leads inactive for exactly 4 days tomorrow.
                        </div>
                      ) : (
                        tomorrowReNurture.map((lead) => {
                          const lastAct = getLastActivityDate(lead);
                          return (
                            <div
                              key={lead.id}
                              onClick={() => handleOpenLead(lead)}
                              className="bg-slate-50/60 hover:bg-slate-50 border border-slate-150 hover:border-slate-350 p-4 rounded-xl cursor-pointer transition-all"
                            >
                              <div className="flex justify-between items-start">
                                <div>
                                  <h4 className="font-bold text-slate-900">{lead.name}</h4>
                                  <p className="text-[10px] text-amber-600 font-semibold mt-0.5">Contact due tomorrow</p>
                                </div>
                                <span className="text-[9px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                                  {lead.rating}
                                </span>
                              </div>
                              <div className="mt-3 pt-2 border-t border-slate-100 text-[10px] text-slate-500 flex justify-between">
                                <span>Status: {lead.status}</span>
                                <span>Last action: {lastAct.toLocaleDateString()}</span>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>

                </div>
              </div>
            )}

          </div>

          {/* Right Column: Daily Modification Feed & Calendar (4 Columns) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-6 sticky top-28">
              <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                <h3 className="font-display font-bold text-sm text-[#0A2342] uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="h-4.5 w-4.5 text-[#D4A017]" />
                  Modification Feed
                </h3>
                <span className="bg-slate-100 text-slate-600 text-[10px] px-2 py-0.5 rounded-full border border-slate-200 font-bold">
                  {filteredActivities.length} updates
                </span>
              </div>

              {/* Date Picker Input */}
              <div className="space-y-1">
                <label htmlFor="suggest-date-picker" className="text-xs text-slate-500 font-medium">Select dynamic log date:</label>
                <input
                  type="date"
                  id="suggest-date-picker"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full h-10 rounded-lg border border-slate-250 bg-slate-50 px-3 py-1.5 text-xs text-slate-800 focus:bg-white focus:outline-none focus:border-[#0A2342] focus:ring-1 focus:ring-[#0A2342] transition-colors"
                />
              </div>

              {/* Activity Feed */}
              <div className="max-h-[420px] overflow-y-auto pr-1 space-y-4 scrollbar-thin scrollbar-thumb-slate-200">
                {filteredActivities.length === 0 ? (
                  <div className="text-center py-10 border border-dashed border-slate-200 rounded-xl bg-slate-50/50 space-y-2">
                    <Calendar className="h-8 w-8 mx-auto text-slate-350 opacity-50" />
                    <p className="text-xs text-slate-500">No client modifications tracked on this date.</p>
                  </div>
                ) : (
                  <div className="relative border-l-2 border-slate-100 ml-2 pl-4 space-y-6 pt-2">
                    {filteredActivities.map((act, idx) => {
                      // Format time string
                      const timeStr = act.timestamp.includes(' ') ? act.timestamp.split(' ')[1] : '09:00';
                      
                      return (
                        <div key={idx} className="relative group text-xs">
                          {/* Circle Dot Marker */}
                          <span className={`absolute left-[-21.5px] top-1.5 h-3 w-3 rounded-full ring-4 ring-white shadow-xs group-hover:scale-110 transition-transform ${
                            act.type === 'created' ? 'bg-green-500' :
                            act.type === 'notes_updated' ? 'bg-amber-500' :
                            act.type === 'status_updated' ? 'bg-indigo-500' :
                            act.type === 'followup_scheduled' ? 'bg-blue-500' :
                            'bg-slate-400'
                          }`} />
                          
                          {/* Time */}
                          <span className="text-[10px] font-bold text-slate-400">{timeStr}</span>
                          
                          {/* Title & Description */}
                          <p className="font-bold text-slate-900 mt-0.5">{act.title}</p>
                          <p className="text-slate-500 text-[11px] mt-0.5">{act.description}</p>
                          
                          {/* Lead Reference & Quick Navigation */}
                          <div className="mt-2 pt-1 border-t border-slate-100 flex items-center justify-between">
                            <button
                              onClick={() => handleOpenLead(act.lead)}
                              className="text-[10px] text-blue-600 hover:underline font-bold truncate max-w-[150px] text-left"
                            >
                              Client: {act.leadName}
                            </button>
                            <span className="text-[9px] text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
                              ID: #{act.leadId.substring(0, 8)}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* LEAD DETAIL SHEET DRAWER */}
      <AnimatePresence>
        {currentSelectedLead && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => { setSelectedLead(null); setIsEditingNotes(false); }}
              className="fixed inset-0 bg-black z-45"
            />

            {/* Slide-over Drawer Container */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 max-w-xl w-full bg-white border-l border-slate-200 z-50 shadow-2xl flex flex-col text-slate-800"
            >
              {/* Header */}
              <div className="p-6 border-b border-slate-200 bg-slate-50 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-[#0A2342] text-white flex items-center justify-center font-bold font-display shadow-inner">
                    {currentSelectedLead.name.split(' ').map((n) => n[0]).join('').substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-bold tracking-widest text-[#D4A017] mb-0.5 block">
                      Lead ID: {currentSelectedLead.id}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">{currentSelectedLead.name}</h3>
                  </div>
                </div>
                <button
                  onClick={() => { setSelectedLead(null); setIsEditingNotes(false); }}
                  className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-200 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Tabs */}
              <div className="flex border-b border-slate-250 bg-slate-50 px-6 shrink-0">
                <button
                  onClick={() => setDrawerTab('profile')}
                  className={`py-3 px-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all ${
                    drawerTab === 'profile' ? 'border-[#D4A017] text-slate-900' : 'border-transparent text-slate-400 hover:text-slate-700'
                  }`}
                >
                  Lead Profile & Notes
                </button>
                <button
                  onClick={() => setDrawerTab('logs')}
                  className={`py-3 px-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all ${
                    drawerTab === 'logs' ? 'border-[#D4A017] text-slate-900' : 'border-transparent text-slate-400 hover:text-slate-700'
                  }`}
                >
                  History Trail ({(currentSelectedLead.history || []).length})
                </button>
              </div>

              {/* Scrollable Content Container */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {drawerTab === 'profile' && (
                  <>
                    
                    {/* Status, Sub-status and Rating fields */}
                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
                      <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider">Classification & Status</h4>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {/* Main Status */}
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 uppercase">Main Status</label>
                          <select
                            value={currentSelectedLead.status}
                            onChange={(e) => updateLeadStatus(currentSelectedLead.id, e.target.value as Lead['status'], 'Focus sugerencia')}
                            className="w-full text-xs bg-white border border-slate-250 rounded-lg p-2 text-slate-800 outline-none focus:border-[#D4A017] transition-all"
                          >
                            <option value="New">New</option>
                            <option value="Contacted">Contacted</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Attempted">Attempted</option>
                            <option value="Details Sent">Details Sent</option>
                            <option value="Interested">Interested</option>
                            <option value="Visit Scheduled">Visit Scheduled</option>
                            <option value="Post Visit">Post Visit</option>
                            <option value="Negotiation">Negotiation</option>
                            <option value="Documentation">Documentation</option>
                            <option value="Converted">Converted</option>
                            <option value="Lost">Lost</option>
                            <option value="Not Interested">Not Interested</option>
                            <option value="Dead / No Response">Dead / No Response</option>
                            <option value="Re-Nurture">Re-Nurture</option>
                            <option value="Duplicates">Duplicates</option>
                          </select>
                        </div>

                        {/* Sub-status (Conditional) */}
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 uppercase">Sub-status</label>
                          {subStatuses[currentSelectedLead.status] ? (
                            <select
                              value={currentSelectedLead.subStatus || ''}
                              onChange={(e) => updateLeadSubStatus(currentSelectedLead.id, e.target.value, 'Focus sugerencia')}
                              className="w-full text-xs bg-white border border-slate-250 rounded-lg p-2 text-slate-800 outline-none focus:border-[#D4A017] transition-all"
                            >
                              <option value="">Select sub-status...</option>
                              {subStatuses[currentSelectedLead.status].map((sub) => (
                                <option key={sub} value={sub}>{sub}</option>
                              ))}
                            </select>
                          ) : (
                            <div className="text-xs text-slate-400 bg-slate-100 border border-slate-200 rounded-lg p-2 italic">
                              No sub-status
                            </div>
                          )}
                        </div>

                        {/* Rating */}
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 uppercase">Rating</label>
                          <select
                            value={currentSelectedLead.rating || ''}
                            onChange={(e) => updateLeadRating(currentSelectedLead.id, e.target.value as Lead['rating'], 'Focus sugerencia')}
                            className="w-full text-xs bg-white border border-slate-250 rounded-lg p-2 text-slate-800 outline-none focus:border-[#D4A017] transition-all"
                          >
                            <option value="">No Rating</option>
                            <option value="Hot">🔥 Hot</option>
                            <option value="Warm">☀️ Warm</option>
                            <option value="Cold">❄️ Cold</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Follow-up Date Planner */}
                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                      <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider">Follow-up Calendar</h4>
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="space-y-0.5">
                          <p className="text-xs text-slate-500">Plan next callback date for follow-up reminders:</p>
                          {currentSelectedLead.followUpDate ? (
                            <p className="text-xs font-bold text-[#0A2342]">
                              Next callback date: {new Date(currentSelectedLead.followUpDate).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                            </p>
                          ) : (
                            <p className="text-xs text-red-500 font-semibold italic">No follow-up scheduled.</p>
                          )}
                        </div>
                        <div className="flex items-center gap-2 w-full sm:w-auto">
                          <input
                            type="date"
                            value={currentSelectedLead.followUpDate || ''}
                            onChange={(e) => updateLeadFollowUp(currentSelectedLead.id, e.target.value, 'Focus sugerencia')}
                            className="h-9 rounded-lg border border-slate-250 bg-white px-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-[#D4A017] transition-colors"
                          />
                          {currentSelectedLead.followUpDate && (
                            <button
                              onClick={() => updateLeadFollowUp(currentSelectedLead.id, '', 'Focus sugerencia')}
                              className="text-xs px-2.5 py-1.5 text-red-655 hover:bg-red-50 hover:text-red-700 font-bold rounded"
                            >
                              Clear
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Numbered Meeting Notes with auto-increment */}
                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                      <div className="flex justify-between items-center">
                        <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider">Numbered Meeting Notes</h4>
                        {!isEditingNotes ? (
                          <button
                            onClick={() => { setTempNotes(currentSelectedLead.notesText || '1. '); setIsEditingNotes(true); }}
                            className="text-xs text-blue-600 hover:text-blue-500 font-bold flex items-center gap-1"
                          >
                            Edit Notes
                          </button>
                        ) : (
                          <div className="flex gap-2">
                            <button
                              onClick={() => setIsEditingNotes(false)}
                              className="text-xs text-slate-500 hover:text-slate-700 font-bold"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={() => { updateLeadNotes(currentSelectedLead.id, tempNotes, 'Focus sugerencia'); setIsEditingNotes(false); }}
                              className="text-xs bg-[#0A2342] text-white hover:bg-slate-800 px-2.5 py-1 rounded-md font-bold"
                            >
                              Save Notes
                            </button>
                          </div>
                        )}
                      </div>

                      {isEditingNotes ? (
                        <textarea
                          id="suggest-notes-textarea"
                          value={tempNotes}
                          onChange={(e) => setTempNotes(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              const cursor = e.currentTarget.selectionStart;
                              const textBefore = tempNotes.substring(0, cursor);
                              const textAfter = tempNotes.substring(cursor);
                              const lines = textBefore.split('\n');
                              const lastLine = lines[lines.length - 1];

                              let nextStr = '\n';
                              const match = lastLine.match(/^(\d+)\.\s/);
                              if (match) {
                                const nextNum = parseInt(match[1], 10) + 1;
                                nextStr = `\n${nextNum}. `;
                              } else {
                                nextStr = `\n1. `;
                              }

                              setTempNotes(textBefore + nextStr + textAfter);
                              setTimeout(() => {
                                const textarea = document.getElementById('suggest-notes-textarea') as HTMLTextAreaElement;
                                if (textarea) {
                                  textarea.selectionStart = cursor + nextStr.length;
                                  textarea.selectionEnd = cursor + nextStr.length;
                                }
                              }, 0);
                            }
                          }}
                          placeholder="Add numbered meeting notes...&#10;1. Client is visiting Palghar site on Sunday.&#10;2. Prefers a high floor unit."
                          className="w-full min-h-[120px] text-xs bg-white border border-slate-250 p-3 rounded-lg outline-none focus:border-[#D4A017] resize-none leading-relaxed text-slate-800"
                        />
                      ) : (
                        <div className="bg-yellow-50/50 border border-yellow-200 p-4 rounded-xl text-yellow-950 text-xs whitespace-pre-wrap leading-relaxed min-h-[90px] font-medium">
                          {currentSelectedLead.notesText || 'No custom meeting notes recorded yet.\n\nClick Edit Notes to log items (e.g. 1. Prefers 2BHK, 2. SBI Loan)...'}
                        </div>
                      )}
                    </div>

                    {/* Client Core Information */}
                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                      <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider">Client Contacts</h4>
                      <div className="space-y-3 text-xs">
                        <div className="flex justify-between items-center border-b border-slate-200/50 pb-2">
                          <span className="text-slate-500">Phone Number</span>
                          <a href={`tel:${currentSelectedLead.phone}`} className="font-bold text-slate-900 hover:text-blue-600 flex items-center gap-1">
                            <Phone className="h-3 w-3 text-slate-400" /> {currentSelectedLead.phone}
                          </a>
                        </div>
                        <div className="flex justify-between items-center border-b border-slate-200/50 pb-2">
                          <span className="text-slate-500">Email Address</span>
                          <a href={`mailto:${currentSelectedLead.email}`} className="font-bold text-slate-900 hover:text-blue-600 flex items-center gap-1">
                            <Mail className="h-3 w-3 text-slate-400" /> {currentSelectedLead.email}
                          </a>
                        </div>
                        <div className="flex justify-between items-center border-b border-slate-200/50 pb-2">
                          <span className="text-slate-500">Source Campaign</span>
                          <span className="font-semibold text-slate-800">{currentSelectedLead.campaign}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-500">Client Budget</span>
                          <span className="font-bold text-slate-900">{currentSelectedLead.budget || 'Not specified'}</span>
                        </div>
                      </div>
                    </div>

                    {/* Delete action */}
                    <div className="pt-2 flex justify-end">
                      <button
                        onClick={() => {
                          if (window.confirm(`Are you sure you want to permanently delete lead ${currentSelectedLead.name}?`)) {
                            deleteLead(currentSelectedLead.id);
                            setSelectedLead(null);
                          }
                        }}
                        className="px-4 py-2 border border-rose-200 text-rose-700 hover:bg-rose-50 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Delete Lead Entry
                      </button>
                    </div>

                  </>
                )}

                {drawerTab === 'logs' && (
                  <div className="space-y-6">
                    <div className="border-b border-slate-200 pb-2">
                      <h4 className="font-bold text-xs uppercase text-slate-450 tracking-wider">Chronological Change Logs</h4>
                    </div>

                    {(!currentSelectedLead.history || currentSelectedLead.history.length === 0) ? (
                      <p className="text-xs text-slate-400 italic">No activity logs recorded yet.</p>
                    ) : (
                      <div className="relative border-l-2 border-slate-100 ml-2 pl-4 space-y-5 py-2">
                        {currentSelectedLead.history.map((hist, index) => (
                          <div key={hist.id || index} className="relative text-xs">
                            <span className="absolute left-[-21.5px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#D4A017] ring-4 ring-white shadow-2xs" />
                            <p className="font-bold text-slate-900">{hist.action}</p>
                            <p className="text-[10px] text-slate-450 mt-0.5">By {hist.author} • {hist.date}</p>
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

    </div>
  );
}
