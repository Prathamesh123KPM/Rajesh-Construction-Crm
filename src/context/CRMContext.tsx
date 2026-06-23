import React, { createContext, useContext, useState, useEffect } from "react";

export interface Note {
  id: string;
  text: string;
  date: string;
  author: string;
}

export interface HistoryItem {
  id: string;
  action: string;
  date: string;
  author: string;
}

export interface ServiceRecord {
  id: string;
  type: string; // e.g. Plumbing, Electrical, Waterproofing, AC Maintenance, Carpentry
  description: string;
  cost: number;
  date: string;
  status: 'Pending' | 'In Progress' | 'Completed';
  technician: string; // staff_1, staff_2, etc.
}

export interface Lead {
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
  
  // New Suggestions Fields
  subStatus?: string;
  rating?: 'Hot' | 'Warm' | 'Cold' | '';
  followUpDate?: string;
  notesText?: string;
}

export interface Campaign {
  id: string;
  name: string;
  status: 'Active' | 'Paused';
  leadsCount: number;
  spent: number;
  cpl: number;
}

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}

interface CRMContextType {
  leads: Lead[];
  setLeads: React.Dispatch<React.SetStateAction<Lead[]>>;
  campaigns: Campaign[];
  setCampaigns: React.Dispatch<React.SetStateAction<Campaign[]>>;
  toasts: Toast[];
  showToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
  saveLeadsToStorage: (updatedLeads: Lead[]) => void;
  updateLeadStatus: (id: string, status: Lead['status'], author?: string) => void;
  updateLeadSubStatus: (id: string, subStatus: string, author?: string) => void;
  updateLeadNotes: (id: string, notesText: string, author?: string) => void;
  updateLeadRating: (id: string, rating: Lead['rating'], author?: string) => void;
  updateLeadFollowUp: (id: string, date: string, author?: string) => void;
  deleteLead: (id: string) => void;
}

const CRMContext = createContext<CRMContextType | undefined>(undefined);

const INITIAL_CAMPAIGNS: Campaign[] = [
  { id: 'camp-1', name: 'Luxury 3BHK Villas - Palghar', status: 'Active', leadsCount: 42, spent: 45000, cpl: 1071 },
  { id: 'camp-2', name: 'Rajesh Commercial Hub - Andheri', status: 'Active', leadsCount: 28, spent: 38000, cpl: 1357 },
  { id: 'camp-3', name: 'Smart Homes - Palghar East', status: 'Active', leadsCount: 64, spent: 35000, cpl: 546 },
  { id: 'camp-4', name: 'Affordable Housing Scheme', status: 'Paused', leadsCount: 110, spent: 50000, cpl: 454 },
];

// Helper to get formatted dates relative to today
const getRelativeDateString = (offsetDays: number) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const getRelativeDateTimeString = (offsetDays: number, timeStr: string) => {
  return `${getRelativeDateString(offsetDays)} ${timeStr}`;
};

const INITIAL_LEADS: Lead[] = [
  {
    id: 'lead-1',
    name: 'Amit Shah',
    email: 'amit.shah@gmail.com',
    phone: '+91 98201 12345',
    campaign: 'Luxury 3BHK Villas - Palghar',
    date: getRelativeDateTimeString(-5, '09:12'),
    status: 'New',
    assignedTo: null,
    budget: '₹1.5 Cr',
    notes: [],
    history: [{ id: 'h1', action: 'Lead generated via Facebook Lead Form', date: getRelativeDateTimeString(-5, '09:12'), author: 'System' }],
    serviceRecords: [],
    rating: 'Hot',
    subStatus: '',
    followUpDate: '',
    notesText: ''
  },
  {
    id: 'lead-2',
    name: 'Rohan Mehta',
    email: 'rohan.mehta@yahoo.com',
    phone: '+91 98765 43210',
    campaign: 'Rajesh Commercial Hub - Andheri',
    date: getRelativeDateTimeString(-4, '14:30'),
    status: 'Converted',
    assignedTo: 'staff_2',
    budget: '₹2.2 Cr',
    notes: [
      { id: 'n1', text: 'Interested in retail space, budget around 2.2Cr. Needs floor plan and commercial yield details.', date: getRelativeDateTimeString(-4, '16:00'), author: 'Priya Sharma' }
    ],
    history: [
      { id: 'h2', action: 'Lead generated via Facebook Lead Form', date: getRelativeDateTimeString(-4, '14:30'), author: 'System' },
      { id: 'h3', action: 'Assigned to Priya Sharma', date: getRelativeDateTimeString(-4, '14:35'), author: 'Admin' },
      { id: 'h4', action: 'Status changed to Contacted', date: getRelativeDateTimeString(-4, '16:00'), author: 'Priya Sharma' },
      { id: 'h-lh-1', action: 'Stage updated to Converted', date: getRelativeDateTimeString(0, '11:15'), author: 'Priya Sharma' },
      { id: 'h-lh-2', action: 'Interaction note added: Prefers high ceiling showroom', date: getRelativeDateTimeString(0, '11:20'), author: 'Priya Sharma' }
    ],
    serviceRecords: [
      {
        id: 'srv-1',
        type: 'Waterproofing Inspection',
        description: 'Conducted waterproofing checks in bathroom slab prior to tiling handoff.',
        cost: 4500,
        date: getRelativeDateTimeString(-3, '10:00'),
        status: 'Completed',
        technician: 'staff_2'
      }
    ],
    rating: 'Warm',
    subStatus: '',
    followUpDate: getRelativeDateString(0), // Due Today
    notesText: '1. Rohan is very interested in the Andheri hub commercial space.\n2. Seeking options for high rental yield.'
  },
  {
    id: 'lead-3',
    name: 'Neha Deshmukh',
    email: 'neha.d@outlook.com',
    phone: '+91 91678 55432',
    campaign: 'Smart Homes - Palghar East',
    date: getRelativeDateTimeString(-3, '11:15'),
    status: 'In Progress',
    assignedTo: 'staff_1',
    budget: '₹65 Lakhs',
    notes: [
      { id: 'n2', text: 'Client requested SBI home loan subsidy eligibility document.', date: getRelativeDateTimeString(-3, '12:00'), author: 'Vishal Shah' }
    ],
    history: [
      { id: 'h5', action: 'Lead generated via Facebook Lead Form', date: getRelativeDateTimeString(-3, '11:15'), author: 'System' },
      { id: 'h6', action: 'Assigned to Vishal Shah', date: getRelativeDateTimeString(-3, '11:20'), author: 'Admin' },
      { id: 'h7', action: 'Status changed to In Progress', date: getRelativeDateTimeString(-3, '12:00'), author: 'Vishal Shah' },
      { id: 'h-ns-3', action: 'Stage updated to In Progress', date: getRelativeDateTimeString(0, '10:30'), author: 'Vishal Shah' },
      { id: 'h-ns-4', action: 'Interaction note added: Client looking for SBI subsidy paperwork', date: getRelativeDateTimeString(0, '10:45'), author: 'Vishal Shah' }
    ],
    serviceRecords: [],
    rating: 'Hot',
    subStatus: '',
    followUpDate: getRelativeDateString(1), // Due Tomorrow
    notesText: '1. Neha needs SBI subsidy calculation sheets by tomorrow.\n2. Scheduled a call to follow up on documentation.'
  },
  {
    id: 'lead-4',
    name: 'Vikram Singh',
    email: 'vikram.singh@gmail.com',
    phone: '+91 98199 88776',
    campaign: 'Luxury 3BHK Villas - Palghar',
    date: getRelativeDateTimeString(-5, '18:45'),
    status: 'Converted',
    assignedTo: 'staff_3',
    budget: '₹1.8 Cr',
    notes: [
      { id: 'n3', text: 'Token amount of 2 Lakhs received. Sales agreement drafted and sent for review.', date: getRelativeDateTimeString(-4, '10:30'), author: 'Vikram Malhotra' }
    ],
    history: [
      { id: 'h8', action: 'Lead generated via Facebook Lead Form', date: getRelativeDateTimeString(-5, '18:45'), author: 'System' },
      { id: 'h9', action: 'Assigned to Vikram Malhotra', date: getRelativeDateTimeString(-5, '19:00'), author: 'Admin' },
      { id: 'h10', action: 'Status changed to Converted', date: getRelativeDateTimeString(-4, '10:30'), author: 'Vikram Malhotra' },
      { id: 'h-vm-3', action: 'Stage updated to Converted', date: getRelativeDateTimeString(0, '12:00'), author: 'Vikram Malhotra' },
      { id: 'h-vm-4', action: 'Token payment of ₹2 Lakhs received and verified', date: getRelativeDateTimeString(0, '12:15'), author: 'Vikram Malhotra' }
    ],
    serviceRecords: [
      {
        id: 'srv-2',
        type: 'Electrical wiring repair',
        description: 'Swapped faulty switches in master bedroom and fitted premium modular cover plates.',
        cost: 2500,
        date: getRelativeDateTimeString(-3, '12:00'),
        status: 'Completed',
        technician: 'staff_3'
      },
      {
        id: 'srv-3',
        type: 'Plumbing & Kitchen Leakage',
        description: 'Fixed sink outlet coupling leakage and aligned composite plumbing connections.',
        cost: 3200,
        date: getRelativeDateTimeString(-2, '14:15'),
        status: 'In Progress',
        technician: 'staff_3'
      }
    ],
    rating: 'Hot',
    subStatus: '',
    followUpDate: '',
    notesText: ''
  },
  {
    id: 'lead-5',
    name: 'Divya Patel',
    email: 'divya.patel@gmail.com',
    phone: '+91 93222 11100',
    campaign: 'Affordable Housing Scheme',
    date: getRelativeDateTimeString(-6, '10:20'),
    status: 'Lost',
    assignedTo: 'staff_4',
    budget: '₹30 Lakhs',
    notes: [
      { id: 'n4', text: 'Budget mismatch. Looking for property under 15 Lakhs in Vasai/Palghar. Transferred to secondary budget database.', date: getRelativeDateTimeString(-6, '14:00'), author: 'Sneha Patil' }
    ],
    history: [
      { id: 'h11', action: 'Lead generated via Facebook Lead Form', date: getRelativeDateTimeString(-6, '10:20'), author: 'System' },
      { id: 'h12', action: 'Assigned to Sneha Patil', date: getRelativeDateTimeString(-6, '10:30'), author: 'Admin' },
      { id: 'h13', action: 'Status changed to Lost', date: getRelativeDateTimeString(-6, '14:00'), author: 'Sneha Patil' }
    ],
    serviceRecords: [],
    rating: 'Cold',
    subStatus: '',
    followUpDate: '',
    notesText: ''
  },
  {
    id: 'lead-6',
    name: 'Karan Malhotra',
    email: 'karan.m@gmail.com',
    phone: '+91 99300 44556',
    campaign: 'Rajesh Commercial Hub - Andheri',
    date: getRelativeDateTimeString(-7, '15:40'),
    status: 'New',
    assignedTo: null,
    budget: '₹3.5 Cr',
    notes: [],
    history: [{ id: 'h14', action: 'Lead generated via Facebook Lead Form', date: getRelativeDateTimeString(-7, '15:40'), author: 'System' }],
    serviceRecords: [],
    rating: 'Warm',
    subStatus: '',
    followUpDate: '',
    notesText: ''
  },
  {
    id: 'lead-7',
    name: 'Anjali Sharma',
    email: 'anjali.s@gmail.com',
    phone: '+91 98111 22233',
    campaign: 'Smart Homes - Palghar East',
    date: getRelativeDateTimeString(-6, '11:00'),
    status: 'Contacted',
    assignedTo: 'staff_1',
    budget: '₹75 Lakhs',
    notes: [
      { id: 'n5', text: 'Brochure shared via WhatsApp. Client will discuss with husband and call back on Wednesday.', date: getRelativeDateTimeString(-5, '12:15'), author: 'Vishal Shah' }
    ],
    history: [
      { id: 'h15', action: 'Lead generated via Facebook Lead Form', date: getRelativeDateTimeString(-6, '11:00'), author: 'System' },
      { id: 'h16', action: 'Assigned to Vishal Shah', date: getRelativeDateTimeString(-6, '11:10'), author: 'Admin' },
      { id: 'h17', action: 'Status changed to Contacted', date: getRelativeDateTimeString(-5, '12:15'), author: 'Vishal Shah' },
      { id: 'h-as-3', action: 'Stage updated to In Progress', date: getRelativeDateTimeString(0, '14:20'), author: 'Vishal Shah' }
    ],
    serviceRecords: [
      {
        id: 'srv-4',
        type: 'Masonry plaster touch-up',
        description: 'Rectified hair cracks on entry balcony column and applied matching weathercoat primer.',
        cost: 1800,
        date: getRelativeDateTimeString(-4, '16:30'),
        status: 'Completed',
        technician: 'staff_1'
      }
    ],
    rating: 'Warm',
    subStatus: '',
    followUpDate: '',
    notesText: ''
  },
  {
    id: 'lead-8',
    name: 'Sandip Joshi',
    email: 'sandip.joshi@outlook.com',
    phone: '+91 98202 34567',
    campaign: 'Luxury 3BHK Villas - Palghar',
    date: getRelativeDateTimeString(-3, '11:20'),
    status: 'Interested',
    assignedTo: 'staff_1',
    budget: '₹1.6 Cr',
    notes: [
      { id: 'n-sj-1', text: 'Corner villa preferred. Checked pool feasibility with engineering team.', date: getRelativeDateTimeString(-2, '12:00'), author: 'Vishal Shah' }
    ],
    history: [
      { id: 'h-sj-1', action: 'Lead generated via Facebook Form', date: getRelativeDateTimeString(-3, '11:20'), author: 'System' },
      { id: 'h-sj-2', action: 'Assigned to Vishal Shah', date: getRelativeDateTimeString(-3, '11:30'), author: 'Admin' },
      { id: 'h-sj-3', action: 'Stage updated to Interested', date: getRelativeDateTimeString(0, '09:30'), author: 'Vishal Shah' },
      { id: 'h-sj-4', action: 'Interaction note: Prefers garden-facing villa', date: getRelativeDateTimeString(0, '09:40'), author: 'Vishal Shah' }
    ],
    serviceRecords: [],
    rating: 'Hot',
    subStatus: 'Budget Match',
    followUpDate: getRelativeDateString(0),
    notesText: '1. Wants corner villa with garden spacing.\n2. Inquired about private pool permissions.'
  },
  {
    id: 'lead-9',
    name: 'Rajesh Kulkarni',
    email: 'rajesh.k@gmail.com',
    phone: '+91 99201 98765',
    campaign: 'Rajesh Commercial Hub - Andheri',
    date: getRelativeDateTimeString(-4, '10:15'),
    status: 'Visit Scheduled',
    assignedTo: 'staff_1',
    budget: '₹3.0 Cr',
    notes: [
      { id: 'n-rk-1', text: 'Sent ground floor layout and carpet area specs. Visit confirmed for 2 PM.', date: getRelativeDateTimeString(-3, '15:00'), author: 'Vishal Shah' }
    ],
    history: [
      { id: 'h-rk-1', action: 'Lead generated via Facebook Form', date: getRelativeDateTimeString(-4, '10:15'), author: 'System' },
      { id: 'h-rk-2', action: 'Assigned to Vishal Shah', date: getRelativeDateTimeString(-4, '10:30'), author: 'Admin' },
      { id: 'h-rk-3', action: 'Stage updated to Visit Scheduled', date: getRelativeDateTimeString(0, '13:00'), author: 'Vishal Shah' },
      { id: 'h-rk-4', action: 'Interaction note: Emailed price list & floor specs', date: getRelativeDateTimeString(-1, '14:45'), author: 'Vishal Shah' }
    ],
    serviceRecords: [],
    rating: 'Hot',
    subStatus: 'First Visit',
    followUpDate: getRelativeDateString(0),
    notesText: '1. Commercial showroom on ground floor.\n2. Requested site visit with business partners.'
  },
  {
    id: 'lead-10',
    name: 'Komal Panchal',
    email: 'komal.panchal@yahoo.com',
    phone: '+91 98199 44321',
    campaign: 'Smart Homes - Palghar East',
    date: getRelativeDateTimeString(-5, '16:40'),
    status: 'Negotiation',
    assignedTo: 'staff_2',
    budget: '₹55 Lakhs',
    notes: [
      { id: 'n-kp-1', text: 'Client requested waiving floor rise charges. Checked with Sales Head for approvals.', date: getRelativeDateTimeString(-4, '11:30'), author: 'Priya Sharma' }
    ],
    history: [
      { id: 'h-kp-1', action: 'Lead generated via Ad Form', date: getRelativeDateTimeString(-5, '16:40'), author: 'System' },
      { id: 'h-kp-2', action: 'Assigned to Priya Sharma', date: getRelativeDateTimeString(-5, '16:50'), author: 'Admin' },
      { id: 'h-kp-3', action: 'Stage updated to Negotiation', date: getRelativeDateTimeString(0, '15:10'), author: 'Priya Sharma' },
      { id: 'h-kp-4', action: 'Follow-up scheduled for price review', date: getRelativeDateTimeString(-1, '10:00'), author: 'Priya Sharma' }
    ],
    serviceRecords: [],
    rating: 'Hot',
    subStatus: 'Price Negotiation',
    followUpDate: getRelativeDateString(1),
    notesText: '1. Negotiating 2% builder discount.\n2. Looking for immediate token processing.'
  },
  {
    id: 'lead-11',
    name: 'Abhay Deol',
    email: 'abhay.deol@gmail.com',
    phone: '+91 97654 32109',
    campaign: 'Affordable Housing Scheme',
    date: getRelativeDateTimeString(-2, '14:00'),
    status: 'Attempted',
    assignedTo: 'staff_2',
    budget: '₹35 Lakhs',
    notes: [
      { id: 'n-ad-1', text: 'Called but customer was in a meeting. Shared e-brochure on WhatsApp.', date: getRelativeDateTimeString(-2, '14:30'), author: 'Priya Sharma' }
    ],
    history: [
      { id: 'h-ad-1', action: 'Lead generated via Ad Form', date: getRelativeDateTimeString(-2, '14:00'), author: 'System' },
      { hId: 'h-ad-2', action: 'Assigned to Priya Sharma', date: getRelativeDateTimeString(-2, '14:10'), author: 'Admin' },
      { id: 'h-ad-3', action: 'Stage updated to Attempted', date: getRelativeDateTimeString(0, '16:00'), author: 'Priya Sharma' },
      { id: 'h-ad-4', action: 'Sent WhatsApp follow-up reminder', date: getRelativeDateTimeString(-1, '16:15'), author: 'Priya Sharma' }
    ],
    serviceRecords: [],
    rating: 'Warm',
    subStatus: 'Busy/No Answer',
    followUpDate: getRelativeDateString(0),
    notesText: '1. Busy during first call. Callback scheduled.\n2. WhatsApp brochure sent.'
  },
  {
    id: 'lead-12',
    name: 'Snehal Shinde',
    email: 'snehal.s@gmail.com',
    phone: '+91 91677 88990',
    campaign: 'Luxury 3BHK Villas - Palghar',
    date: getRelativeDateTimeString(-4, '15:30'),
    status: 'Details Sent',
    assignedTo: 'staff_3',
    budget: '₹1.4 Cr',
    notes: [
      { id: 'n-ss-1', text: 'Sent PDFs of floor plan & brochure. Client reviewing options.', date: getRelativeDateTimeString(-3, '16:15'), author: 'Vikram Malhotra' }
    ],
    history: [
      { id: 'h-ss-1', action: 'Lead generated', date: getRelativeDateTimeString(-4, '15:30'), author: 'System' },
      { id: 'h-ss-2', action: 'Assigned to Vikram Malhotra', date: getRelativeDateTimeString(-4, '15:45'), author: 'Admin' },
      { id: 'h-ss-3', action: 'Stage updated to Details Sent', date: getRelativeDateTimeString(0, '11:45'), author: 'Vikram Malhotra' },
      { id: 'h-ss-4', action: 'Sent pricing list on WhatsApp', date: getRelativeDateTimeString(-1, '13:30'), author: 'Vikram Malhotra' }
    ],
    serviceRecords: [],
    rating: 'Warm',
    subStatus: 'WhatsApp Sent',
    followUpDate: getRelativeDateString(0),
    notesText: '1. Sent layout plans and payment schedule details.\n2. Scheduled call to check interest status.'
  },
  {
    id: 'lead-13',
    name: 'Manish Tiwari',
    email: 'manish.tiwari@outlook.com',
    phone: '+91 98205 66778',
    campaign: 'Smart Homes - Palghar East',
    date: getRelativeDateTimeString(-3, '09:45'),
    status: 'Interested',
    assignedTo: 'staff_3',
    budget: '₹60 Lakhs',
    notes: [
      { id: 'n-mt-1', text: 'Discussed home automation features. Shared bank loan contact details.', date: getRelativeDateTimeString(-2, '10:30'), author: 'Vikram Malhotra' }
    ],
    history: [
      { id: 'h-mt-1', action: 'Lead generated', date: getRelativeDateTimeString(-3, '09:45'), author: 'System' },
      { id: 'h-mt-2', action: 'Assigned to Vikram Malhotra', date: getRelativeDateTimeString(-3, '10:00'), author: 'Admin' },
      { id: 'h-mt-3', action: 'Stage updated to Interested', date: getRelativeDateTimeString(0, '10:50'), author: 'Vikram Malhotra' },
      { id: 'h-mt-4', action: 'Follow-up call scheduled', date: getRelativeDateTimeString(-1, '09:45'), author: 'Vikram Malhotra' }
    ],
    serviceRecords: [],
    rating: 'Hot',
    subStatus: 'Location Match',
    followUpDate: getRelativeDateString(1),
    notesText: '1. Highly interested in the smart automation package.\n2. Checking bank loan partners.'
  },
  {
    id: 'lead-14',
    name: 'Pooja Sawant',
    email: 'pooja.sawant@gmail.com',
    phone: '+91 93221 44556',
    campaign: 'Affordable Housing Scheme',
    date: getRelativeDateTimeString(-5, '12:10'),
    status: 'Visit Scheduled',
    assignedTo: 'staff_4',
    budget: '₹28 Lakhs',
    notes: [
      { id: 'n-ps-1', text: 'Pick-up cab scheduled for Sunday 10 AM. Sent driver details to client.', date: getRelativeDateTimeString(-4, '13:00'), author: 'Sneha Patil' }
    ],
    history: [
      { id: 'h-ps-1', action: 'Lead generated', date: getRelativeDateTimeString(-5, '12:10'), author: 'System' },
      { id: 'h-ps-2', action: 'Assigned to Sneha Patil', date: getRelativeDateTimeString(-5, '12:30'), author: 'Admin' },
      { id: 'h-ps-3', action: 'Stage updated to Visit Scheduled', date: getRelativeDateTimeString(0, '14:15'), author: 'Sneha Patil' },
      { id: 'h-ps-4', action: 'Interaction note: Cab arrangement confirmed for Sunday', date: getRelativeDateTimeString(0, '14:30'), author: 'Sneha Patil' }
    ],
    serviceRecords: [],
    rating: 'Hot',
    subStatus: 'First Visit',
    followUpDate: getRelativeDateString(0),
    notesText: '1. Arranged pick-up service for site visit.\n2. Interested in 1BHK unit.'
  },
  {
    id: 'lead-15',
    name: 'Sagar Bhosale',
    email: 'sagar.b@yahoo.com',
    phone: '+91 98333 77889',
    campaign: 'Smart Homes - Palghar East',
    date: getRelativeDateTimeString(-3, '16:15'),
    status: 'In Progress',
    assignedTo: 'staff_4',
    budget: '₹62 Lakhs',
    notes: [
      { id: 'n-sb-1', text: 'Emailed RERA certificate and layout plan. Shared virtual walk-through link.', date: getRelativeDateTimeString(-2, '17:00'), author: 'Sneha Patil' }
    ],
    history: [
      { id: 'h-sb-1', action: 'Lead generated', date: getRelativeDateTimeString(-3, '16:15'), author: 'System' },
      { id: 'h-sb-2', action: 'Assigned to Sneha Patil', date: getRelativeDateTimeString(-3, '16:30'), author: 'Admin' },
      { id: 'h-sb-3', action: 'Stage updated to In Progress', date: getRelativeDateTimeString(0, '15:40'), author: 'Sneha Patil' },
      { id: 'h-sb-4', action: 'Interaction note: Emailed RERA certificates', date: getRelativeDateTimeString(-1, '11:20'), author: 'Sneha Patil' }
    ],
    serviceRecords: [],
    rating: 'Warm',
    subStatus: '',
    followUpDate: getRelativeDateString(1),
    notesText: '1. Requested RERA number and registration layout plans.\n2. Reviewing sample flat video.'
  }
];

export const CRMProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>(INITIAL_CAMPAIGNS);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Load leads from storage
  useEffect(() => {
    const savedLeads = localStorage.getItem("rajesh_crm_leads_v2");
    if (savedLeads) {
      try {
        let parsed = JSON.parse(savedLeads);
        if (parsed.length < 12) {
          parsed = INITIAL_LEADS;
          localStorage.setItem("rajesh_crm_leads_v2", JSON.stringify(INITIAL_LEADS));
        }

        // Align history dates dynamically to make sure the Activity Log is never empty
        const todayStr = new Date().toISOString().split('T')[0];
        const hasTodayActivity = parsed.some((l: Lead) => 
          l.history && l.history.some((h: any) => h.date && h.date.startsWith(todayStr))
        );

        if (!hasTodayActivity) {
          const updated = parsed.map((l: Lead, idx: number) => {
            if (l.history && l.history.length > 0) {
              const newHistory = l.history.map((h: any, hIdx: number) => {
                // Keep System/Admin actions in past, but bring Priya/Vishal/Vikram/Sneha actions to today/yesterday
                if (h.author !== 'System' && h.author !== 'Admin') {
                  const offset = idx % 2 === 0 ? 0 : -1;
                  const hours = String((9 + (idx * 2) + hIdx) % 24).padStart(2, '0');
                  const minutes = String((15 + (idx * 10)) % 60).padStart(2, '0');
                  return {
                    ...h,
                    date: `${getRelativeDateString(offset)} ${hours}:${minutes}`
                  };
                }
                return h;
              });
              return { ...l, history: newHistory };
            }
            return l;
          });
          setLeads(updated);
          localStorage.setItem("rajesh_crm_leads_v2", JSON.stringify(updated));
        } else {
          setLeads(parsed);
        }
      } catch (e) {
        setLeads(INITIAL_LEADS);
        localStorage.setItem("rajesh_crm_leads_v2", JSON.stringify(INITIAL_LEADS));
      }
    } else {
      setLeads(INITIAL_LEADS);
      localStorage.setItem("rajesh_crm_leads_v2", JSON.stringify(INITIAL_LEADS));
    }
  }, []);

  const saveLeadsToStorage = (updatedLeads: Lead[]) => {
    setLeads(updatedLeads);
    localStorage.setItem("rajesh_crm_leads_v2", JSON.stringify(updatedLeads));
  };

  const showToast = (message: string, type: Toast['type'] = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const updateLeadStatus = (leadId: string, newStatus: Lead['status'], author = 'System') => {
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
    showToast(`Lead status updated to ${newStatus}`, 'success');
  };

  const updateLeadSubStatus = (leadId: string, subStatus: string, author = 'System') => {
    const updatedLeads = leads.map(lead => {
      if (lead.id === leadId) {
        const history: HistoryItem[] = [
          ...lead.history,
          {
            id: Math.random().toString(36).substring(2, 9),
            action: `Sub-status updated to ${subStatus}`,
            date: new Date().toISOString().slice(0, 16).replace('T', ' '),
            author: author
          }
        ];
        return {
          ...lead,
          subStatus,
          history
        };
      }
      return lead;
    });

    saveLeadsToStorage(updatedLeads);
    showToast(`Sub-status updated to ${subStatus}`, 'success');
  };

  const updateLeadNotes = (leadId: string, notesText: string, author = 'System') => {
    const timestamp = new Date().toISOString().slice(0, 16).replace('T', ' ');
    const updatedLeads = leads.map(lead => {
      if (lead.id === leadId) {
        return {
          ...lead,
          notesText,
          history: [
            ...lead.history,
            {
              id: `h-note-${Date.now()}`,
              action: `Meeting notes updated`,
              date: timestamp,
              author: author
            }
          ]
        };
      }
      return lead;
    });

    saveLeadsToStorage(updatedLeads);
    showToast(`Meeting notes updated`, 'success');
  };

  const updateLeadRating = (leadId: string, rating: Lead['rating'], author = 'System') => {
    const updatedLeads = leads.map(lead => {
      if (lead.id === leadId) {
        const history: HistoryItem[] = [
          ...lead.history,
          {
            id: Math.random().toString(36).substring(2, 9),
            action: rating ? `Rating updated to ${rating}` : 'Rating cleared',
            date: new Date().toISOString().slice(0, 16).replace('T', ' '),
            author: author
          }
        ];
        return {
          ...lead,
          rating,
          history
        };
      }
      return lead;
    });

    saveLeadsToStorage(updatedLeads);
    showToast(rating ? `Rating set to ${rating}` : 'Rating cleared', 'success');
  };

  const updateLeadFollowUp = (leadId: string, date: string, author = 'System') => {
    const updatedLeads = leads.map(lead => {
      if (lead.id === leadId) {
        const history: HistoryItem[] = [
          ...lead.history,
          {
            id: Math.random().toString(36).substring(2, 9),
            action: date ? `Follow-up scheduled for ${date}` : 'Follow-up date cleared',
            date: new Date().toISOString().slice(0, 16).replace('T', ' '),
            author: author
          }
        ];
        return {
          ...lead,
          followUpDate: date,
          history
        };
      }
      return lead;
    });

    saveLeadsToStorage(updatedLeads);
    showToast(date ? `Follow-up scheduled for ${date}` : 'Follow-up cleared', 'success');
  };

  const deleteLead = (leadId: string) => {
    const updatedLeads = leads.filter(lead => lead.id !== leadId);
    saveLeadsToStorage(updatedLeads);
    showToast(`Lead deleted successfully`, 'warning');
  };

  return (
    <CRMContext.Provider
      value={{
        leads,
        setLeads,
        campaigns,
        setCampaigns,
        toasts,
        showToast,
        saveLeadsToStorage,
        updateLeadStatus,
        updateLeadSubStatus,
        updateLeadNotes,
        updateLeadRating,
        updateLeadFollowUp,
        deleteLead,
      }}
    >
      {children}
    </CRMContext.Provider>
  );
};

export const useCRM = () => {
  const context = useContext(CRMContext);
  if (!context) {
    throw new Error("useCRM must be used within a CRMProvider");
  }
  return context;
};
