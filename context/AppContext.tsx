'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode, useMemo } from 'react';
import {
  Member,
  Agent,
  WelfareScheme,
  SchemeApplication,
  AssistanceRequest,
  Contribution,
  Disbursement,
  InsurancePlan,
  InsurancePolicy,
  BulkEmiRecord,
  PaymentRecord,
  OrgSettings,
} from '@/lib/types';
import {
  initialMembers,
  initialAgents,
  initialWelfareSchemes,
  initialSchemeApplications,
  initialAssistanceRequests,
  initialContributions,
  initialDisbursements,
  initialInsurancePlans,
  initialInsurancePolicies,
  initialBulkEmiRecords,
  initialPayments,
  initialOrgSettings,
} from '@/lib/mock-data';

interface ModalState {
  type:
    | 'register-member'
    | 'add-request'
    | 'add-fund'
    | 'disburse'
    | 'view-receipt'
    | 'view-bond'
    | 'global-search'
    | 'bulk-emi-collect'
    | 'agent-register'
    | 'view-member'
    | 'view-application'
    | 'view-assistance'
    | 'view-agent'
    | 'view-document'
    | null;
  data?: any;
}

interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message: string;
}

interface AppContextType {
  // Data
  members: Member[];
  agents: Agent[];
  schemes: WelfareScheme[];
  applications: SchemeApplication[];
  requests: AssistanceRequest[];
  contributions: Contribution[];
  disbursements: Disbursement[];
  insurancePlans: InsurancePlan[];
  insurancePolicies: InsurancePolicy[];
  bulkEmiRecords: BulkEmiRecord[];
  payments: PaymentRecord[];
  settings: OrgSettings;

  // Auth state
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;

  // Actions
  addMember: (memberData: Omit<Member, 'id' | 'bonds' | 'receipts' | 'totalPaid'>) => Member;
  updateMember: (id: string, updates: Partial<Member>) => void;
  deleteMember: (id: string) => void;

  addAgent: (agentData: Omit<Agent, 'id' | 'totalEnrollments' | 'activeMembers' | 'totalCollections' | 'commissionEarned' | 'commissionPaid' | 'outstandingCommission'>) => Agent;
  updateAgent: (id: string, updates: Partial<Agent>) => void;
  payAgentCommission: (agentId: string, amount: number, mode: string, refNo: string) => void;

  addSchemeApplication: (appData: Omit<SchemeApplication, 'id' | 'applicationDate' | 'status'>) => SchemeApplication;
  updateApplicationStatus: (id: string, status: SchemeApplication['status'], approvedAmount?: number) => void;

  addAssistanceRequest: (reqData: {
    memberId: string;
    category: AssistanceRequest['category'];
    requestedAmount: number;
    purpose: string;
    description: string;
    priority: AssistanceRequest['priority'];
    needDate: string;
  }) => AssistanceRequest;
  updateAssistanceRequest: (id: string, updates: Partial<AssistanceRequest>) => void;

  addFundToRequest: (fundData: {
    requestId: string;
    contributorName: string;
    contributorMemberId?: string;
    amount: number;
    paymentMode: string;
    reference: string;
    isExternal?: boolean;
    sourceName?: string;
    collectedBy?: string;
    remarks?: string;
  }) => Contribution;

  disburseFundToBeneficiary: (disburseData: {
    requestId: string;
    bankName: string;
    accountHolder: string;
    accountNumber: string;
    ifsc: string;
    amount: number;
    method: string;
    utr: string;
    remarks?: string;
  }) => Disbursement;

  recordPayment: (payment: Omit<PaymentRecord, 'id' | 'transactionId' | 'date' | 'status'>) => PaymentRecord;

  addInsurancePolicy: (policyData: Omit<InsurancePolicy, 'id' | 'policyNumber' | 'startDate' | 'status' | 'premiumHistory'>) => InsurancePolicy;
  recordInsurancePremium: (policyId: string, amount: number, mode: string, refNo: string) => void;

  toggleBulkEmiSelection: (id: string) => void;
  selectAllBulkEmi: (schemeType: string, selected: boolean) => void;
  processSelectedBulkEmi: (schemeType: string, paymentMode: string, refNo: string) => number;

  updateSettings: (newSettings: Partial<OrgSettings>) => void;
  resetDemoData: () => void;

  // Modal & Global State
  modal: ModalState;
  openModal: (type: ModalState['type'], data?: any) => void;
  closeModal: () => void;

  // Stats calculation
  stats: {
    totalMembers: number;
    totalCollections: number;
    totalDisbursements: number;
    totalApplications: number;
    insuranceMembers: number;
    benefitsDistributed: number;
  };

  // Toast notifications
  toasts: ToastMessage[];
  addToast: (type: ToastMessage['type'], title: string, message: string) => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_PREFIX = 'ngo_demo_';

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [agents, setAgents] = useState<Agent[]>(initialAgents);
  const [schemes] = useState<WelfareScheme[]>(initialWelfareSchemes);
  const [applications, setApplications] = useState<SchemeApplication[]>(initialSchemeApplications);
  const [requests, setRequests] = useState<AssistanceRequest[]>(initialAssistanceRequests);
  const [contributions, setContributions] = useState<Contribution[]>(initialContributions);
  const [disbursements, setDisbursements] = useState<Disbursement[]>(initialDisbursements);
  const [insurancePlans] = useState<InsurancePlan[]>(initialInsurancePlans);
  const [insurancePolicies, setInsurancePolicies] = useState<InsurancePolicy[]>(initialInsurancePolicies);
  const [bulkEmiRecords, setBulkEmiRecords] = useState<BulkEmiRecord[]>(() =>
    initialBulkEmiRecords.map((rec) => ({ ...rec, selected: false }))
  );
  const [payments, setPayments] = useState<PaymentRecord[]>(initialPayments);
  const [settings, setSettings] = useState<OrgSettings>(initialOrgSettings);

  const [modal, setModal] = useState<ModalState>({ type: null });
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);

  // Load from local storage on mount
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const authSaved = localStorage.getItem(STORAGE_PREFIX + 'authenticated');
      if (authSaved !== null) {
        setIsAuthenticated(authSaved === 'true');
      }

      const savedMembers = localStorage.getItem(STORAGE_PREFIX + 'members');
      if (savedMembers) setMembers(JSON.parse(savedMembers));

      const savedRequests = localStorage.getItem(STORAGE_PREFIX + 'requests');
      if (savedRequests) setRequests(JSON.parse(savedRequests));

      const savedApps = localStorage.getItem(STORAGE_PREFIX + 'applications');
      if (savedApps) setApplications(JSON.parse(savedApps));

      const savedContributions = localStorage.getItem(STORAGE_PREFIX + 'contributions');
      if (savedContributions) setContributions(JSON.parse(savedContributions));

      const savedDisbursements = localStorage.getItem(STORAGE_PREFIX + 'disbursements');
      if (savedDisbursements) setDisbursements(JSON.parse(savedDisbursements));

      const savedPayments = localStorage.getItem(STORAGE_PREFIX + 'payments');
      if (savedPayments) setPayments(JSON.parse(savedPayments));

      const savedSettings = localStorage.getItem(STORAGE_PREFIX + 'settings');
      if (savedSettings) setSettings(JSON.parse(savedSettings));
    } catch (e) {
      console.error('Error reading localStorage demo data', e);
    }
  }, []);

  // Save to local storage helpers
  const saveState = (key: string, data: any) => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(data));
    } catch (e) {
      console.error('Error saving to localStorage', e);
    }
  };

  const login = () => {
    setIsAuthenticated(true);
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_PREFIX + 'authenticated', 'true');
    }
    addToast('success', 'Admin Authenticated', 'Welcome back, Super Admin.');
  };

  const logout = () => {
    setIsAuthenticated(false);
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_PREFIX + 'authenticated', 'false');
    }
    addToast('info', 'Admin Logged Out', 'Admin session locked.');
  };

  const addToast = (type: ToastMessage['type'], title: string, message: string) => {
    const id = Date.now().toString() + Math.random().toString().slice(2, 6);
    setToasts((prev) => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const openModal = (type: ModalState['type'], data?: any) => {
    setModal({ type, data });
  };

  const closeModal = () => {
    setModal({ type: null });
  };

  // Add Member
  const addMember = (memberData: Omit<Member, 'id' | 'bonds' | 'receipts' | 'totalPaid'>): Member => {
    const nextIdNum = 12345 + members.length + 1;
    const newId = `FM${nextIdNum.toString().padStart(6, '0')}`;
    const todayStr = new Date().toISOString().split('T')[0];
    const bondNo = `BOND-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const receiptNo = `REC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const totalInitPayment =
      (memberData.membership.registrationFee || 200) +
      (memberData.membership.subscriptionAmount || 500);

    const newMember: Member = {
      ...memberData,
      id: newId,
      bonds: [
        {
          bondNo,
          date: todayStr,
          type: 'Membership & Scheme Bond',
        },
      ],
      receipts: [
        {
          receiptNo,
          amount: totalInitPayment,
          date: todayStr,
          type: 'Membership Registration & Subscription',
        },
      ],
      totalPaid: totalInitPayment,
    };

    const updated = [newMember, ...members];
    setMembers(updated);
    saveState('members', updated);

    // Also record payment
    const newPayment: PaymentRecord = {
      id: `PAY-${Date.now()}`,
      transactionId: `TXN-${Date.now()}`,
      memberId: newId,
      memberName: newMember.name,
      type: 'Membership Registration',
      amount: totalInitPayment,
      mode: 'Cash',
      date: todayStr,
      reference: receiptNo,
      status: 'Completed',
      receiptNo,
      collectedBy: 'Admin Counter',
      remarks: `New Registration - Agent: ${newMember.agentName || 'Direct'}`,
    };
    const updatedPayments = [newPayment, ...payments];
    setPayments(updatedPayments);
    saveState('payments', updatedPayments);

    // Update Agent's total enrollments & active members
    if (newMember.agentId) {
      setAgents((prev) =>
        prev.map((ag) =>
          ag.id === newMember.agentId
            ? {
                ...ag,
                totalEnrollments: ag.totalEnrollments + 1,
                activeMembers: ag.activeMembers + 1,
                totalCollections: ag.totalCollections + totalInitPayment,
                commissionEarned: ag.commissionEarned + (ag.commissionType === 'percentage' ? (totalInitPayment * ag.commissionRate) / 100 : ag.commissionRate),
                outstandingCommission: ag.outstandingCommission + (ag.commissionType === 'percentage' ? (totalInitPayment * ag.commissionRate) / 100 : ag.commissionRate),
              }
            : ag
        )
      );
    }

    addToast('success', 'Member Registered Successfully', `Member ID ${newId} generated with Bond and Receipt.`);
    return newMember;
  };

  const updateMember = (id: string, updates: Partial<Member>) => {
    const updated = members.map((m) => (m.id === id ? { ...m, ...updates } : m));
    setMembers(updated);
    saveState('members', updated);
    addToast('info', 'Member Updated', `Details for ${id} have been updated.`);
  };

  const deleteMember = (id: string) => {
    const updated = members.filter((m) => m.id !== id);
    setMembers(updated);
    saveState('members', updated);
    addToast('warning', 'Member Removed', `Member record ${id} was deleted.`);
  };

  // Agent operations
  const addAgent = (agentData: any): Agent => {
    const newId = `AGT-${100 + agents.length + 1}`;
    const newAgent: Agent = {
      ...agentData,
      id: newId,
      totalEnrollments: 0,
      activeMembers: 0,
      totalCollections: 0,
      commissionEarned: 0,
      commissionPaid: 0,
      outstandingCommission: 0,
    };
    const updated = [...agents, newAgent];
    setAgents(updated);
    addToast('success', 'Agent Registered', `Agent ID ${newId} created.`);
    return newAgent;
  };

  const updateAgent = (id: string, updates: Partial<Agent>) => {
    setAgents((prev) => prev.map((a) => (a.id === id ? { ...a, ...updates } : a)));
    addToast('info', 'Agent Updated', `Agent record ${id} modified.`);
  };

  const payAgentCommission = (agentId: string, amount: number, mode: string, refNo: string) => {
    const todayStr = new Date().toISOString().split('T')[0];
    const voucherNo = `VOUCH-COMM-${Math.floor(1000 + Math.random() * 9000)}`;

    setAgents((prev) =>
      prev.map((a) =>
        a.id === agentId
          ? {
              ...a,
              commissionPaid: a.commissionPaid + amount,
              outstandingCommission: Math.max(0, a.outstandingCommission - amount),
            }
          : a
      )
    );

    const agent = agents.find((a) => a.id === agentId);

    const newPayment: PaymentRecord = {
      id: `PAY-${Date.now()}`,
      transactionId: `TXN-COMM-${Date.now()}`,
      memberName: `${agent?.name || agentId} (Agent)`,
      type: 'Agent Commission',
      amount,
      mode: mode as any,
      date: todayStr,
      reference: refNo || voucherNo,
      status: 'Completed',
      voucherNo,
      collectedBy: 'Accounts Dept',
      remarks: `Commission settlement for agent ${agentId}`,
    };
    const updatedPayments = [newPayment, ...payments];
    setPayments(updatedPayments);
    saveState('payments', updatedPayments);

    addToast('success', 'Commission Paid', `Paid ₹${amount.toLocaleString('en-IN')} to agent with Voucher ${voucherNo}`);
  };

  // Scheme Application
  const addSchemeApplication = (appData: Omit<SchemeApplication, 'id' | 'applicationDate' | 'status'>): SchemeApplication => {
    const newId = `APP-${1042 + applications.length + 1}`;
    const todayStr = new Date().toISOString().split('T')[0];
    const newApp: SchemeApplication = {
      ...appData,
      id: newId,
      applicationDate: todayStr,
      status: 'Pending',
    };
    const updated = [newApp, ...applications];
    setApplications(updated);
    saveState('applications', updated);
    addToast('success', 'Application Submitted', `Application ${newId} registered under ${newApp.schemeName}`);
    return newApp;
  };

  const updateApplicationStatus = (id: string, status: SchemeApplication['status'], approvedAmount?: number) => {
    const updated = applications.map((app) =>
      app.id === id ? { ...app, status, approvedAmount: approvedAmount ?? app.approvedAmount } : app
    );
    setApplications(updated);
    saveState('applications', updated);
    addToast('info', 'Status Updated', `Application ${id} status set to ${status}.`);
  };

  // Assistance Request
  const addAssistanceRequest = (reqData: {
    memberId: string;
    category: AssistanceRequest['category'];
    requestedAmount: number;
    purpose: string;
    description: string;
    priority: AssistanceRequest['priority'];
    needDate: string;
  }): AssistanceRequest => {
    const member = members.find((m) => m.id === reqData.memberId);
    const newId = `REQ-${(142 + requests.length + 1).toString().padStart(4, '0')}`;
    const todayStr = new Date().toISOString().split('T')[0];

    const newReq: AssistanceRequest = {
      id: newId,
      memberId: reqData.memberId,
      memberName: member?.name || 'Needy Member',
      memberMobile: member?.mobile || '98000 00000',
      memberPhoto: member?.photoUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      memberAddress: member?.address.fullAddress || 'Jaipur, Rajasthan',
      category: reqData.category,
      requestedAmount: reqData.requestedAmount,
      collectedAmount: 0,
      disbursedAmount: 0,
      purpose: reqData.purpose,
      description: reqData.description,
      requestDate: todayStr,
      priority: reqData.priority,
      needDate: reqData.needDate,
      status: 'Collecting',
      contributors: [],
      disbursements: [],
      timeline: [
        {
          id: `TL-${Date.now()}`,
          date: todayStr,
          action: 'Request Created on Behalf of Member',
          note: `Assistance request created by Admin for ${reqData.purpose}.`,
          author: 'Super Admin',
        },
      ],
    };

    const updated = [newReq, ...requests];
    setRequests(updated);
    saveState('requests', updated);
    addToast('success', 'Assistance Request Created', `Request ${newId} initiated for ${newReq.memberName}`);
    return newReq;
  };

  const updateAssistanceRequest = (id: string, updates: Partial<AssistanceRequest>) => {
    const updated = requests.map((r) => (r.id === id ? { ...r, ...updates } : r));
    setRequests(updated);
    saveState('requests', updated);
    addToast('info', 'Request Updated', `Request ${id} details updated.`);
  };

  // Add Fund (Contribution to Request)
  const addFundToRequest = (fundData: {
    requestId: string;
    contributorName: string;
    contributorMemberId?: string;
    amount: number;
    paymentMode: string;
    reference: string;
    isExternal?: boolean;
    sourceName?: string;
    collectedBy?: string;
    remarks?: string;
  }): Contribution => {
    const todayStr = new Date().toISOString().split('T')[0];
    const receiptNo = `REC-CON-${Math.floor(1000 + Math.random() * 9000)}`;
    const contributionId = `CON-${Math.floor(500 + Math.random() * 500)}`;

    const targetReq = requests.find((r) => r.id === fundData.requestId);
    const beneficiaryName = targetReq?.memberName || 'Beneficiary';

    const newContribution: Contribution = {
      id: contributionId,
      requestId: fundData.requestId,
      beneficiaryName,
      contributorName: fundData.contributorName,
      contributorMemberId: fundData.contributorMemberId,
      amount: fundData.amount,
      date: todayStr,
      paymentMode: fundData.paymentMode,
      reference: fundData.reference || `REF-${Date.now()}`,
      receiptNo,
      status: 'Completed',
      isExternal: fundData.isExternal,
      sourceName: fundData.sourceName,
      collectedBy: fundData.collectedBy || 'Admin Desk',
      remarks: fundData.remarks,
    };

    // Update Request
    const updatedRequests = requests.map((r) => {
      if (r.id === fundData.requestId) {
        const newCollected = r.collectedAmount + fundData.amount;
        let newStatus = r.status;
        if (newCollected >= r.requestedAmount) {
          newStatus = 'Fund Complete';
        } else if (newCollected > 0) {
          newStatus = 'Collecting';
        }

        const newTimeline = [
          ...r.timeline,
          {
            id: `TL-${Date.now()}`,
            date: todayStr,
            action: 'Fund Contribution Added',
            note: `₹${fundData.amount.toLocaleString('en-IN')} contributed by ${fundData.contributorName} (${fundData.isExternal ? 'NGO Collection' : 'Member'}). Total: ₹${newCollected.toLocaleString('en-IN')}`,
            author: fundData.collectedBy || 'Super Admin',
          },
        ];

        return {
          ...r,
          collectedAmount: newCollected,
          status: newStatus,
          contributors: [
            ...r.contributors,
            {
              id: contributionId,
              name: fundData.contributorName,
              memberId: fundData.contributorMemberId,
              amount: fundData.amount,
              date: todayStr,
              mode: fundData.paymentMode,
              refNo: fundData.reference,
              receiptNo,
              isExternal: fundData.isExternal,
              sourceName: fundData.sourceName,
            },
          ],
          timeline: newTimeline,
        };
      }
      return r;
    });

    setRequests(updatedRequests);
    saveState('requests', updatedRequests);

    // Save contribution
    const updatedContributions = [newContribution, ...contributions];
    setContributions(updatedContributions);
    saveState('contributions', updatedContributions);

    // Save payment entry
    const newPayment: PaymentRecord = {
      id: `PAY-${Date.now()}`,
      transactionId: `TXN-${Date.now()}`,
      memberId: fundData.contributorMemberId,
      memberName: fundData.contributorName,
      type: 'Member Contribution',
      amount: fundData.amount,
      mode: fundData.paymentMode as any,
      date: todayStr,
      reference: fundData.reference || receiptNo,
      status: 'Completed',
      receiptNo,
      collectedBy: fundData.collectedBy || 'Admin Desk',
      remarks: `Assistance Fund for ${beneficiaryName} (${fundData.requestId})`,
    };
    const updatedPayments = [newPayment, ...payments];
    setPayments(updatedPayments);
    saveState('payments', updatedPayments);

    addToast(
      'success',
      'Fund Contribution Added',
      `₹${fundData.amount.toLocaleString('en-IN')} added to ${fundData.requestId}. Receipt: ${receiptNo}`
    );

    return newContribution;
  };

  // Beneficiary Disbursement
  const disburseFundToBeneficiary = (disburseData: {
    requestId: string;
    bankName: string;
    accountHolder: string;
    accountNumber: string;
    ifsc: string;
    amount: number;
    method: string;
    utr: string;
    remarks?: string;
  }): Disbursement => {
    const todayStr = new Date().toISOString().split('T')[0];
    const voucherNo = `VOUCH-DIS-${Math.floor(1000 + Math.random() * 9000)}`;
    const disburseId = `DIS-${Math.floor(200 + Math.random() * 500)}`;

    const targetReq = requests.find((r) => r.id === disburseData.requestId);
    if (!targetReq) throw new Error('Request not found');

    const availableToDisburse = targetReq.collectedAmount - targetReq.disbursedAmount;
    if (disburseData.amount > availableToDisburse) {
      addToast('error', 'Disbursement Exceeds Fund', `Cannot disburse ₹${disburseData.amount}. Available collected fund is ₹${availableToDisburse}.`);
      throw new Error('Disbursement exceeds available fund');
    }

    const newDisbursement: Disbursement = {
      id: disburseId,
      requestId: disburseData.requestId,
      memberId: targetReq.memberId,
      beneficiaryName: disburseData.accountHolder || targetReq.memberName,
      bankName: disburseData.bankName,
      accountHolder: disburseData.accountHolder,
      accountNumber: disburseData.accountNumber,
      ifsc: disburseData.ifsc,
      amount: disburseData.amount,
      date: todayStr,
      method: disburseData.method,
      utr: disburseData.utr || `UTR/${disburseData.bankName.slice(0, 4).toUpperCase()}/${Date.now()}`,
      voucherNo,
      remarks: disburseData.remarks,
    };

    // Update Request
    const updatedRequests = requests.map((r) => {
      if (r.id === disburseData.requestId) {
        const newDisbursed = r.disbursedAmount + disburseData.amount;
        let newStatus = r.status;
        if (newDisbursed >= r.requestedAmount || newDisbursed >= r.collectedAmount) {
          newStatus = 'Disbursed';
        } else {
          newStatus = 'Partially Disbursed';
        }

        const newTimeline = [
          ...r.timeline,
          {
            id: `TL-${Date.now()}`,
            date: todayStr,
            action: 'Beneficiary Bank Transfer Disbursed',
            note: `₹${disburseData.amount.toLocaleString('en-IN')} transferred to ${disburseData.accountHolder} (${disburseData.bankName} A/C ${disburseData.accountNumber.slice(-4)}). UTR: ${newDisbursement.utr}`,
            author: 'Super Admin',
          },
        ];

        return {
          ...r,
          disbursedAmount: newDisbursed,
          status: newStatus,
          disbursements: [
            ...r.disbursements,
            {
              id: disburseId,
              amount: disburseData.amount,
              date: todayStr,
              bankName: disburseData.bankName,
              accountHolder: disburseData.accountHolder,
              accountNumber: disburseData.accountNumber,
              ifsc: disburseData.ifsc,
              utr: newDisbursement.utr,
              voucherNo,
              remarks: disburseData.remarks,
            },
          ],
          timeline: newTimeline,
        };
      }
      return r;
    });

    setRequests(updatedRequests);
    saveState('requests', updatedRequests);

    // Save disbursement
    const updatedDisbursements = [newDisbursement, ...disbursements];
    setDisbursements(updatedDisbursements);
    saveState('disbursements', updatedDisbursements);

    // Record payment ledger
    const newPayment: PaymentRecord = {
      id: `PAY-${Date.now()}`,
      transactionId: `TXN-DIS-${Date.now()}`,
      memberId: targetReq.memberId,
      memberName: `${targetReq.memberName} (Beneficiary)`,
      type: 'Beneficiary Disbursement',
      amount: disburseData.amount,
      mode: disburseData.method as any,
      date: todayStr,
      reference: newDisbursement.utr,
      status: 'Completed',
      voucherNo,
      collectedBy: 'Super Admin',
      remarks: `Direct bank grant for ${targetReq.purpose} (${disburseData.requestId})`,
    };
    const updatedPayments = [newPayment, ...payments];
    setPayments(updatedPayments);
    saveState('payments', updatedPayments);

    addToast(
      'success',
      'Disbursement Recorded Successfully',
      `₹${disburseData.amount.toLocaleString('en-IN')} transferred. Voucher No: ${voucherNo}`
    );

    return newDisbursement;
  };

  const recordPayment = (paymentData: any): PaymentRecord => {
    const todayStr = new Date().toISOString().split('T')[0];
    const receiptNo = `REC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newPayment: PaymentRecord = {
      ...paymentData,
      id: `PAY-${Date.now()}`,
      transactionId: `TXN-${Date.now()}`,
      date: todayStr,
      status: 'Completed',
      receiptNo,
    };
    const updated = [newPayment, ...payments];
    setPayments(updated);
    saveState('payments', updated);
    addToast('success', 'Payment Recorded', `Payment of ₹${paymentData.amount.toLocaleString('en-IN')} recorded.`);
    return newPayment;
  };

  // Insurance
  const addInsurancePolicy = (policyData: any): InsurancePolicy => {
    const todayStr = new Date().toISOString().split('T')[0];
    const policyNumber = `POL-SUR-${new Date().getFullYear()}-${(insurancePolicies.length + 1).toString().padStart(3, '0')}`;
    const newPolicy: InsurancePolicy = {
      ...policyData,
      id: `POL-${Date.now()}`,
      policyNumber,
      startDate: todayStr,
      status: 'Active',
      premiumHistory: [
        {
          id: `PH-${Date.now()}`,
          date: todayStr,
          amount: policyData.premiumAmount,
          mode: 'Cash',
          receiptNo: `REC-INS-${Math.floor(1000 + Math.random() * 9000)}`,
          nextDueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        },
      ],
    };
    const updated = [newPolicy, ...insurancePolicies];
    setInsurancePolicies(updated);
    addToast('success', 'Policy Created', `Policy ${policyNumber} created for ${newPolicy.memberName}`);
    return newPolicy;
  };

  const recordInsurancePremium = (policyId: string, amount: number, mode: string, refNo: string) => {
    const todayStr = new Date().toISOString().split('T')[0];
    const receiptNo = `REC-INS-${Math.floor(1000 + Math.random() * 9000)}`;

    setInsurancePolicies((prev) =>
      prev.map((pol) => {
        if (pol.id === policyId) {
          return {
            ...pol,
            premiumHistory: [
              {
                id: `PH-${Date.now()}`,
                date: todayStr,
                amount,
                mode,
                receiptNo,
                nextDueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
              },
              ...pol.premiumHistory,
            ],
          };
        }
        return pol;
      })
    );

    addToast('success', 'Premium Recorded', `Premium ₹${amount} recorded with receipt ${receiptNo}.`);
  };

  // Bulk EMI
  const toggleBulkEmiSelection = (id: string) => {
    setBulkEmiRecords((prev) =>
      prev.map((emi) => (emi.id === id ? { ...emi, selected: !emi.selected } : emi))
    );
  };

  const selectAllBulkEmi = (schemeType: string, selected: boolean) => {
    setBulkEmiRecords((prev) =>
      prev.map((emi) =>
        emi.schemeType === schemeType && emi.status === 'Pending'
          ? { ...emi, selected }
          : emi
      )
    );
  };

  const processSelectedBulkEmi = (schemeType: string, paymentMode: string, refNo: string): number => {
    const todayStr = new Date().toISOString().split('T')[0];
    let collectedCount = 0;
    let totalCollectedAmount = 0;

    const updated = bulkEmiRecords.map((emi) => {
      if (emi.schemeType === schemeType && emi.selected && emi.status === 'Pending') {
        collectedCount++;
        totalCollectedAmount += emi.emiAmount;
        const receiptNo = `REC-EMI-${Math.floor(1000 + Math.random() * 9000)}`;
        return {
          ...emi,
          paidAmount: emi.emiAmount,
          outstandingAmount: 0,
          status: 'Paid' as const,
          paymentMode,
          refNo: refNo || `BULK-${Date.now()}`,
          receiptNo,
          selected: false,
        };
      }
      return emi;
    });

    setBulkEmiRecords(updated);
    addToast(
      'success',
      'Bulk EMI Collection Processed',
      `Collected EMI for ${collectedCount} members (Total: ₹${totalCollectedAmount.toLocaleString('en-IN')})`
    );
    return collectedCount;
  };

  // Settings
  const updateSettings = (newSettings: Partial<OrgSettings>) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    saveState('settings', updated);
    addToast('success', 'Settings Saved', 'Organization details updated.');
  };

  const resetDemoData = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_PREFIX + 'members');
      localStorage.removeItem(STORAGE_PREFIX + 'requests');
      localStorage.removeItem(STORAGE_PREFIX + 'applications');
      localStorage.removeItem(STORAGE_PREFIX + 'contributions');
      localStorage.removeItem(STORAGE_PREFIX + 'disbursements');
      localStorage.removeItem(STORAGE_PREFIX + 'payments');
      localStorage.removeItem(STORAGE_PREFIX + 'settings');
    }
    setMembers(initialMembers);
    setAgents(initialAgents);
    setApplications(initialSchemeApplications);
    setRequests(initialAssistanceRequests);
    setContributions(initialContributions);
    setDisbursements(initialDisbursements);
    setInsurancePolicies(initialInsurancePolicies);
    setBulkEmiRecords(initialBulkEmiRecords);
    setPayments(initialPayments);
    setSettings(initialOrgSettings);

    addToast('info', 'Demo Data Reset', 'All demo data has been restored to default state.');
  };

  // Dynamic statistics matching screenshots
  // Screenshot shows:
  // Total Members: 12,548 (+3.2%)
  // Total Collections: ₹48,75,000 (+12.8%)
  // Total Disbursements: ₹36,40,000 (+8.6%)
  // Applications: 5,320 (+5.6%)
  // Insurance Members: 2,860
  // Benefits Distributed: 214
  const baseMemberCount = 12548;
  const baseCollections = 4875000;
  const baseDisbursements = 3640000;
  const baseApps = 5320;
  const baseInsurance = 2860;
  const baseBenefits = 214;

  const stats = useMemo(() => {
    const extraCollections = payments
      .filter((p) => p.type !== 'Beneficiary Disbursement' && p.type !== 'Office Expense')
      .reduce((sum, p) => sum + p.amount, 0);

    const extraDisbursements = disbursements.reduce((sum, d) => sum + d.amount, 0);

    return {
      totalMembers: baseMemberCount + (members.length - initialMembers.length),
      totalCollections: baseCollections + extraCollections - 51500, // normalized
      totalDisbursements: baseDisbursements + extraDisbursements - 320000,
      totalApplications:
        baseApps +
        (applications.length - initialSchemeApplications.length) +
        (requests.length - initialAssistanceRequests.length),
      insuranceMembers: baseInsurance + (insurancePolicies.length - initialInsurancePolicies.length),
      benefitsDistributed: baseBenefits + disbursements.length,
    };
  }, [members.length, payments, disbursements, applications.length, requests.length, insurancePolicies.length]);

  return (
    <AppContext.Provider
      value={{
        members,
        agents,
        schemes,
        applications,
        requests,
        contributions,
        disbursements,
        insurancePlans,
        insurancePolicies,
        bulkEmiRecords,
        payments,
        settings,
        addMember,
        updateMember,
        deleteMember,
        addAgent,
        updateAgent,
        payAgentCommission,
        addSchemeApplication,
        updateApplicationStatus,
        addAssistanceRequest,
        updateAssistanceRequest,
        addFundToRequest,
        disburseFundToBeneficiary,
        recordPayment,
        addInsurancePolicy,
        recordInsurancePremium,
        toggleBulkEmiSelection,
        selectAllBulkEmi,
        processSelectedBulkEmi,
        updateSettings,
        resetDemoData,
        modal,
        openModal,
        closeModal,
        stats,
        toasts,
        addToast,
        removeToast,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
