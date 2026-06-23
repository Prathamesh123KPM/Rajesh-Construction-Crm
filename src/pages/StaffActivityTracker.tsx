import React, { useState } from "react";
import { useCRM, Lead } from "../context/CRMContext";
import { 
  Clock, Calendar, User, Search, Filter, RefreshCw, MessageSquare, 
  Sparkles, UserCheck, CalendarCheck, ShieldCheck, ChevronRight,
  TrendingUp, CheckCircle2, AlertCircle, BarChart3, Users, Mail, Phone,
  FileSpreadsheet, ArrowRight
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const STAFF_MEMBERS = [
  { id: 'staff_1', name: 'Vishal Shah', role: 'Sales Head', avatar: 'VS', color: 'bg-emerald-500 text-white', textColors: 'text-emerald-700 bg-emerald-50 border-emerald-250', email: 'vishal.s@rajeshgroup.com' },
  { id: 'staff_2', name: 'Priya Sharma', role: 'Sales Executive', avatar: 'VS', color: 'bg-blue-500 text-white', textColors: 'text-blue-700 bg-blue-50 border-blue-200', email: 'priya.s@rajeshgroup.com' },
  { id: 'staff_3', name: 'Vikram Malhotra', role: 'Property Agent', avatar: 'VM', color: 'bg-indigo-500 text-white', textColors: 'text-indigo-700 bg-indigo-50 border-indigo-200', email: 'vikram.m@rajeshgroup.com' },
  { id: 'staff_4', name: 'Sneha Patil', role: 'Client Coordinator', avatar: 'SP', color: 'bg-purple-500 text-white', textColors: 'text-purple-700 bg-purple-50 border-purple-200', email: 'sneha.p@rajeshgroup.com' },
];

interface StaffActivityTrackerProps {
  onViewLead: (lead: Lead) => void;
  onSetDrawerTab: (tab: 'profile' | 'services' | 'logs') => void;
}

export function StaffActivityTracker({ onViewLead, onSetDrawerTab }: StaffActivityTrackerProps) {
  const { leads } = useCRM();
  
  const [selectedDate, setSelectedDate] = useState(() => {
    return new Date().toISOString().split('T')[0];
  });
  const [selectedStaffName, setSelectedStaffName] = useState<string | 'all'>('all');
  const [selectedType, setSelectedType] = useState<string | 'all'>('all');

  const getLocalDateFromISO = (isoStr: string) => {
    try {
      return isoStr.split(' ')[0] || isoStr.split('T')[0];
    } catch (e) {
      return isoStr;
    }
  };

  // Compile all activities
  const allActivities: any[] = [];
  leads.forEach((l) => {
    if (l.history && Array.isArray(l.history)) {
      l.history.forEach((act) => {
        let type = 'other';
        const actionText = act.action.toLowerCase();
        if (actionText.includes('status') || actionText.includes('stage')) {
          type = 'status_change';
        } else if (actionText.includes('note') || actionText.includes('meeting') || actionText.includes('interaction')) {
          type = 'note';
        } else if (actionText.includes('follow-up') || actionText.includes('scheduled')) {
          type = 'followup';
        } else if (actionText.includes('assigned')) {
          type = 'assignment';
        } else if (actionText.includes('generated') || actionText.includes('created')) {
          type = 'created';
        }

        allActivities.push({
          id: act.id,
          action: act.action,
          timestamp: act.date,
          author: act.author, // matches staff name or 'Admin' or 'System'
          lead: l,
          type
        });
      });
    }
  });

  // Filter activities for selected date
  const dailyActivities = allActivities.filter((act) => {
    return getLocalDateFromISO(act.timestamp) === selectedDate;
  });

  // Calculate stats for each staff member for the selected date
  const staffStats = STAFF_MEMBERS.map(staff => {
    const staffActions = dailyActivities.filter(act => act.author === staff.name);
    
    return {
      ...staff,
      totalActions: staffActions.length,
      statusChanges: staffActions.filter(act => act.type === 'status_change').length,
      notesAdded: staffActions.filter(act => act.type === 'note').length,
      followups: staffActions.filter(act => act.type === 'followup').length,
      assignments: staffActions.filter(act => act.type === 'assignment').length,
      actions: staffActions.sort((a, b) => new Date(b.timestamp.replace(' ', 'T')).getTime() - new Date(a.timestamp.replace(' ', 'T')).getTime())
    };
  });

  // Total summary stats for the day
  const totalDayActions = dailyActivities.filter(act => STAFF_MEMBERS.some(s => s.name === act.author)).length;
  const adminActions = dailyActivities.filter(act => act.author === 'Admin').length;
  const systemActions = dailyActivities.filter(act => act.author === 'System').length;

  // Filtered detailed feed based on selector
  const filteredFeed = dailyActivities
    .filter((act) => {
      const matchStaff = selectedStaffName === 'all' || act.author === selectedStaffName;
      const matchType = selectedType === 'all' || act.type === selectedType;
      return matchStaff && matchType;
    })
    .sort((a, b) => new Date(b.timestamp.replace(' ', 'T')).getTime() - new Date(a.timestamp.replace(' ', 'T')).getTime());

  const getActionIcon = (type: string) => {
    switch (type) {
      case 'status_change':
        return <RefreshCw className="w-4 h-4 text-indigo-500 animate-spin-slow" />;
      case 'note':
        return <MessageSquare className="w-4 h-4 text-amber-500" />;
      case 'followup':
        return <CalendarCheck className="w-4 h-4 text-emerald-500" />;
      case 'assignment':
        return <UserCheck className="w-4 h-4 text-blue-500" />;
      case 'created':
        return <Sparkles className="w-4 h-4 text-pink-500" />;
      default:
        return <Clock className="w-4 h-4 text-slate-400" />;
    }
  };

  const getActionColor = (type: string) => {
    switch (type) {
      case 'status_change': return 'bg-indigo-50 border-indigo-200';
      case 'note': return 'bg-amber-50 border-amber-200';
      case 'followup': return 'bg-emerald-50 border-emerald-200';
      case 'assignment': return 'bg-blue-50 border-blue-200';
      case 'created': return 'bg-pink-50 border-pink-200';
      default: return 'bg-slate-50 border-slate-200';
    }
  };

  const formattedDateString = new Date(selectedDate).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Upper Control Bar */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-amber-600 font-display block mb-1">
            Real-Time Audit Tracker
          </span>
          <h2 className="text-xl font-bold text-slate-900 font-display">Staff Work Activity Log</h2>
          <p className="text-xs text-slate-500 mt-0.5">Select a date to audit call interactions, client notes, and status movement by each staff member.</p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Calendar className="w-4 h-4 text-slate-400" />
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-slate-50 hover:bg-slate-100 border border-slate-250 rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:border-amber-500 focus:bg-white transition-all cursor-pointer"
          />
        </div>
      </div>

      {/* Date Header Indicator */}
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Viewing logs for: <strong>{formattedDateString}</strong></span>
        </div>
        <div className="text-xs text-slate-500 font-mono">
          Total actions today: <span className="font-bold text-slate-800">{totalDayActions} staff</span> • <span className="font-semibold text-slate-600">{adminActions} admin</span>
        </div>
      </div>

      {/* Employees Quota and Activity Summary Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {staffStats.map((staff) => (
          <div 
            key={staff.id}
            onClick={() => {
              setSelectedStaffName(staff.name);
              const element = document.getElementById("detailed-log-section");
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className={`bg-white rounded-xl border p-5 shadow-xs hover:shadow-md hover:border-amber-400 transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden ${
              selectedStaffName === staff.name ? 'ring-2 ring-amber-500 border-amber-500' : 'border-slate-200'
            }`}
          >
            {/* Top Wave background decoration */}
            <div className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl opacity-10 pointer-events-none ${
              staff.color.split(' ')[0]
            }`}></div>

            <div>
              {/* Header Info */}
              <div className="flex items-center gap-3 mb-4">
                <span className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${staff.color}`}>
                  {staff.avatar}
                </span>
                <div className="overflow-hidden">
                  <h4 className="font-bold text-slate-900 text-sm truncate">{staff.name}</h4>
                  <p className="text-[10px] text-slate-400 font-medium truncate">{staff.role}</p>
                </div>
                {staff.totalActions > 0 && (
                  <span className="absolute top-4 right-4 w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                )}
              </div>

              {/* Total actions big counter */}
              <div className="flex items-baseline gap-1.5 mb-4">
                <span className="text-3xl font-extrabold text-slate-950 font-display">
                  {staff.totalActions}
                </span>
                <span className="text-[10px] text-slate-450 uppercase font-bold tracking-wider">
                  actions logged today
                </span>
              </div>
            </div>

            {/* Micro Breakdown of actions */}
            <div className="border-t border-slate-100 pt-3 mt-2 space-y-2 text-[11px]">
              <div className="flex justify-between items-center text-slate-500">
                <span>Status Transitions</span>
                <span className="font-bold font-mono text-slate-800">{staff.statusChanges}</span>
              </div>
              <div className="flex justify-between items-center text-slate-500">
                <span>Client notes written</span>
                <span className="font-bold font-mono text-slate-800">{staff.notesAdded}</span>
              </div>
              <div className="flex justify-between items-center text-slate-500">
                <span>Follow-ups scheduled</span>
                <span className="font-bold font-mono text-slate-800">{staff.followups}</span>
              </div>
              
              <div className="pt-2 text-center text-[10px] text-blue-600 hover:text-blue-700 font-bold flex items-center justify-center gap-1">
                Filter activities <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Details and Feed Splitter */}
      <div id="detailed-log-section" className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
        
        {/* Left: Detailed Timeline Feed (8 cols) */}
        <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between">
          <div>
            {/* Header & Filter options */}
            <div className="p-6 border-b border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display font-bold text-base text-slate-900">Activity Timeline</h3>
                <p className="text-xs text-slate-450 mt-0.5">Chronological feed of actions taken by employees.</p>
              </div>

              {/* Filters row */}
              <div className="flex items-center gap-2">
                {/* Staff Selector */}
                <select
                  value={selectedStaffName}
                  onChange={(e) => setSelectedStaffName(e.target.value)}
                  className="bg-white border border-slate-250 rounded px-2.5 py-1.5 text-xs text-slate-700 outline-none focus:border-amber-500 cursor-pointer font-semibold"
                >
                  <option value="all">All Employees</option>
                  {STAFF_MEMBERS.map(s => (
                    <option key={s.id} value={s.name}>{s.name}</option>
                  ))}
                  <option value="Admin">Admin Actions</option>
                  <option value="System">System Actions</option>
                </select>

                {/* Type Selector */}
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="bg-white border border-slate-250 rounded px-2.5 py-1.5 text-xs text-slate-700 outline-none focus:border-amber-500 cursor-pointer font-semibold"
                >
                  <option value="all">All Types</option>
                  <option value="status_change">Status Updates</option>
                  <option value="note">Interaction Notes</option>
                  <option value="followup">Follow-ups</option>
                  <option value="assignment">Lead Allocation</option>
                  <option value="created">Lead Creation</option>
                </select>
              </div>
            </div>

            {/* Timeline feed list */}
            <div className="p-6">
              {filteredFeed.length === 0 ? (
                <div className="text-center py-16 border border-dashed border-slate-200 rounded-xl bg-slate-50/50 max-w-md mx-auto space-y-3">
                  <Clock className="w-10 h-10 mx-auto text-slate-300 opacity-70" />
                  <div>
                    <p className="text-sm font-bold text-slate-700">No matching activities</p>
                    <p className="text-xs text-slate-500 mt-1">
                      {selectedStaffName === 'all' 
                        ? "No actions recorded on this day."
                        : `No actions recorded by ${selectedStaffName} matching the filter criteria.`}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="relative border-l-2 border-slate-100 ml-4 pl-6 space-y-8 py-2">
                  {filteredFeed.map((act) => {
                    const timeStr = act.timestamp.includes(' ') ? act.timestamp.split(' ')[1] : '09:00';
                    const staff = STAFF_MEMBERS.find(s => s.name === act.author);
                    
                    return (
                      <div key={act.id} className="relative group text-xs flex gap-4 items-start">
                        {/* Bullet Icon dot */}
                        <div className={`absolute left-[-35.5px] top-1 h-7 w-7 rounded-full flex items-center justify-center border-2 border-white shadow-sm transition-transform group-hover:scale-115 ${
                          getActionColor(act.type)
                        }`}>
                          {getActionIcon(act.type)}
                        </div>

                        {/* Timeline Item Body */}
                        <div className="flex-grow bg-slate-50/65 hover:bg-slate-50 border border-slate-200/80 rounded-xl p-4 transition-all">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                            {/* Author tag */}
                            <div className="flex items-center gap-2">
                              {staff ? (
                                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold ${staff.color}`}>
                                  {staff.avatar}
                                </span>
                              ) : (
                                <span className="w-5 h-5 rounded-full bg-slate-700 text-white flex items-center justify-center text-[9px] font-bold">
                                  {act.author[0] || 'A'}
                                </span>
                              )}
                              <span className="font-bold text-slate-900">{act.author}</span>
                              <span className="text-[10px] text-slate-400 font-semibold">• {act.author === 'Admin' || act.author === 'System' ? 'System' : 'Employee'}</span>
                            </div>

                            {/* Time */}
                            <span className="font-mono text-slate-450 font-bold bg-white border border-slate-200 px-2 py-0.5 rounded text-[10px] self-start sm:self-center">
                              {timeStr}
                            </span>
                          </div>

                          {/* Action detail text */}
                          <div className="text-slate-700 font-medium text-xs leading-relaxed mt-1">
                            {act.action}
                          </div>

                          {/* Lead reference card footer */}
                          <div className="mt-3 pt-3.5 border-t border-slate-200/60 flex flex-wrap items-center justify-between gap-2">
                            <div className="text-slate-500 font-medium">
                              Client: <strong className="text-slate-800">{act.lead.name}</strong> ({act.lead.phone})
                            </div>
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => {
                                  onSetDrawerTab(act.type === 'note' ? 'profile' : 'logs');
                                  onViewLead(act.lead);
                                }}
                                className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-slate-250 rounded font-bold text-[10px] text-blue-600 transition-colors flex items-center gap-0.5"
                              >
                                View Client File
                                <ChevronRight className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Daily stats and Performance ranking (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Day contribution score */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-4">
            <h3 className="font-display font-bold text-sm text-[#0A2342] uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-3">
              <TrendingUp className="w-4.5 h-4.5 text-[#D4A017]" />
              Staff Activity Distribution
            </h3>

            {totalDayActions === 0 ? (
              <div className="py-8 text-center text-slate-400 text-xs italic">
                No activity statistics to aggregate for this day.
              </div>
            ) : (
              <div className="space-y-4">
                {staffStats.map((staff) => {
                  const percent = Math.round((staff.totalActions / totalDayActions) * 100) || 0;
                  
                  return (
                    <div key={staff.id} className="space-y-1.5">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-slate-700">{staff.name}</span>
                        <span className="text-slate-500 font-mono">{percent}% ({staff.totalActions} acts)</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden flex">
                        <div 
                          style={{ width: `${percent}%` }} 
                          className={`${staff.color.split(' ')[0]} h-full rounded-full transition-all duration-500`}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Quick Help box */}
          <div className="bg-gradient-to-br from-[#0A2342] to-[#123866] text-white rounded-xl p-6 shadow-md border border-slate-800 space-y-3">
            <h4 className="font-display font-bold text-sm text-[#D4A017] flex items-center gap-1.5">
              <ShieldCheck className="w-4.5 h-4.5" />
              Owner Compliance Audit
            </h4>
            <p className="text-[11px] text-slate-300 leading-relaxed font-normal">
              This system records an immutable log entry whenever an employee makes edits to client records, changes pipeline stages, schedules follow-up appointments, or records WhatsApp/phone notes.
            </p>
            <div className="pt-2">
              <div className="inline-block px-3 py-1 bg-white/10 text-[9px] text-slate-300 rounded border border-white/15 font-mono">
                Security Audit Log Level: HIGH
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
