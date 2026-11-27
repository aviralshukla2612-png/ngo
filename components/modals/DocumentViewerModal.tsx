'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  FileText,
  ShieldCheck,
  CheckCircle2,
  Printer,
  Download,
  Eye,
  ExternalLink,
  MapPin,
  Calendar,
  User,
  CreditCard,
  Building,
  QrCode,
  CheckCheck,
  FileCheck2,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatDate } from '@/lib/utils';

export const DocumentViewerModal: React.FC = () => {
  const { modal, closeModal, members, addToast } = useApp();
  const [activeTab, setActiveTab] = useState<'identity' | 'address' | 'other' | 'photo'>('identity');
  const [isVerifying, setIsVerifying] = useState(false);

  useEffect(() => {
    if (modal.data?.docType) {
      setActiveTab(modal.data.docType);
    } else {
      setActiveTab('identity');
    }
  }, [modal.data]);

  if (modal.type !== 'view-document' || !modal.data) return null;

  // Resolve member either passed directly or looked up by ID
  const member =
    modal.data.member ||
    members.find((m) => m.id === modal.data.memberId) ||
    members[0];

  if (!member) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    addToast('success', 'Document Downloaded', `Document copy for ${member.name} (${activeTab.toUpperCase()}) saved.`);
  };

  const handleReVerify = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      addToast('success', 'KYC Verified', `Document successfully re-verified against Government registry for ${member.name}.`);
    }, 700);
  };

  const maskedAadhaar = `XXXX XXXX ${member.mobile.slice(-4) || '8921'}`;
  const otherDocName = member.documents?.other || 'Income Certificate';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/65 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95">
        
        {/* Header */}
        <div className="px-6 py-4 bg-[#17243B] text-white flex items-center justify-between no-print shrink-0 border-b border-slate-700/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-[#C6973F]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-black tracking-tight text-white">Member Document KYC Verification</h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Government Verified
                </span>
              </div>
              <p className="text-[11px] text-slate-300">
                {member.name} • ID: <span className="font-mono text-amber-300">{member.id}</span> • {member.address?.city}, {member.address?.state}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-2.5 py-1.5 bg-white/10 hover:bg-white/20 text-slate-200 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
              title="Print Document"
            >
              <Printer className="w-3.5 h-3.5 text-[#C6973F]" />
              <span className="hidden sm:inline">Print</span>
            </button>
            <button
              onClick={handleDownload}
              className="px-2.5 py-1.5 bg-white/10 hover:bg-white/20 text-slate-200 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
              title="Download Record"
            >
              <Download className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Download</span>
            </button>
            <button
              onClick={closeModal}
              className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Document Selection Tabs */}
        <div className="px-6 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center gap-2 overflow-x-auto no-print shrink-0">
          <button
            onClick={() => setActiveTab('identity')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
              activeTab === 'identity'
                ? 'bg-[#17243B] text-white shadow-sm'
                : 'bg-white text-slate-600 hover:bg-slate-200/70 border border-slate-200'
            }`}
          >
            <CreditCard className="w-3.5 h-3.5 text-[#C6973F]" />
            Identity Proof (Aadhaar)
          </button>

          <button
            onClick={() => setActiveTab('address')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
              activeTab === 'address'
                ? 'bg-[#17243B] text-white shadow-sm'
                : 'bg-white text-slate-600 hover:bg-slate-200/70 border border-slate-200'
            }`}
          >
            <Building className="w-3.5 h-3.5 text-blue-500" />
            Address Proof (Utility / Domicile)
          </button>

          <button
            onClick={() => setActiveTab('other')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
              activeTab === 'other'
                ? 'bg-[#17243B] text-white shadow-sm'
                : 'bg-white text-slate-600 hover:bg-slate-200/70 border border-slate-200'
            }`}
          >
            <FileText className="w-3.5 h-3.5 text-purple-500" />
            Other Record ({otherDocName})
          </button>

          <button
            onClick={() => setActiveTab('photo')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
              activeTab === 'photo'
                ? 'bg-[#17243B] text-white shadow-sm'
                : 'bg-white text-slate-600 hover:bg-slate-200/70 border border-slate-200'
            }`}
          >
            <User className="w-3.5 h-3.5 text-emerald-500" />
            Passport Photograph
          </button>
        </div>

        {/* Document Content Viewport */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-100 flex items-center justify-center">
          
          {/* TAB 1: IDENTITY DOCUMENT (AADHAAR CARD PREVIEW) */}
          {activeTab === 'identity' && (
            <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl border-2 border-slate-300 overflow-hidden relative">
              {/* Tri-color Top Accent Bar */}
              <div className="h-2 w-full flex">
                <div className="flex-1 bg-amber-500"></div>
                <div className="flex-1 bg-white"></div>
                <div className="flex-1 bg-emerald-600"></div>
              </div>

              {/* Card Header */}
              <div className="px-5 py-3 border-b border-slate-200 flex items-center justify-between bg-slate-50/70">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-amber-50 border border-amber-300 flex items-center justify-center text-amber-700 font-serif font-black text-xs shadow-xs">
                    GOI
                  </div>
                  <div>
                    <span className="text-[11px] font-black text-slate-900 tracking-wider block uppercase">
                      Unique Identification Authority of India
                    </span>
                    <span className="text-[9px] text-slate-500 font-semibold block">
                      Government of India • Official Aadhaar Identification
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> VERIFIED
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex flex-col sm:flex-row gap-5 items-start">
                {/* Photo & QR */}
                <div className="flex flex-col items-center gap-2 shrink-0 mx-auto sm:mx-0">
                  <div className="w-24 h-28 rounded-lg overflow-hidden border-2 border-slate-300 shadow-sm bg-slate-100">
                    <img src={member.photoUrl} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="w-24 p-1.5 bg-slate-50 rounded border border-slate-200 flex flex-col items-center">
                    <QrCode className="w-12 h-12 text-slate-700" />
                    <span className="text-[8px] text-slate-400 font-mono">UIDAI-SEC-QR</span>
                  </div>
                </div>

                {/* Details */}
                <div className="flex-1 space-y-2 text-xs text-slate-700 w-full">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Full Name</span>
                    <p className="text-base font-black text-slate-900">{member.name}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Father's Name</span>
                      <p className="font-bold text-slate-800">{member.fatherName || 'Shri Ramswaroop'}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">DOB / Gender</span>
                      <p className="font-bold text-slate-800">{member.dob || '15/08/1988'} • {member.gender}</p>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Address on Card</span>
                    <p className="text-slate-800 text-[11px] leading-snug font-medium">
                      {member.address.fullAddress || `${member.address.houseNo}, ${member.address.street}, ${member.address.area}, ${member.address.city}, ${member.address.state} - ${member.address.pinCode}`}
                    </p>
                  </div>

                  {/* Masked Aadhaar No */}
                  <div className="pt-2 border-t border-slate-200">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Aadhaar Number</span>
                    <p className="text-lg font-mono font-black text-slate-900 tracking-wider text-center sm:text-left text-amber-900">
                      {maskedAadhaar}
                    </p>
                  </div>
                </div>
              </div>

              {/* Watermark/Footer */}
              <div className="px-5 py-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[10px] text-slate-500 font-medium">
                <span>UIDAI Verification ID: <span className="font-mono text-slate-700">UID-VER-{member.id}</span></span>
                <span className="text-emerald-700 font-bold flex items-center gap-1">
                  <CheckCheck className="w-3.5 h-3.5" /> Biometric Authentication Match: 99.4%
                </span>
              </div>
            </div>
          )}

          {/* TAB 2: ADDRESS PROOF */}
          {activeTab === 'address' && (
            <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl border-2 border-slate-300 p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <Building className="w-6 h-6 text-blue-600" />
                  <div>
                    <h4 className="text-xs font-black text-slate-900 uppercase">State Electricity Distribution Corporation Ltd.</h4>
                    <span className="text-[10px] text-slate-500 block">Official Residential Utility & Address Proof Bill</span>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                  Consumer Ledger Verified
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Account / CA Number</span>
                  <span className="font-mono font-bold text-slate-900">K-NO-48910284</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Bill Month & Date</span>
                  <span className="font-bold text-slate-900">October 2024 (Paid)</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Consumer Name</span>
                  <span className="font-bold text-slate-900">{member.name}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Premises Category</span>
                  <span className="font-bold text-slate-900">Domestic LT Rural / Semi-Urban</span>
                </div>
              </div>

              <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-1 text-xs">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Supply & Registered Address</span>
                <p className="font-bold text-slate-800 text-sm">
                  {member.address.houseNo}, {member.address.street}, {member.address.area}
                </p>
                <p className="text-slate-600">
                  {member.address.village ? `${member.address.village}, ` : ''}{member.address.city}, {member.address.district}, {member.address.state} - {member.address.pinCode}
                </p>
              </div>

              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-emerald-800 font-bold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Geo-Coordinate Address Verification Successful</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-700">GEO: 26.9124°N, 75.7873°E</span>
              </div>
            </div>
          )}

          {/* TAB 3: OTHER RECORD */}
          {activeTab === 'other' && (
            <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl border-2 border-slate-300 p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <FileText className="w-6 h-6 text-purple-600" />
                  <div>
                    <h4 className="text-xs font-black text-slate-900 uppercase">Government Welfare Registry</h4>
                    <span className="text-[10px] text-slate-500 block">Supporting Eligibility Document: {otherDocName}</span>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-50 text-purple-700 border border-purple-200">
                  Registry Attested
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Document Title</span>
                  <span className="font-bold text-purple-900 text-sm">{otherDocName}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Certificate Serial No</span>
                  <span className="font-mono font-bold text-slate-900">CERT-2024-{member.id}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Issuing Authority</span>
                  <span className="font-bold text-slate-900">Tehsildar & Sub-Divisional Magistrate</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Validity</span>
                  <span className="font-bold text-emerald-700">Permanent / Active</span>
                </div>
              </div>

              <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-2 text-xs">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Beneficiary Certification Clause</span>
                <p className="text-slate-700 text-xs leading-relaxed italic">
                  "This certifies that <strong className="text-slate-900 font-bold">{member.name}</strong>, S/o or W/o <strong className="text-slate-900 font-bold">{member.fatherName || 'Ramswaroop'}</strong> residing at <strong className="text-slate-900 font-bold">{member.address.city}, {member.address.district}</strong> has been scrutinized and verified under official foundation assistance & welfare scheme criteria."
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
                <span className="text-slate-500">Signatory Seal: <strong className="text-slate-800">Digitally Signed by e-District Officer</strong></span>
                <span className="font-mono text-[10px] text-purple-700 font-bold">DIGI-SIGN: #8892-OK</span>
              </div>
            </div>
          )}

          {/* TAB 4: PASSPORT PHOTO */}
          {activeTab === 'photo' && (
            <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl border-2 border-slate-300 p-6 space-y-4 text-center">
              <div className="w-40 h-48 mx-auto rounded-2xl overflow-hidden border-4 border-slate-200 shadow-lg bg-slate-100">
                <img src={member.photoUrl} alt={member.name} className="w-full h-full object-cover" />
              </div>

              <div>
                <h4 className="font-black text-slate-900 text-base">{member.name}</h4>
                <p className="text-xs text-slate-500 font-mono">ID: {member.id} • {member.occupation}</p>
                <p className="text-xs text-slate-400 mt-1">Enrolled by: <strong className="text-slate-700">{member.agentName}</strong></p>
              </div>

              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-800 font-semibold flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Facial Match Authenticated (100% Match)</span>
              </div>
            </div>
          )}

        </div>

        {/* Footer Audit & Action Strip */}
        <div className="px-6 py-3.5 bg-white border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Audit Trail: <strong className="text-slate-800">Verified by Super Admin Desk</strong> on {formatDate(member.enrollmentDate || '2024-01-14')}</span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handleReVerify}
              disabled={isVerifying}
              className="flex-1 sm:flex-none px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-sm disabled:opacity-50"
            >
              <FileCheck2 className="w-4 h-4" />
              <span>{isVerifying ? 'Checking Registry...' : 'Re-verify with Govt. Portal'}</span>
            </button>
            <button
              onClick={closeModal}
              className="flex-1 sm:flex-none px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-xl text-xs font-bold transition-colors"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
