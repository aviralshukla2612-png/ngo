'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import {
  X,
  User,
  MapPin,
  FileBadge,
  ReceiptText,
  Phone,
  Calendar,
  Sparkles,
  ExternalLink,
  HandHeart,
  HandCoins,
  Landmark,
  CheckCircle2,
  Clock,
  Download,
  Scissors,
  Bike,
  Banknote,
  FileText,
  ShieldCheck,
  PackageCheck,
  Building2,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import { generateMembershipBondPDF, generatePaymentReceiptPDF, downloadPdf } from '@/lib/pdf-generator';

export const ViewDetailsModal: React.FC = () => {
  const router = useRouter();
  const {
    modal,
    closeModal,
    openModal,
    members,
    requests,
    applications,
    agents,
    settings,
    updateApplicationStatus,
  } = useApp();

  if (
    modal.type !== 'view-member' &&
    modal.type !== 'view-assistance' &&
    modal.type !== 'view-application' &&
    modal.type !== 'view-agent'
  ) {
    return null;
  }

  // === 1. MEMBER DETAILS MODAL ===
  if (modal.type === 'view-member') {
    const memberId = modal.data?.memberId || 'FM012345';
    const member = members.find((m) => m.id === memberId) || members[0];

    if (!member) return null;

    const handleOpenFullProfile = () => {
      closeModal();
      router.push(`/members/${member.id}`);
    };

    const handleDownloadBond = () => {
      const doc = generateMembershipBondPDF(member, settings);
      downloadPdf(doc, `Membership_Bond_${member.id}.pdf`);
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm">
        <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95">
          {/* Header */}
          <div className="px-6 py-4 bg-[#17243B] text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#C6973F] bg-slate-800 shrink-0">
                <img
                  src={member.photoUrl}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-white">{member.name}</h3>
                  <span className="font-mono text-xs text-[#C6973F] font-bold">
                    ({member.id})
                  </span>
                </div>
                <p className="text-[11px] text-slate-300">
                  {member.membership.type} Member • Enrolled on {formatDate(member.enrollmentDate)}
                </p>
              </div>
            </div>
            <button
              onClick={closeModal}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 space-y-4 overflow-y-auto text-xs bg-[#F8FAFC]">
            {/* Status & Plan Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Status</span>
                <span className="inline-block mt-0.5 text-xs font-bold text-emerald-700">
                  ● {member.membership.status}
                </span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Plan Period</span>
                <span className="text-xs font-bold text-slate-800 mt-0.5 block">
                  {member.membership.planPeriod} (₹{member.membership.subscriptionAmount})
                </span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Enrolled Agent</span>
                <span className="text-xs font-bold text-slate-800 mt-0.5 block truncate">
                  {member.agentName}
                </span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Total Contributed</span>
                <span className="text-xs font-black text-[#C6973F] mt-0.5 block">
                  {formatCurrency(member.totalPaid)}
                </span>
              </div>
            </div>

            {/* Personal & Contact Information */}
            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-2.5">
              <h4 className="font-bold text-slate-900 border-b border-slate-100 pb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#C6973F]" />
                <span>Personal & Family Details</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-slate-500">Father's Name:</span>
                  <span className="font-semibold text-slate-800">{member.fatherName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Mobile Number:</span>
                  <span className="font-mono font-bold text-slate-800">{member.mobile}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Gender / DOB:</span>
                  <span className="font-semibold text-slate-800">
                    {member.gender} • {formatDate(member.dob)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Occupation:</span>
                  <span className="font-semibold text-slate-800">{member.occupation}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Marital Status:</span>
                  <span className="font-semibold text-slate-800">{member.maritalStatus}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Emergency Contact:</span>
                  <span className="font-semibold text-slate-800">
                    {member.family.emergencyContact} ({member.family.contactNumber})
                  </span>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-1.5">
              <h4 className="font-bold text-slate-900 border-b border-slate-100 pb-1.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#C6973F]" />
                <span>Residential Address</span>
              </h4>
              <p className="text-slate-700 leading-relaxed font-medium">
                {member.address.fullAddress}
              </p>
              <div className="flex gap-4 text-[11px] text-slate-500 pt-1">
                <span>District: <strong>{member.address.district}</strong></span>
                <span>State: <strong>{member.address.state}</strong></span>
                <span>PIN: <strong className="font-mono">{member.address.pinCode}</strong></span>
              </div>
            </div>

            {/* Selected Schemes & Documents */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-2">
                <h4 className="font-bold text-slate-900 text-xs">Enrolled Schemes</h4>
                <div className="flex flex-wrap gap-1">
                  {member.membership.selectedSchemes.map((sch, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200 text-[10px] font-semibold"
                    >
                      {sch}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-2">
                <h4 className="font-bold text-slate-900 text-xs">Verified Documents</h4>
                <div className="flex flex-wrap gap-1.5 text-[10px]">
                  <span className={`px-2 py-0.5 rounded font-semibold ${member.documents.photo ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-slate-100 text-slate-400'}`}>
                    Photo {member.documents.photo ? '✓' : ''}
                  </span>
                  <span className={`px-2 py-0.5 rounded font-semibold ${member.documents.idProof ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-slate-100 text-slate-400'}`}>
                    ID Proof {member.documents.idProof ? '✓' : ''}
                  </span>
                  <span className={`px-2 py-0.5 rounded font-semibold ${member.documents.addressProof ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-slate-100 text-slate-400'}`}>
                    Address {member.documents.addressProof ? '✓' : ''}
                  </span>
                  {member.documents.other && (
                    <span className="px-2 py-0.5 rounded font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                      {member.documents.other} ✓
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="px-6 py-3.5 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadBond}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#17243B] text-white hover:bg-[#263B59] rounded-xl font-bold text-xs shadow-xs"
              >
                <FileBadge className="w-3.5 h-3.5 text-[#C6973F]" />
                <span>Download Bond PDF</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  openModal('view-receipt', {
                    receiptNo: member.receipts[0]?.receiptNo || 'REC-REG-01',
                    date: member.enrollmentDate,
                    memberId: member.id,
                    memberName: member.name,
                    scheme: member.membership.selectedSchemes[0] || 'Membership Registration',
                    purpose: 'Membership Registration & Subscription',
                    amount: member.receipts[0]?.amount || 500,
                    paymentMode: 'Cash / Agent Collection',
                    refNo: `REC-${member.id}`,
                    collectedBy: `${member.agentName} (${member.agentId})`,
                  })
                }
                className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-700 text-white hover:bg-emerald-800 rounded-xl font-bold text-xs shadow-xs"
              >
                <ReceiptText className="w-3.5 h-3.5" />
                <span>View Receipt</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleOpenFullProfile}
                className="flex items-center gap-1 px-3 py-1.5 bg-[#C6973F] hover:bg-[#b58632] text-white rounded-xl font-bold text-xs shadow-xs"
              >
                <span>Open Full 13-Tab Profile</span>
                <ExternalLink className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={closeModal}
                className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // === 2. ASSISTANCE REQUEST DETAILS MODAL ===
  if (modal.type === 'view-assistance') {
    const requestId = modal.data?.requestId || 'REQ-0142';
    const req = requests.find((r) => r.id === requestId) || requests[0];

    if (!req) return null;

    const remaining = Math.max(0, req.requestedAmount - req.collectedAmount);
    const percent = Math.min(
      100,
      Math.round((req.collectedAmount / req.requestedAmount) * 100)
    );

    const handleOpenFullRequest = () => {
      closeModal();
      router.push(`/assistance/${req.id}`);
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm">
        <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95">
          {/* Header */}
          <div className="px-6 py-4 bg-[#17243B] text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <HandHeart className="w-5 h-5 text-[#C6973F]" />
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-white">
                    Assistance Request: {req.id}
                  </h3>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-200 border border-amber-500/30">
                    {req.category}
                  </span>
                </div>
                <p className="text-[11px] text-slate-300">
                  Initiated for {req.memberName} ({req.memberId}) • Priority: {req.priority}
                </p>
              </div>
            </div>
            <button onClick={closeModal} className="p-1.5 text-slate-400 hover:text-white rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 space-y-4 overflow-y-auto text-xs bg-[#F8FAFC]">
            {/* Progress Bar & Amount Stats */}
            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Target Requirement</span>
                  <span className="text-base font-black text-slate-900">{formatCurrency(req.requestedAmount)}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Collected</span>
                  <span className="text-base font-black text-emerald-700">{formatCurrency(req.collectedAmount)}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Remaining</span>
                  <span className="text-base font-black text-amber-600">{formatCurrency(remaining)}</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-bold mb-1">
                  <span className="text-slate-600">Funding Progress</span>
                  <span className="text-emerald-700">{percent}% Complete</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all rounded-full ${
                      percent >= 100 ? 'bg-emerald-500' : 'bg-[#C6973F]'
                    }`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Purpose & Description */}
            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-1.5">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Purpose & Genuine Need</span>
              <div className="font-bold text-slate-900 text-sm">{req.purpose}</div>
              <p className="text-slate-600 leading-relaxed text-[11px] pt-1 border-t border-slate-100">
                {req.description}
              </p>
              <div className="flex gap-4 text-[11px] text-slate-500 pt-1">
                <span>Request Date: <strong>{formatDate(req.requestDate)}</strong></span>
                <span>Target Need Date: <strong>{formatDate(req.needDate)}</strong></span>
                <span>Current Status: <strong className="text-[#C6973F]">{req.status}</strong></span>
              </div>
            </div>

            {/* Community Contributions */}
            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-2">
              <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                <span className="text-xs font-bold text-slate-800">
                  Member & Community Contributions ({req.contributors.length})
                </span>
                <span className="text-[10px] text-slate-400">Total: {formatCurrency(req.collectedAmount)}</span>
              </div>

              {req.contributors.length === 0 ? (
                <p className="text-slate-400 text-center py-2">No contributions logged yet. Collection open.</p>
              ) : (
                <div className="divide-y divide-slate-100 max-h-36 overflow-y-auto">
                  {req.contributors.map((c) => (
                    <div key={c.id} className="py-2 flex items-center justify-between text-[11px]">
                      <div>
                        <span className="font-bold text-slate-800">{c.name}</span>
                        <div className="text-[10px] text-slate-400">
                          {c.memberId ? `Member ${c.memberId}` : 'Donor'} • {formatDate(c.date)}
                        </div>
                      </div>
                      <span className="font-mono font-bold text-emerald-700">{formatCurrency(c.amount)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Action Footer */}
          <div className="px-6 py-3.5 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2">
              {req.status === 'Collecting' && (
                <button
                  type="button"
                  onClick={() => openModal('add-fund', { requestId: req.id })}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-[#C6973F] hover:bg-[#b58632] text-white rounded-xl font-bold text-xs shadow-xs"
                >
                  <HandCoins className="w-3.5 h-3.5" />
                  <span>+ Add Contribution</span>
                </button>
              )}
              {(req.status === 'Fund Complete' || req.collectedAmount > req.disbursedAmount) && (
                <button
                  type="button"
                  onClick={() => openModal('disburse', { requestId: req.id })}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl font-bold text-xs shadow-xs"
                >
                  <Landmark className="w-3.5 h-3.5" />
                  <span>Disburse Fund</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleOpenFullRequest}
                className="flex items-center gap-1 px-3 py-1.5 bg-[#17243B] hover:bg-[#263B59] text-white rounded-xl font-bold text-xs"
              >
                <span>Full Ledger Page</span>
                <ExternalLink className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={closeModal}
                className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // === 3. SCHEME APPLICATION DETAILS MODAL ===
  if (modal.type === 'view-application') {
    const appId = modal.data?.applicationId || 'APP-1042';
    const app = applications.find((a) => a.id === appId) || applications[0];

    if (!app) return null;

    const isSewing = app.schemeSlug === 'marriage-sewing-machine';
    const isCycle = app.schemeSlug === 'disability-cycle';

    const handleDownloadReceipt = () => {
      const doc = generatePaymentReceiptPDF(
        {
          receiptNo: `REC-SCH-${app.id.replace('APP-', '')}`,
          date: app.applicationDate,
          memberId: app.memberId,
          memberName: app.memberName,
          scheme: app.schemeName,
          purpose: isSewing
            ? `Sewing Machine Kit Sanction: ${app.details?.machineModel || 'Heavy Duty'}`
            : isCycle
            ? `Mobility Cycle Sanction: ${app.details?.cycleType || 'Hand-Propelled'}`
            : `${app.schemeName} Sanctioned Benefit`,
          amount: app.approvedAmount || app.requestedAmount,
          paymentMode: isSewing || isCycle ? 'In-Kind Welfare Distribution' : 'Bank Transfer / Welfare Pool',
          refNo: `SANCTION-${app.id}`,
          collectedBy: 'Super Admin',
        },
        settings
      );
      downloadPdf(doc, `Sanction_Voucher_${app.id}.pdf`);
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm">
        <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95">
          {/* Header */}
          <div className="px-6 py-4 bg-[#17243B] text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <FileBadge className="w-5 h-5 text-[#C6973F]" />
              <div>
                <h3 className="text-sm font-bold">Application Details: {app.id}</h3>
                <p className="text-[11px] text-slate-300">{app.schemeName}</p>
              </div>
            </div>
            <button onClick={closeModal} className="p-1.5 text-slate-400 hover:text-white rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 space-y-4 overflow-y-auto text-xs bg-[#F8FAFC]">
            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-2.5">
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Member:</span>
                <span className="font-bold text-slate-800">{app.memberName} ({app.memberId})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Beneficiary / Applicant:</span>
                <span className="font-semibold text-slate-800">{app.applicantName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Application Date:</span>
                <span className="font-semibold text-slate-800">{formatDate(app.applicationDate)}</span>
              </div>

              {/* In-Kind Details */}
              {isSewing ? (
                <div className="pt-2 border-t border-slate-100 space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Allocated Sewing Machine:</span>
                    <span className="font-bold text-slate-900">{app.details?.machineModel || 'Heavy Duty Tailor Model'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Brand / Make:</span>
                    <span className="font-semibold text-[#C6973F]">{app.details?.brand || 'Usha Stitch Master Deluxe'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Subsidized Asset Value:</span>
                    <span className="font-bold text-slate-900">₹15,000 (100% In-Kind Grant)</span>
                  </div>
                </div>
              ) : isCycle ? (
                <div className="pt-2 border-t border-slate-100 space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Allocated Mobility Unit:</span>
                    <span className="font-bold text-emerald-800">{app.details?.cycleType || 'Hand-Propelled Tricycle'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Disability Evaluation:</span>
                    <span className="font-semibold text-slate-800">{app.details?.disabilityPercentage || '60% Locomotor'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">UDID Card Number:</span>
                    <span className="font-mono font-bold text-slate-900">{app.details?.certificateNo || 'RJ-JAI-UDID-2024'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Equipment Grant Value:</span>
                    <span className="font-bold text-emerald-800">₹18,500 (100% Mobility Aid)</span>
                  </div>
                </div>
              ) : (
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Requested Benefit:</span>
                  <span className="font-bold text-slate-800">{formatCurrency(app.requestedAmount)}</span>
                </div>
              )}

              <div className="flex justify-between pt-1 border-t border-slate-100">
                <span className="text-slate-500 font-medium">Current Status:</span>
                <span className="font-bold text-[#C6973F]">{app.status}</span>
              </div>

              {app.documents && app.documents.length > 0 && (
                <div className="pt-2 border-t border-slate-100">
                  <span className="text-slate-500 font-medium block mb-1">Attached Documents:</span>
                  <div className="flex flex-wrap gap-1">
                    {app.documents.map((doc, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-semibold">
                        {doc}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {app.remarks && (
                <div className="pt-2 border-t border-slate-100 text-slate-600">
                  <span className="font-medium text-slate-500">Remarks: </span>
                  {app.remarks}
                </div>
              )}
            </div>

            {/* Status Management Buttons */}
            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-2">
              <span className="font-bold text-slate-700 block text-xs">Update Application Status:</span>
              <div className="flex flex-wrap gap-2">
                {['Pending', 'Collecting', 'Approved', 'Disbursed', 'Rejected'].map((st) => (
                  <button
                    key={st}
                    onClick={() => updateApplicationStatus(app.id, st as any, app.requestedAmount)}
                    className={`px-3 py-1.5 rounded-xl font-bold text-xs border transition-all ${
                      app.status === st
                        ? 'bg-[#17243B] text-white border-[#17243B] shadow-xs'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    Set {st}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="px-6 py-3.5 bg-white border-t border-slate-200 flex items-center justify-between gap-2 shrink-0">
            <button
              onClick={handleDownloadReceipt}
              className="flex items-center gap-1.5 px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl font-bold text-xs shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Sanction Voucher PDF</span>
            </button>
            <button
              onClick={closeModal}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold text-xs"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  // === 4. AGENT DETAILS MODAL ===
  if (modal.type === 'view-agent') {
    const agentId = modal.data?.agentId || 'AGT-101';
    const agent = agents.find((a) => a.id === agentId) || agents[0];

    if (!agent) return null;

    const enrolledMembers = members.filter((m) => m.agentId === agent.id);

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm">
        <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95">
          <div className="px-6 py-4 bg-[#17243B] text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Building2 className="w-5 h-5 text-[#C6973F]" />
              <div>
                <h3 className="text-base font-bold text-white">{agent.name}</h3>
                <p className="text-[11px] text-slate-300">
                  Field Agent ID: {agent.id} • Assigned Area: {agent.assignedArea}
                </p>
              </div>
            </div>
            <button onClick={closeModal} className="p-1.5 text-slate-400 hover:text-white rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 space-y-4 overflow-y-auto text-xs bg-[#F8FAFC]">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Enrollments</span>
                <span className="text-sm font-black text-slate-900 mt-0.5 block">{agent.totalEnrollments}</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Collections</span>
                <span className="text-sm font-black text-slate-900 mt-0.5 block">{formatCurrency(agent.totalCollections)}</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Commission</span>
                <span className="text-sm font-black text-emerald-700 mt-0.5 block">{formatCurrency(agent.commissionEarned)}</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Outstanding</span>
                <span className="text-sm font-black text-amber-700 mt-0.5 block">{formatCurrency(agent.outstandingCommission)}</span>
              </div>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-2">
              <span className="font-bold text-slate-800 block text-xs">Agent Information</span>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-slate-500">Mobile:</span>
                  <span className="font-mono font-bold text-slate-800">{agent.mobile}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Commission Rate:</span>
                  <span className="font-bold text-slate-800">{agent.commissionRate}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Joining Date:</span>
                  <span className="font-semibold text-slate-800">{formatDate(agent.joiningDate)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Active Status:</span>
                  <span className="font-bold text-emerald-700">● {agent.status}</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-2">
              <div className="flex items-center justify-between border-b border-slate-100 pb-1">
                <span className="font-bold text-slate-800 text-xs">Recent Enrolled Members ({enrolledMembers.length})</span>
              </div>
              <div className="divide-y divide-slate-100 max-h-36 overflow-y-auto">
                {enrolledMembers.slice(0, 5).map((m) => (
                  <div key={m.id} className="py-1.5 flex items-center justify-between text-[11px]">
                    <span className="font-bold text-slate-800">{m.name}</span>
                    <span className="font-mono text-slate-400">({m.id})</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="px-6 py-3.5 bg-white border-t border-slate-200 flex items-center justify-between gap-2 shrink-0">
            <button
              onClick={() => {
                closeModal();
                router.push('/agents/commissions');
              }}
              className="px-4 py-2 bg-[#C6973F] hover:bg-[#b58632] text-white rounded-xl font-bold text-xs"
            >
              Pay Commission Payout
            </button>
            <button
              onClick={closeModal}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold text-xs"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
};
