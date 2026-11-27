'use client';

import React, { useState, use } from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import {
  User,
  MapPin,
  Users,
  FileBadge,
  CalendarClock,
  HeartHandshake,
  HandHeart,
  HandCoins,
  CreditCard,
  ShieldCheck,
  FolderOpen,
  ReceiptText,
  LayoutDashboard,
  Download,
  Edit,
  PlusCircle,
  CheckCircle2,
  Eye,
} from 'lucide-react';
import { generateMembershipBondPDF, generatePaymentReceiptPDF, downloadPdf } from '@/lib/pdf-generator';

export default function MemberDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const { id } = resolvedParams;
  const { members, applications, requests, contributions, payments, insurancePolicies, settings, openModal } = useApp();

  const [activeTab, setActiveTab] = useState('overview');

  const member = members.find((m) => m.id === id) || members[0];
  const memberApps = applications.filter((a) => a.memberId === member?.id);
  const memberReqs = requests.filter((r) => r.memberId === member?.id);
  const memberContributions = contributions.filter((c) => c.contributorMemberId === member?.id);
  const memberPayments = payments.filter((p) => p.memberId === member?.id);
  const memberPolicies = insurancePolicies.filter((ip) => ip.memberId === member?.id);

  if (!member) {
    return <div className="p-8 text-center text-slate-500">Member record not found.</div>;
  }

  const tabs = [
    { id: 'overview', label: '1. Overview', icon: LayoutDashboard },
    { id: 'personal', label: '2. Personal Info', icon: User },
    { id: 'address', label: '3. Address', icon: MapPin },
    { id: 'family', label: '4. Family Details', icon: Users },
    { id: 'membership', label: '5. Membership', icon: FileBadge },
    { id: 'subscription', label: '6. Subscription', icon: CalendarClock },
    { id: 'schemes', label: '7. Scheme Applications', icon: HeartHandshake, count: memberApps.length },
    { id: 'assistance', label: '8. Assistance Requests', icon: HandHeart, count: memberReqs.length },
    { id: 'contributions', label: '9. Contributions', icon: HandCoins, count: memberContributions.length },
    { id: 'payments', label: '10. Payments', icon: CreditCard, count: memberPayments.length },
    { id: 'insurance', label: '11. Insurance', icon: ShieldCheck, count: memberPolicies.length },
    { id: 'documents', label: '12. Documents', icon: FolderOpen },
    { id: 'bonds', label: '13. Bonds & Receipts', icon: ReceiptText },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title={`${member.name} (${member.id})`}
        subtitle={`Enrolled on ${formatDate(member.enrollmentDate)} by Agent ${member.agentName}`}
        breadcrumbs={[
          { label: 'All Members', href: '/members' },
          { label: member.name },
        ]}
        actions={
          <div className="flex items-center gap-2">
            <button
              onClick={() => openModal('view-bond', { memberId: member.id })}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#17243B] hover:bg-[#263B59] text-white text-xs font-semibold rounded-lg shadow-sm"
            >
              <FileBadge className="w-3.5 h-3.5 text-[#C6973F]" />
              <span>View Bond PDF</span>
            </button>
            <button
              onClick={() => openModal('add-request', { memberId: member.id })}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#C6973F] hover:bg-[#b58632] text-white text-xs font-bold rounded-lg shadow-sm"
            >
              <HandHeart className="w-3.5 h-3.5" />
              <span>Create Assistance Request</span>
            </button>
          </div>
        }
      />

      {/* Member Profile Hero Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={member.photoUrl}
            alt=""
            className="w-20 h-20 rounded-2xl object-cover border-2 border-[#C6973F] shadow-md"
          />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-[#17243B]">{member.name}</h2>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-900 border border-amber-200">
                {member.membership.type} Member
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                {member.membership.status}
              </span>
            </div>
            <div className="text-xs text-slate-500 font-medium">
              Member ID: <span className="font-mono font-bold text-slate-700">{member.id}</span> • Mobile: <span className="font-mono text-slate-700">{member.mobile}</span>
            </div>
            <div className="text-xs text-slate-500">
              Assigned Field Agent: <span className="font-semibold text-[#17243B]">{member.agentName}</span> ({member.agentId})
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200 w-full md:w-auto justify-around">
          <div>
            <span className="text-[10px] text-slate-400 font-semibold block uppercase">Total Paid</span>
            <span className="text-sm font-black text-emerald-700">{formatCurrency(member.totalPaid || 6200)}</span>
          </div>
          <div className="w-px h-8 bg-slate-200" />
          <div>
            <span className="text-[10px] text-slate-400 font-semibold block uppercase">Subscription</span>
            <span className="text-sm font-bold text-slate-800">{formatCurrency(member.membership.subscriptionAmount)} / {member.membership.planPeriod}</span>
          </div>
          <div className="w-px h-8 bg-slate-200" />
          <div>
            <span className="text-[10px] text-slate-400 font-semibold block uppercase">Validity</span>
            <span className="text-sm font-bold text-[#C6973F]">{formatDate(member.membership.validityDate)}</span>
          </div>
        </div>
      </div>

      {/* 13 Tabs Navigation */}
      <div className="border-b border-slate-200 overflow-x-auto">
        <div className="flex items-center gap-1 min-w-[900px] text-xs font-semibold">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-2.5 border-b-2 whitespace-nowrap transition-all ${
                  isSelected
                    ? 'border-[#C6973F] text-[#17243B] font-bold bg-amber-50/50'
                    : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-[#C6973F]' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
                {tab.count !== undefined && tab.count > 0 && (
                  <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-slate-200 text-slate-700 font-bold">
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Panels */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 text-xs">
        {/* 1. Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-[#17243B] border-b pb-2">Primary Member Profile</h3>
                <div className="space-y-2">
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Full Name</span>
                    <span className="font-bold text-slate-800">{member.name}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Father's Name</span>
                    <span className="font-semibold text-slate-800">{member.fatherName}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Date of Birth / Gender</span>
                    <span className="font-semibold text-slate-800">{formatDate(member.dob)} ({member.gender})</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Occupation</span>
                    <span className="font-semibold text-slate-800">{member.occupation}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-500">Residential Address</span>
                    <span className="font-semibold text-slate-800 text-right max-w-xs">{member.address.fullAddress}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold text-[#17243B] border-b pb-2">Selected Welfare Schemes</h3>
                <div className="space-y-2">
                  {member.membership.selectedSchemes?.map((sch, i) => (
                    <div key={i} className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                      <span className="font-semibold text-slate-800">{sch}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        Active Enrolled
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. Personal Information */}
        {activeTab === 'personal' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-3 bg-slate-50 rounded-lg">
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Full Legal Name</span>
              <span className="text-sm font-bold text-slate-900">{member.name}</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg">
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Father's / Husband's Name</span>
              <span className="text-sm font-bold text-slate-900">{member.husbandName || member.fatherName}</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg">
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Gender & DOB</span>
              <span className="text-sm font-bold text-slate-900">{member.gender} • {formatDate(member.dob)}</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg">
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Primary & Alternate Mobile</span>
              <span className="text-sm font-bold text-slate-900">{member.mobile} {member.alternateMobile && `• ${member.alternateMobile}`}</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg">
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Email Address</span>
              <span className="text-sm font-bold text-slate-900">{member.email || 'N/A'}</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg">
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Marital Status & Occupation</span>
              <span className="text-sm font-bold text-slate-900">{member.maritalStatus} • {member.occupation}</span>
            </div>
          </div>
        )}

        {/* 3. Address */}
        {activeTab === 'address' && (
          <div className="space-y-4">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-xs font-bold text-slate-700 block mb-2">Complete Verified Address</span>
              <p className="text-sm text-slate-800 leading-relaxed">{member.address.fullAddress}</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 border rounded-lg">
                <span className="text-[10px] text-slate-400 block">House No</span>
                <span className="font-bold text-slate-800">{member.address.houseNo}</span>
              </div>
              <div className="p-3 border rounded-lg">
                <span className="text-[10px] text-slate-400 block">Area</span>
                <span className="font-bold text-slate-800">{member.address.area}</span>
              </div>
              <div className="p-3 border rounded-lg">
                <span className="text-[10px] text-slate-400 block">City / District</span>
                <span className="font-bold text-slate-800">{member.address.city}, {member.address.district}</span>
              </div>
              <div className="p-3 border rounded-lg">
                <span className="text-[10px] text-slate-400 block">PIN Code</span>
                <span className="font-bold text-slate-800">{member.address.pinCode}</span>
              </div>
            </div>
          </div>
        )}

        {/* 4. Family Details */}
        {activeTab === 'family' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Family Head Name</span>
              <span className="text-sm font-bold text-slate-900">{member.family.headName}</span>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Total Family Member Count</span>
              <span className="text-sm font-bold text-slate-900">{member.family.memberCount} Members</span>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Emergency Contact</span>
              <span className="text-sm font-bold text-slate-900">{member.family.emergencyContact}</span>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Contact Number</span>
              <span className="text-sm font-bold text-slate-900">{member.family.contactNumber}</span>
            </div>
          </div>
        )}

        {/* 5. Membership & 6. Subscription */}
        {(activeTab === 'membership' || activeTab === 'subscription') && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
                <span className="text-[10px] font-bold text-amber-800 uppercase block">Membership Tier</span>
                <span className="text-base font-black text-amber-950 mt-1 block">{member.membership.type} Plan</span>
                <span className="text-[11px] text-amber-700">Billing: {member.membership.planPeriod}</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] font-bold text-slate-500 uppercase block">Subscription Amount</span>
                <span className="text-base font-black text-slate-900 mt-1 block">{formatCurrency(member.membership.subscriptionAmount)}</span>
                <span className="text-[11px] text-slate-500">Per {member.membership.planPeriod.toLowerCase()} cycle</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] font-bold text-slate-500 uppercase block">Validity Expiry</span>
                <span className="text-base font-black text-[#C6973F] mt-1 block">{formatDate(member.membership.validityDate)}</span>
                <span className="text-[11px] text-emerald-700 font-semibold">Active In Good Standing</span>
              </div>
            </div>
          </div>
        )}

        {/* 7. Scheme Applications */}
        {activeTab === 'schemes' && (
          <div className="space-y-3">
            {memberApps.length === 0 ? (
              <p className="text-slate-500 py-4 text-center">No scheme applications recorded for this member.</p>
            ) : (
              memberApps.map((app) => (
                <div key={app.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-900 text-xs">{app.id}: {app.schemeName}</span>
                    <div className="text-[11px] text-slate-500">Beneficiary: {app.applicantName} • Date: {formatDate(app.applicationDate)}</div>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-slate-900 block">{formatCurrency(app.requestedAmount)}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">{app.status}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* 8. Assistance Requests */}
        {activeTab === 'assistance' && (
          <div className="space-y-3">
            {memberReqs.length === 0 ? (
              <p className="text-slate-500 py-4 text-center">No assistance requests on behalf of this member yet.</p>
            ) : (
              memberReqs.map((req) => (
                <div key={req.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-900 text-xs">{req.id}: {req.purpose}</span>
                    <div className="text-[11px] text-slate-500">Priority: {req.priority} • Need Date: {formatDate(req.needDate)}</div>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-slate-900 block">{formatCurrency(req.collectedAmount)} / {formatCurrency(req.requestedAmount)}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">{req.status}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* 9. Contributions */}
        {activeTab === 'contributions' && (
          <div className="space-y-3">
            {memberContributions.length === 0 ? (
              <p className="text-slate-500 py-4 text-center">No contributions made by this member yet.</p>
            ) : (
              memberContributions.map((c) => (
                <div key={c.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-900 text-xs">Assistance for {c.beneficiaryName} ({c.requestId})</span>
                    <div className="text-[11px] text-slate-500">{formatDate(c.date)} • Mode: {c.paymentMode} • Ref: {c.reference}</div>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-emerald-700 block">{formatCurrency(c.amount)}</span>
                    <span className="text-[10px] text-slate-400 font-mono">{c.receiptNo}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* 10. Payments */}
        {activeTab === 'payments' && (
          <div className="space-y-3">
            {memberPayments.length === 0 ? (
              <p className="text-slate-500 py-4 text-center">No payment entries in ledger.</p>
            ) : (
              memberPayments.map((p) => (
                <div key={p.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-900 text-xs">{p.type}</span>
                    <div className="text-[11px] text-slate-500">{formatDate(p.date)} • {p.mode} • Ref: {p.reference}</div>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-slate-900 block">{formatCurrency(p.amount)}</span>
                    <span className="text-[10px] font-bold text-emerald-700">{p.status}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* 11. Insurance */}
        {activeTab === 'insurance' && (
          <div className="space-y-3">
            {memberPolicies.length === 0 ? (
              <p className="text-slate-500 py-4 text-center">No insurance policy linked.</p>
            ) : (
              memberPolicies.map((pol) => (
                <div key={pol.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-900 text-xs">{pol.planName} ({pol.policyNumber})</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">{pol.status}</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-slate-200 text-[11px]">
                    <div><span className="text-slate-400 block">Coverage</span><span className="font-bold text-slate-800">{formatCurrency(pol.coverageAmount)}</span></div>
                    <div><span className="text-slate-400 block">Premium</span><span className="font-bold text-slate-800">{formatCurrency(pol.premiumAmount)}/mo</span></div>
                    <div><span className="text-slate-400 block">Nominee</span><span className="font-bold text-slate-800">{pol.nomineeName} ({pol.nomineeRelation})</span></div>
                    <div><span className="text-slate-400 block">Expiry</span><span className="font-bold text-slate-800">{formatDate(pol.expiryDate)}</span></div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* 12. Documents */}
        {activeTab === 'documents' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center space-y-2 flex flex-col justify-between">
              <div>
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto mb-1" />
                <span className="font-bold text-slate-800 block text-xs">Identity Document</span>
                <span className="text-[10px] text-slate-500 block">Aadhaar Card Verified</span>
              </div>
              <button
                onClick={() => openModal('view-document', { memberId: member.id, docType: 'identity' })}
                className="mt-2 w-full py-1.5 px-3 bg-[#17243B] hover:bg-slate-800 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Eye className="w-3.5 h-3.5 text-[#C6973F]" />
                <span>View Document</span>
              </button>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center space-y-2 flex flex-col justify-between">
              <div>
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto mb-1" />
                <span className="font-bold text-slate-800 block text-xs">Address Proof</span>
                <span className="text-[10px] text-slate-500 block">Electricity / Domicile Verified</span>
              </div>
              <button
                onClick={() => openModal('view-document', { memberId: member.id, docType: 'address' })}
                className="mt-2 w-full py-1.5 px-3 bg-[#17243B] hover:bg-slate-800 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Eye className="w-3.5 h-3.5 text-[#C6973F]" />
                <span>View Document</span>
              </button>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center space-y-2 flex flex-col justify-between">
              <div>
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto mb-1" />
                <span className="font-bold text-slate-800 block text-xs">Member Photograph</span>
                <span className="text-[10px] text-slate-500 block">Passport Photo Verified</span>
              </div>
              <button
                onClick={() => openModal('view-document', { memberId: member.id, docType: 'photo' })}
                className="mt-2 w-full py-1.5 px-3 bg-[#17243B] hover:bg-slate-800 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Eye className="w-3.5 h-3.5 text-[#C6973F]" />
                <span>View Photo</span>
              </button>
            </div>
          </div>
        )}

        {/* 13. Bonds & Receipts */}
        {activeTab === 'bonds' && (
          <div className="space-y-4">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-900 text-xs">Membership & Scheme Bond</span>
                <span className="text-[11px] text-slate-500 block">Bond No: {member.bonds?.[0]?.bondNo || 'BOND-2024-001'}</span>
              </div>
              <button
                onClick={() => openModal('view-bond', { memberId: member.id })}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#17243B] text-white rounded-lg font-bold"
              >
                <Download className="w-3.5 h-3.5 text-[#C6973F]" />
                <span>View & Download Bond</span>
              </button>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-900 text-xs">Official Registration Receipt</span>
                <span className="text-[11px] text-slate-500 block">Receipt No: {member.receipts?.[0]?.receiptNo || 'REC-REG-001'}</span>
              </div>
              <button
                onClick={() =>
                  openModal('view-receipt', {
                    receiptNo: member.receipts?.[0]?.receiptNo || 'REC-REG-001',
                    date: member.enrollmentDate,
                    memberId: member.id,
                    memberName: member.name,
                    purpose: 'Membership Registration & Subscription',
                    amount: (member.membership.registrationFee || 200) + (member.membership.subscriptionAmount || 500),
                    paymentMode: 'Cash',
                    refNo: 'CASH-REC',
                    collectedBy: member.agentName,
                  })
                }
                className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-700 text-white rounded-lg font-bold"
              >
                <ReceiptText className="w-3.5 h-3.5" />
                <span>View Receipt</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
