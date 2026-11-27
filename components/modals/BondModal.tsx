'use client';

import React from 'react';
import { X, Download, Printer, FileBadge, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { generateMembershipBondPDF, downloadPdf } from '@/lib/pdf-generator';
import { formatDate } from '@/lib/utils';

export const BondModal: React.FC = () => {
  const { modal, closeModal, settings, members } = useApp();

  if (modal.type !== 'view-bond' || !modal.data) return null;

  const data = modal.data;
  const memberId = data.memberId || 'FM012345';
  const member = members.find((m) => m.id === memberId) || members[0];

  const handleDownload = () => {
    if (!member) return;
    const doc = generateMembershipBondPDF(member, settings);
    downloadPdf(doc, `Membership_Bond_${member.id}.pdf`);
  };

  const handlePrint = () => {
    window.print();
  };

  const bondNo = member?.bonds?.[0]?.bondNo || `BOND-2024-${member?.id || '001'}`;
  const schemes = member?.membership.selectedSchemes || ['General Marriage Application', 'Insurance Bima Application'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[94vh] animate-in zoom-in-95">
        {/* Top Action Bar */}
        <div className="px-6 py-3.5 bg-[#17243B] text-white flex items-center justify-between no-print shrink-0">
          <div className="flex items-center gap-2">
            <FileBadge className="w-4 h-4 text-[#C6973F]" />
            <span className="text-xs font-bold">
              Membership & Welfare Scheme Bond • Official Preview
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded transition-colors"
              title="Print Bond"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#C6973F] hover:bg-[#b58632] text-white text-xs font-bold rounded-lg transition-colors shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>
            <button
              onClick={closeModal}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Bond Document Container - Exact Match to Downloaded PDF Certificate Design */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-[#EEF2F6]">
          {/* Double Gold Decorative Certificate Frame */}
          <div className="bg-white rounded-lg border-[3px] border-[#C6973F] p-1.5 shadow-lg relative max-w-2xl mx-auto">
            <div className="border border-[#17243B] p-5 sm:p-7 relative overflow-hidden bg-white">
              {/* Diagonal Watermark matching PDF */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.06] select-none">
                <span className="text-6xl sm:text-7xl font-black rotate-[-35deg] text-slate-900 tracking-widest">
                  DEMO PROTOTYPE
                </span>
              </div>

              {/* 1. Deep Navy Header Block (Exact match to PDF Screenshot) */}
              <div className="bg-[#17243B] text-white text-center py-4 px-3 rounded-xs space-y-1 relative z-10 shadow-sm">
                <h1 className="text-lg sm:text-xl font-black tracking-wide uppercase text-white font-serif">
                  {settings.orgName}
                </h1>
                <p className="text-xs font-semibold text-[#C6973F]">
                  {settings.tagline}
                </p>
                <div className="text-[10px] text-slate-300 font-normal pt-1 border-t border-slate-700/60 mt-1.5 flex flex-wrap items-center justify-center gap-x-2">
                  <span>Reg. No: <strong>{settings.regNumber}</strong></span>
                  <span>|</span>
                  <span>PAN: <strong>{settings.panNumber}</strong></span>
                  <span>|</span>
                  <span>Contact: <strong>{settings.contactNumber}</strong></span>
                </div>
              </div>

              {/* 2. Gold Certificate Title Ribbon */}
              <div className="mt-3 bg-[#C6973F] text-white text-center py-1.5 px-4 rounded-xs shadow-xs relative z-10">
                <span className="text-xs sm:text-sm font-bold tracking-widest uppercase">
                  MEMBERSHIP & WELFARE SCHEME BOND
                </span>
              </div>

              {/* 3. Certificate Reference Row */}
              <div className="mt-4 flex items-center justify-between text-xs text-slate-800 font-bold border-b border-slate-200 pb-2 relative z-10">
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-500 font-medium">Bond No:</span>
                  <span className="font-mono text-slate-900">{bondNo}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-500 font-medium">Date of Issue:</span>
                  <span className="font-semibold text-slate-900">
                    {formatDate(member?.enrollmentDate || '2023-12-10')}
                  </span>
                </div>
              </div>

              {/* 4. Member ID Green Badge & Enrollment Area */}
              <div className="mt-3 flex items-center justify-between relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#E8F5EE] border border-emerald-300 text-emerald-800 text-xs font-black font-mono tracking-wide">
                  <span>MEMBER ID: {member?.id || 'MB102348'}</span>
                </div>
                <span className="text-[11px] text-slate-500 font-medium">
                  Enrollment Area: <strong className="text-slate-700">{member?.enrollmentArea || 'Jhotwara & Kalwar Road'}</strong>
                </span>
              </div>

              {/* 5. Member Particulars 2-Column Table Box */}
              <div className="mt-3.5 bg-[#F6F7FA] border border-slate-200 rounded-sm p-4 relative z-10 text-xs text-slate-800">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                  <div className="flex justify-between border-b border-slate-200/70 pb-1">
                    <span className="text-slate-500 font-medium">Member Full Name:</span>
                    <strong className="text-slate-900">{member?.name || 'Kavita Joshi'}</strong>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/70 pb-1">
                    <span className="text-slate-500 font-medium">Gender / DOB:</span>
                    <span className="font-semibold text-slate-800">
                      {member?.gender || 'Female'} / {formatDate(member?.dob || '1990-11-18')}
                    </span>
                  </div>

                  <div className="flex justify-between border-b border-slate-200/70 pb-1">
                    <span className="text-slate-500 font-medium">Father's Name:</span>
                    <span className="font-semibold text-slate-800">{member?.fatherName || 'Damodar Joshi'}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/70 pb-1">
                    <span className="text-slate-500 font-medium">Mobile Number:</span>
                    <span className="font-mono font-bold text-slate-900">{member?.mobile || '96721 33445'}</span>
                  </div>

                  <div className="flex justify-between border-b border-slate-200/70 pb-1">
                    <span className="text-slate-500 font-medium">Spouse / Head Name:</span>
                    <span className="font-semibold text-slate-800">{member?.family.headName || 'Deepak Joshi'}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/70 pb-1">
                    <span className="text-slate-500 font-medium">Occupation:</span>
                    <span className="font-semibold text-slate-800">{member?.occupation || 'Primary School Teacher'}</span>
                  </div>

                  <div className="sm:col-span-2 flex justify-between border-b border-slate-200/70 pb-1">
                    <span className="text-slate-500 font-medium">Residential Address:</span>
                    <span className="font-semibold text-slate-800 text-right max-w-sm truncate">
                      {member?.address.fullAddress || '201, Laxmi Nagar, Jhotwara, Jaipur - 302012'}
                    </span>
                  </div>

                  <div className="flex justify-between pt-0.5">
                    <span className="text-slate-500 font-medium">Assigned Agent:</span>
                    <span className="font-bold text-slate-800">
                      {member?.agentName || 'Anita Devi Verma'} ({member?.agentId || 'AGT-104'})
                    </span>
                  </div>
                  <div className="flex justify-between pt-0.5">
                    <span className="text-slate-500 font-medium">Membership Tier:</span>
                    <span className="font-bold text-[#C6973F]">
                      {member?.membership.type || 'Gold'} Plan ({member?.membership.planPeriod || 'Yearly'})
                    </span>
                  </div>
                </div>
              </div>

              {/* 6. Enrolled Welfare Schemes & Benefit Entitlements Box */}
              <div className="mt-4 relative z-10">
                <h4 className="text-[11px] font-bold text-slate-900 uppercase tracking-wider mb-1.5">
                  ENROLLED WELFARE SCHEMES & BENEFIT ENTITLEMENTS
                </h4>
                <div className="bg-white border border-slate-200 rounded-sm divide-y divide-slate-100">
                  {schemes.map((sch, idx) => (
                    <div key={idx} className="p-2.5 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#C6973F]" />
                        <span className="font-semibold text-slate-800">{sch}</span>
                      </div>
                      <span className="text-[11px] font-black text-emerald-700 tracking-wider">
                        COVERED
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 7. Terms of Benefit & Community Covenant */}
              <div className="mt-4 pt-3 border-t border-slate-200 text-[10px] text-slate-500 space-y-1 relative z-10">
                <h5 className="font-bold text-slate-800 uppercase tracking-wide">
                  TERMS OF BENEFIT & COMMUNITY COVENANT:
                </h5>
                <p>1. This bond certifies official non-profit beneficiary membership in the Foundation Welfare Support System.</p>
                <p>2. Benefits are disbursed pursuant to verified socio-economic eligibility criteria and community corpus availability.</p>
                <p>3. Regular payment of monthly/yearly contribution ensures uninterrupted active status and emergency assistance coverage.</p>
                <p className="font-semibold text-slate-600">
                  4. DEMO NOTICE: This document is generated for demonstration and evaluation purposes and does not represent an external statutory financial product.
                </p>
              </div>

              {/* 8. Seals and Official Signatures (Exact Match to PDF) */}
              <div className="mt-6 pt-4 border-t border-slate-200 flex items-end justify-between relative z-10">
                {/* Official Circular Gold Seal */}
                <div className="w-24 h-24 rounded-full border-2 border-[#C6973F] p-1 flex items-center justify-center shrink-0">
                  <div className="w-full h-full rounded-full border border-dashed border-[#C6973F] flex flex-col items-center justify-center text-center p-1">
                    <span className="text-[7px] font-black text-[#C6973F] uppercase tracking-tighter leading-tight">
                      FOUNDATION
                    </span>
                    <span className="text-[7px] font-black text-[#C6973F] uppercase tracking-tighter leading-tight">
                      MANAGEMENT
                    </span>
                    <span className="text-[6px] font-bold text-[#17243B] uppercase mt-0.5">
                      OFFICIAL SEAL
                    </span>
                    <span className="text-[6px] font-bold text-[#C6973F]">* DEMO *</span>
                  </div>
                </div>

                {/* Member Signature Area */}
                <div className="text-center pb-2">
                  <div className="w-28 h-6 border-b border-slate-300 mx-auto" />
                  <span className="text-[9px] text-slate-400 block mt-1">Signature of Member</span>
                </div>

                {/* Authorized Signatory */}
                <div className="text-center pb-1">
                  <div className="font-serif italic text-base text-slate-900 font-bold mb-0.5">
                    {settings.authorizedSignatory || 'Suresh Chandra Sharma'}
                  </div>
                  <div className="w-36 h-0.5 bg-slate-300 mx-auto" />
                  <span className="text-[9px] text-slate-500 uppercase font-bold block mt-1">
                    {settings.signatoryDesignation || 'Chief Managing Trustee'}
                  </span>
                  <span className="text-[8px] text-slate-400 uppercase tracking-widest block">
                    Authorized Signatory
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
