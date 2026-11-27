'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PageHeader } from './PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import {
  IndividualDocumentUpload,
  defaultDocumentsState,
  DocumentsState,
} from './IndividualDocumentUpload';
import {
  Search,
  PlusCircle,
  Eye,
  CheckCircle2,
  Clock,
  FileBadge,
  ReceiptText,
  FileText,
  ShieldAlert,
  ChevronDown,
  X,
  Download,
  AlertCircle,
  Scissors,
  Bike,
  Sparkles,
  Check,
  MapPin,
  ShieldCheck,
  PackageCheck,
  Banknote,
  Gift,
  Image as ImageIcon,
  Home,
  Upload,
  Paperclip,
  Trash2,
  HeartHandshake,
  CreditCard,
} from 'lucide-react';
import { generatePaymentReceiptPDF, downloadPdf } from '@/lib/pdf-generator';

interface SchemePageTemplateProps {
  slug: string;
  schemeName: string;
  category: string;
  shortDesc: string;
  maxBenefit: string;
  eligibility: string;
  documents: string[];
}

export const SchemePageTemplate: React.FC<SchemePageTemplateProps> = ({
  slug,
  schemeName,
  category,
  shortDesc,
  maxBenefit,
  eligibility,
  documents,
}) => {
  const { applications, addSchemeApplication, updateApplicationStatus, members, settings, openModal } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedApp, setSelectedApp] = useState<any>(null);

  // Scheme Type Classifiers
  const isSewingMachine = slug === 'marriage-sewing-machine';
  const isCycle = slug === 'disability-cycle';
  const isBalikaLoan = slug === 'balika-loan';
  const isCashShagun = slug === 'marriage-congratulations' || slug === 'mayra-congratulations';

  // Standard Form State
  const [formMemberId, setFormMemberId] = useState(members[0]?.id || 'FM012345');
  const [formApplicantName, setFormApplicantName] = useState('Pooja Devi (Daughter)');
  const [formAmount, setFormAmount] = useState(
    isSewingMachine ? 15000 : isCycle ? 18500 : isBalikaLoan ? 75000 : 50000
  );
  const [formRemarks, setFormRemarks] = useState('Ground verification conducted by area agent.');

  // Sewing Machine Specific Options
  const [sewingModel, setSewingModel] = useState('Heavy Duty Tailoring Machine (with Cast Iron Stand & Table)');
  const [sewingBrand, setSewingBrand] = useState('Usha Stitch Master Deluxe (IS:14737 Certified)');
  const [sewingAccessories, setSewingAccessories] = useState<string[]>([
    'Heavy Duty Cast Iron Stand & Wooden Table',
    'High-Torque Electric Motor & Foot Pedal (220V)',
    'Professional Tailoring Scissors & Needle Tool Kit',
    'Bobbin Set & Machine Lubrication Kit',
  ]);
  const [distributionCenter, setDistributionCenter] = useState('Jaipur Central Welfare Camp - Stall #3');

  // Disability Cycle Specific Options
  const [cycleModel, setCycleModel] = useState('Adult Hand-Propelled Tricycle (Dual Lever Chain Drive - ALIMCO Spec)');
  const [cycleBrand, setCycleBrand] = useState('ALIMCO Standard Certified (Govt. of India Quality)');
  const [disabilityType, setDisabilityType] = useState('Locomotor Disability (Lower Limb / Polio / Amputation)');
  const [disabilityPercent, setDisabilityPercent] = useState('60% Locomotor Disability');
  const [udidNumber, setUdidNumber] = useState('RJ-JAI-UDID-2024-8841');
  const [cycleAccessories, setCycleAccessories] = useState<string[]>([
    'Contoured Padded High-Backrest Cushion Support',
    'Hand-Lever Dual Wheel Drum Braking System',
    'All-Terrain Rubber Tires with Night Reflectors',
    'Sunshade Canopy & Safety Orange Warning Flag',
  ]);

  // Balika Loan Specific Options
  const [loanPurpose, setLoanPurpose] = useState('Vocational Tailoring & Boutique Setup Training');
  const [loanTenure, setLoanTenure] = useState('24 Months (Zero Interest)');

  // Individual Document Uploads State (Photo, ID Proof, Address Proof, Other)
  const [docFiles, setDocFiles] = useState<DocumentsState>(defaultDocumentsState);

  const schemeApps = applications.filter(
    (a) =>
      a.schemeSlug === slug ||
      (slug === 'insurance-bima-payment' && a.schemeSlug === 'insurance-bima-pay') ||
      (slug === 'insurance-bima-pay' && a.schemeSlug === 'insurance-bima-payment')
  );

  const filtered = schemeApps.filter((a) => {
    const matchSearch =
      a.memberName.toLowerCase().includes(search.toLowerCase()) ||
      a.id.toLowerCase().includes(search.toLowerCase()) ||
      a.memberId.toLowerCase().includes(search.toLowerCase()) ||
      (a.applicantName && a.applicantName.toLowerCase().includes(search.toLowerCase()));
    const matchStatus = statusFilter === 'All' || a.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const toggleSewingAccessory = (item: string) => {
    setSewingAccessories((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const toggleCycleAccessory = (item: string) => {
    setCycleAccessories((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const handleCreateApplication = (e: React.FormEvent) => {
    e.preventDefault();
    const mem = members.find((m) => m.id === formMemberId);

    let detailsPayload: Record<string, any> = {
      submittedAt: new Date().toISOString(),
      verifiedBy: 'Field Agent & Area Secretary',
    };

    if (isSewingMachine) {
      detailsPayload = {
        ...detailsPayload,
        assetType: 'Sewing Machine Kit',
        machineModel: sewingModel,
        brand: sewingBrand,
        accessories: sewingAccessories,
        distributionCenter,
        subsidizedUnitCost: 15000,
        distributionEvent: 'Annual Welfare Camp 2024',
      };
    } else if (isCycle) {
      detailsPayload = {
        ...detailsPayload,
        assetType: 'Mobility Tricycle / Wheelchair',
        cycleType: cycleModel,
        brand: cycleBrand,
        disabilityType,
        disabilityPercentage: disabilityPercent,
        certificateNo: udidNumber,
        accessories: cycleAccessories,
        distributionCenter,
        subsidizedUnitCost: 18500,
      };
    } else if (isBalikaLoan) {
      detailsPayload = {
        ...detailsPayload,
        loanPurpose,
        tenure: loanTenure,
        interestRate: '0% Subsidized NGO Aid',
      };
    }

    const docItems: string[] = [];
    if (docFiles.photo.uploaded) {
      docItems.push(docFiles.photo.fileName || (isCycle ? 'Beneficiary Photo (Divyangjan)' : 'Beneficiary Photo'));
    }
    if (docFiles.idProof.uploaded) {
      docItems.push(docFiles.idProof.fileName || (isCycle ? 'UDID Card / Disability Certificate' : 'Identity Proof (Aadhaar)'));
    }
    if (docFiles.addressProof.uploaded) {
      docItems.push(docFiles.addressProof.fileName || 'Address Proof (Voter/Ration/Domicile)');
    }
    if (docFiles.other.uploaded) {
      docItems.push(
        docFiles.other.fileName ||
          (isSewingMachine
            ? 'Marriage Proof / Recommendation Letter'
            : isCycle
            ? 'Medical Board Assessment Certificate'
            : isBalikaLoan
            ? 'College Fee Schedule / Admission Letter'
            : 'Verification Certificate')
      );
    }

    addSchemeApplication({
      schemeId: `SCH-${slug}`,
      schemeSlug: slug,
      schemeName,
      memberId: formMemberId,
      memberName: mem?.name || 'Member',
      applicantName: formApplicantName,
      mobile: mem?.mobile || '98290 12345',
      requestedAmount: isSewingMachine ? 15000 : isCycle ? 18500 : Number(formAmount),
      approvedAmount: isSewingMachine ? 15000 : isCycle ? 18500 : Number(formAmount),
      details: detailsPayload,
      documents: docItems.length > 0 ? docItems : ['ID Proof', 'Verification Certificate'],
      remarks: formRemarks,
    });

    setShowAddModal(false);
  };

  const handleDownloadReceipt = (app: any) => {
    const isAppSewing = app.schemeSlug === 'marriage-sewing-machine';
    const isAppCycle = app.schemeSlug === 'disability-cycle';

    const purposeTitle = isAppSewing
      ? `Sewing Machine Kit Sanction: ${app.details?.machineModel || 'Heavy Duty Tailor Model'}`
      : isAppCycle
      ? `Mobility Tricycle Sanction: ${app.details?.cycleType || 'Hand-Propelled Tricycle'}`
      : `${app.schemeName} Sanctioned Benefit`;

    const doc = generatePaymentReceiptPDF(
      {
        receiptNo: `REC-SCH-${app.id.replace('APP-', '')}`,
        date: app.applicationDate,
        memberId: app.memberId,
        memberName: app.memberName,
        scheme: app.schemeName,
        purpose: purposeTitle,
        amount: app.approvedAmount || app.requestedAmount,
        paymentMode: isAppSewing || isAppCycle ? 'In-Kind Welfare Distribution' : 'Bank Transfer / Welfare Pool',
        refNo: `SANCTION-${app.id}`,
        collectedBy: 'Super Admin',
      },
      settings
    );
    downloadPdf(doc, `Sanction_Voucher_${app.id}.pdf`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={schemeName}
        subtitle={`${category} Scheme Management • Live Demo Workflow`}
        breadcrumbs={[
          { label: 'Welfare Schemes', href: '/' },
          { label: schemeName },
        ]}
        actions={
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#C6973F] hover:bg-[#b58632] text-white text-xs font-bold rounded-lg shadow-gold-glow transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ Add Application</span>
          </button>
        }
      />

      {/* Scheme Highlights Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-card">
          <div className="flex items-center gap-2">
            {isSewingMachine ? (
              <Scissors className="w-4 h-4 text-[#C6973F]" />
            ) : isCycle ? (
              <Bike className="w-4 h-4 text-emerald-600" />
            ) : (
              <Sparkles className="w-4 h-4 text-[#C6973F]" />
            )}
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              {isSewingMachine || isCycle ? 'Standard Welfare Asset Kit' : 'Max Scheme Entitlement'}
            </span>
          </div>
          <div className="text-lg font-black text-[#17243B] mt-1">{maxBenefit}</div>
          <p className="text-xs text-slate-500 mt-0.5">{shortDesc}</p>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-card">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Eligibility Criteria</span>
          <p className="text-xs text-slate-700 font-medium mt-1 leading-relaxed">{eligibility}</p>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-card">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Required Documents</span>
          <div className="flex flex-wrap gap-1.5 mt-1.5">
            {documents.map((doc, i) => (
              <span key={i} className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                {doc}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by member name, application ID, member ID..."
            className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-500 font-semibold">Filter Status:</span>
          {['All', 'Pending', 'Approved', 'Collecting', 'Disbursed'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                statusFilter === st
                  ? 'bg-[#17243B] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Applications Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
        <div className="px-5 py-3 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-800">
              Applications ({filtered.length})
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
              {isSewingMachine ? 'Physical Sewing Machines' : isCycle ? 'Physical Mobility Cycles' : 'Welfare Grants'}
            </span>
          </div>
          <span className="text-[11px] text-slate-400">Showing demo verified applications</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Application ID</th>
                <th className="py-3 px-4">Member Name</th>
                <th className="py-3 px-4">Beneficiary</th>
                {isSewingMachine ? (
                  <>
                    <th className="py-3 px-4">Allocated Machine & Brand</th>
                    <th className="py-3 px-4">Accessories Kit</th>
                    <th className="py-3 px-4 text-right">Asset Value</th>
                  </>
                ) : isCycle ? (
                  <>
                    <th className="py-3 px-4">Mobility Equipment & Make</th>
                    <th className="py-3 px-4">Disability / Certificate</th>
                    <th className="py-3 px-4 text-right">Equipment Value</th>
                  </>
                ) : (
                  <>
                    <th className="py-3 px-4">Application Date</th>
                    <th className="py-3 px-4 text-right">Requested</th>
                    <th className="py-3 px-4 text-right">Approved</th>
                  </>
                )}
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={isSewingMachine || isCycle ? 8 : 8} className="py-8 text-center text-slate-400">
                    No applications found for this filter.
                  </td>
                </tr>
              ) : (
                filtered.map((app) => (
                  <tr key={app.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-[#17243B]">{app.id}</td>
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-800">{app.memberName}</div>
                      <div className="text-[10px] text-slate-400 font-mono">({app.memberId})</div>
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-800">{app.applicantName}</td>

                    {isSewingMachine ? (
                      <>
                        <td className="py-3 px-4">
                          <div className="font-bold text-slate-800 flex items-center gap-1.5">
                            <Scissors className="w-3.5 h-3.5 text-[#C6973F]" />
                            <span>{app.details?.machineModel || 'Usha Heavy Duty Tailor Model'}</span>
                          </div>
                          <div className="text-[10px] text-slate-500 mt-0.5">
                            Make: {app.details?.brand || 'Usha Stitch Master Deluxe'}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200">
                            Stand + Table + Motor Kit
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="font-black text-slate-900">{formatCurrency(app.approvedAmount || 15000)}</div>
                          <span className="text-[9px] text-emerald-700 font-bold uppercase">In-Kind Subsidized</span>
                        </td>
                      </>
                    ) : isCycle ? (
                      <>
                        <td className="py-3 px-4">
                          <div className="font-bold text-slate-800 flex items-center gap-1.5">
                            <Bike className="w-3.5 h-3.5 text-emerald-600" />
                            <span>{app.details?.cycleType || 'Hand-Propelled Adult Tricycle'}</span>
                          </div>
                          <div className="text-[10px] text-slate-500 mt-0.5">
                            Spec: {app.details?.brand || 'ALIMCO Standard Certified'}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-semibold text-slate-800">
                            {app.details?.disabilityPercentage || '60% Locomotor Disability'}
                          </div>
                          <div className="text-[10px] text-slate-400 font-mono">
                            UDID: {app.details?.certificateNo || 'RJ-JAI-UDID-2024'}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="font-black text-emerald-700">{formatCurrency(app.approvedAmount || 18500)}</div>
                          <span className="text-[9px] text-emerald-700 font-bold uppercase">100% Mobility Aid</span>
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="py-3 px-4 text-slate-600">{formatDate(app.applicationDate)}</td>
                        <td className="py-3 px-4 text-right font-bold text-slate-800">
                          {formatCurrency(app.requestedAmount)}
                        </td>
                        <td className="py-3 px-4 text-right font-black text-emerald-700">
                          {app.approvedAmount ? formatCurrency(app.approvedAmount) : '—'}
                        </td>
                      </>
                    )}

                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          app.status === 'Approved'
                            ? 'bg-emerald-100 text-emerald-800'
                            : app.status === 'Disbursed'
                            ? 'bg-blue-100 text-blue-800'
                            : app.status === 'Collecting'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {app.status === 'Disbursed'
                          ? isSewingMachine || isCycle
                            ? 'Handed Over'
                            : 'Disbursed'
                          : app.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => openModal('view-application', { applicationId: app.id })}
                          className="p-1.5 text-slate-600 hover:text-[#17243B] hover:bg-slate-100 rounded-lg transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDownloadReceipt(app)}
                          className="p-1.5 text-[#C6973F] hover:text-[#996e23] hover:bg-amber-50 rounded-lg transition-colors"
                          title="Download Sanction Document / Voucher"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Application Modal with Scheme-Specific Fields */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 max-h-[92vh] flex flex-col">
            <div className="px-6 py-4 bg-[#17243B] text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                {isSewingMachine ? (
                  <Scissors className="w-5 h-5 text-[#C6973F]" />
                ) : isCycle ? (
                  <Bike className="w-5 h-5 text-emerald-400" />
                ) : (
                  <FileText className="w-5 h-5 text-[#C6973F]" />
                )}
                <div>
                  <h3 className="text-sm font-bold">New {schemeName} Application</h3>
                  <p className="text-[11px] text-slate-300">
                    {isSewingMachine
                      ? 'Select Sewing Machine Model, Brand & Stand Accessories Kit'
                      : isCycle
                      ? 'Select Mobility Tricycle / Wheelchair, Disability & Safety Kit'
                      : 'Enroll member & record benefit entitlement details'}
                  </p>
                </div>
              </div>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateApplication} className="p-6 space-y-4 overflow-y-auto text-xs">
              {/* Member Selection */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Select Member *</label>
                <select
                  value={formMemberId}
                  onChange={(e) => setFormMemberId(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F]"
                >
                  {members.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({m.id}) — {m.mobile}
                    </option>
                  ))}
                </select>
              </div>

              {/* Beneficiary Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Applicant / Beneficiary Name *</label>
                <input
                  type="text"
                  value={formApplicantName}
                  onChange={(e) => setFormApplicantName(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F]"
                  required
                />
              </div>

              {/* === SEWING MACHINE DEDICATED CONTROLS === */}
              {isSewingMachine && (
                <div className="space-y-3.5 p-4 bg-amber-50/70 border border-amber-200 rounded-2xl">
                  <div className="flex items-center gap-2 text-amber-950 font-bold text-xs pb-1 border-b border-amber-200">
                    <Scissors className="w-4 h-4 text-[#C6973F]" />
                    <span>Sewing Machine Model, Brand & Equipment Specifications</span>
                  </div>

                  {/* Machine Model Selection */}
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      Select Sewing Machine Model / Type *
                    </label>
                    <select
                      value={sewingModel}
                      onChange={(e) => setSewingModel(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] font-semibold text-slate-800"
                    >
                      <option value="Heavy Duty Tailoring Machine (with Cast Iron Stand & Table)">
                        Heavy Duty Tailoring Machine (with Cast Iron Stand & Table) — Tailoring Pro
                      </option>
                      <option value="Automatic High-Speed Electric Motor Sewing Machine">
                        Automatic High-Speed Electric Motor Sewing Machine — Electric Fast Stitch
                      </option>
                      <option value="Domestic Stitching Machine (Manual Hand Wheel)">
                        Domestic Stitching Machine (Manual Hand Wheel) — Classic Domestic
                      </option>
                      <option value="Industrial Grade Zig-Zag & Embroidery Artisan Machine">
                        Industrial Grade Zig-Zag & Embroidery Artisan Machine — Artisan Special
                      </option>
                    </select>
                  </div>

                  {/* Brand / Make */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-1">
                        Machine Brand / Make *
                      </label>
                      <select
                        value={sewingBrand}
                        onChange={(e) => setSewingBrand(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] font-semibold text-slate-800"
                      >
                        <option value="Usha Stitch Master Deluxe (IS:14737 Certified)">
                          Usha Stitch Master Deluxe (Certified)
                        </option>
                        <option value="Singer Heavy Duty Tailor Max">Singer Heavy Duty Tailor Max</option>
                        <option value="Brother Domestic Classic Stitch">Brother Domestic Classic</option>
                        <option value="Merritt High-Speed Artisan Pro">Merritt High-Speed Artisan</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-1">
                        Distribution / Camp Center *
                      </label>
                      <select
                        value={distributionCenter}
                        onChange={(e) => setDistributionCenter(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] font-semibold text-slate-800"
                      >
                        <option value="Jaipur Central Welfare Camp - Stall #3">Jaipur Central Welfare Camp</option>
                        <option value="Walled City Distribution Centre">Walled City Distribution Centre</option>
                        <option value="Rural Mobile Distribution Van">Rural Mobile Distribution Van</option>
                        <option value="Doorstep Delivery by Agent">Doorstep Delivery by Agent</option>
                      </select>
                    </div>
                  </div>

                  {/* Included Accessories Kit Checkboxes */}
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1.5">
                      Included Accessories & Tools Kit:
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {[
                        'Heavy Duty Cast Iron Stand & Wooden Table',
                        'High-Torque Electric Motor & Foot Pedal (220V)',
                        'Professional Tailoring Scissors & Needle Tool Kit',
                        'Bobbin Set & Machine Lubrication Kit',
                      ].map((item) => {
                        const isChecked = sewingAccessories.includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleSewingAccessory(item)}
                            className={`p-2 rounded-xl border text-left flex items-start gap-2 transition-all ${
                              isChecked
                                ? 'bg-white border-[#C6973F] text-slate-900 font-semibold shadow-xs'
                                : 'bg-amber-50/50 border-amber-200 text-slate-400'
                            }`}
                          >
                            <div
                              className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center shrink-0 ${
                                isChecked ? 'bg-[#C6973F] text-white' : 'border border-slate-300 bg-white'
                              }`}
                            >
                              {isChecked && <Check className="w-3 h-3" />}
                            </div>
                            <span className="text-[11px] leading-tight">{item}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Fixed Grant Value Badge */}
                  <div className="p-3 bg-white rounded-xl border border-amber-200 flex items-center justify-between">
                    <div>
                      <span className="text-[11px] text-slate-500 font-medium block">Asset Subsidized Unit Value:</span>
                      <span className="text-sm font-black text-slate-900">₹15,000 (100% NGO In-Kind Grant)</span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                      Zero Cost to Beneficiary
                    </span>
                  </div>
                </div>
              )}

              {/* === DISABILITY CYCLE / TRICYCLE DEDICATED CONTROLS === */}
              {isCycle && (
                <div className="space-y-3.5 p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl">
                  <div className="flex items-center gap-2 text-emerald-950 font-bold text-xs pb-1 border-b border-emerald-200">
                    <Bike className="w-4 h-4 text-emerald-700" />
                    <span>Mobility Equipment, Disability Evaluation & Safety Kit</span>
                  </div>

                  {/* Mobility Cycle Model */}
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      Select Mobility Cycle / Tricycle Model *
                    </label>
                    <select
                      value={cycleModel}
                      onChange={(e) => setCycleModel(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-600 font-semibold text-slate-800"
                    >
                      <option value="Adult Hand-Propelled Tricycle (Dual Lever Chain Drive - ALIMCO Spec)">
                        Adult Hand-Propelled Tricycle (Dual Lever Chain Drive - ALIMCO Spec)
                      </option>
                      <option value="Battery-Powered Motorized Mobility Tricycle (Extended Range)">
                        Battery-Powered Motorized Mobility Tricycle (Extended Range)
                      </option>
                      <option value="Heavy-Duty Foldable Rehabilitation Wheelchair (All-Terrain)">
                        Heavy-Duty Foldable Rehabilitation Wheelchair (All-Terrain)
                      </option>
                      <option value="Hand-Drive Trike with Rear Cargo Box & Heavy Duty Carrier">
                        Hand-Drive Trike with Rear Cargo Box & Heavy Duty Carrier
                      </option>
                    </select>
                  </div>

                  {/* Disability Type & Percentage */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-1">
                        Disability Category *
                      </label>
                      <select
                        value={disabilityType}
                        onChange={(e) => setDisabilityType(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-600 font-semibold text-slate-800"
                      >
                        <option value="Locomotor Disability (Lower Limb / Polio / Amputation)">
                          Locomotor (Lower Limb / Polio)
                        </option>
                        <option value="Orthopedic Impairment (Spinal / Muscular)">
                          Orthopedic Impairment
                        </option>
                        <option value="Cerebral Palsy (Mobility Impairment)">
                          Cerebral Palsy
                        </option>
                        <option value="Multiple Disabilities (Mobility Impaired)">
                          Multiple Disabilities
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-1">
                        Disability Percentage *
                      </label>
                      <select
                        value={disabilityPercent}
                        onChange={(e) => setDisabilityPercent(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-600 font-semibold text-slate-800"
                      >
                        <option value="40% Locomotor Disability">40% Disability (Eligible)</option>
                        <option value="50% Locomotor Disability">50% Disability</option>
                        <option value="60% Locomotor Disability">60% Locomotor Disability</option>
                        <option value="75% Locomotor Disability">75% Severe Disability</option>
                        <option value="85%+ Profound Disability">85%+ Profound Disability</option>
                      </select>
                    </div>
                  </div>

                  {/* UDID Number & Brand */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-1">
                        UDID / Divyangjan Card Number *
                      </label>
                      <input
                        type="text"
                        value={udidNumber}
                        onChange={(e) => setUdidNumber(e.target.value)}
                        placeholder="e.g. RJ-JAI-UDID-2024-8841"
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-600 font-mono font-bold"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-1">
                        Manufacturer / Spec *
                      </label>
                      <select
                        value={cycleBrand}
                        onChange={(e) => setCycleBrand(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-600 font-semibold text-slate-800"
                      >
                        <option value="ALIMCO Standard Certified (Govt. of India Quality)">
                          ALIMCO Standard Certified
                        </option>
                        <option value="Hero Medimobility Grade-A">Hero Medimobility Grade-A</option>
                        <option value="Swabhiman Ergonomic Trike Pro">Swabhiman Ergonomic Trike</option>
                      </select>
                    </div>
                  </div>

                  {/* Included Adaptive Kit Checkboxes */}
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1.5">
                      Included Adaptive Features & Safety Kit:
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {[
                        'Contoured Padded High-Backrest Cushion Support',
                        'Hand-Lever Dual Wheel Drum Braking System',
                        'All-Terrain Rubber Tires with Night Reflectors',
                        'Sunshade Canopy & Safety Orange Warning Flag',
                      ].map((item) => {
                        const isChecked = cycleAccessories.includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleCycleAccessory(item)}
                            className={`p-2 rounded-xl border text-left flex items-start gap-2 transition-all ${
                              isChecked
                                ? 'bg-white border-emerald-500 text-slate-900 font-semibold shadow-xs'
                                : 'bg-emerald-50/50 border-emerald-200 text-slate-400'
                            }`}
                          >
                            <div
                              className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center shrink-0 ${
                                isChecked ? 'bg-emerald-600 text-white' : 'border border-slate-300 bg-white'
                              }`}
                            >
                              {isChecked && <Check className="w-3 h-3" />}
                            </div>
                            <span className="text-[11px] leading-tight">{item}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Fixed Equipment Value Badge */}
                  <div className="p-3 bg-white rounded-xl border border-emerald-200 flex items-center justify-between">
                    <div>
                      <span className="text-[11px] text-slate-500 font-medium block">Mobility Equipment Subsidized Value:</span>
                      <span className="text-sm font-black text-emerald-800">₹18,500 (100% In-Kind Mobility Grant)</span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                      Zero Cost to Beneficiary
                    </span>
                  </div>
                </div>
              )}

              {/* === BALIKA LOAN CONTROLS === */}
              {isBalikaLoan && (
                <div className="space-y-3.5 p-4 bg-blue-50/70 border border-blue-200 rounded-2xl">
                  <div className="flex items-center gap-2 text-blue-950 font-bold text-xs pb-1 border-b border-blue-200">
                    <Banknote className="w-4 h-4 text-blue-700" />
                    <span>Balika Micro Loan • Zero-Interest Girl Child Education & Skills</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-1">
                        Loan Purpose / Course *
                      </label>
                      <input
                        type="text"
                        value={loanPurpose}
                        onChange={(e) => setLoanPurpose(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:ring-1 focus:ring-blue-600 font-semibold"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-1">
                        Repayment Tenor *
                      </label>
                      <select
                        value={loanTenure}
                        onChange={(e) => setLoanTenure(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:ring-1 focus:ring-blue-600 font-semibold"
                      >
                        <option value="12 Months (Zero Interest)">12 Months (Zero Interest)</option>
                        <option value="24 Months (Zero Interest)">24 Months (Zero Interest)</option>
                        <option value="36 Months (Zero Interest)">36 Months (Zero Interest)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Sanctioned Loan Principal (INR) *
                    </label>
                    <input
                      type="number"
                      value={formAmount}
                      onChange={(e) => setFormAmount(Number(e.target.value))}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-blue-600 font-bold"
                      required
                    />
                  </div>
                </div>
              )}

              {/* === STANDARD FINANCIAL SCHEME AMOUNT (Not shown for sewing machine or cycle) === */}
              {!isSewingMachine && !isCycle && !isBalikaLoan && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {isCashShagun ? 'Sanctioned Shagun / Celebration Grant (INR) *' : 'Requested Benefit Amount (INR) *'}
                  </label>
                  <input
                    type="number"
                    value={formAmount}
                    onChange={(e) => setFormAmount(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] font-bold"
                    required
                  />
                </div>
              )}

              {/* Individual Document Uploads (Photo, ID Proof, Address Proof, Other) */}
              <div className="pt-1 border-t border-slate-100">
                <IndividualDocumentUpload
                  documents={docFiles}
                  onChange={setDocFiles}
                />
              </div>

              {/* Verification Remarks */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Verification Remarks</label>
                <textarea
                  rows={2}
                  value={formRemarks}
                  onChange={(e) => setFormRemarks(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F]"
                />
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-200 flex justify-end gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#C6973F] hover:bg-[#b58632] text-white text-xs font-bold rounded-lg shadow-md flex items-center gap-1.5"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {isSewingMachine
                      ? 'Allocate Sewing Machine'
                      : isCycle
                      ? 'Allocate Mobility Cycle'
                      : 'Submit Application'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Details & Status Update Drawer / Modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95">
            <div className="px-6 py-4 bg-[#17243B] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileBadge className="w-5 h-5 text-[#C6973F]" />
                <h3 className="text-sm font-bold">Application Details: {selectedApp.id}</h3>
              </div>
              <button onClick={() => setSelectedApp(null)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[80vh] overflow-y-auto text-xs">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2.5">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Member:</span>
                  <span className="font-bold text-slate-800">{selectedApp.memberName} ({selectedApp.memberId})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Beneficiary:</span>
                  <span className="font-semibold text-slate-800">{selectedApp.applicantName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Application Date:</span>
                  <span className="font-semibold text-slate-800">{formatDate(selectedApp.applicationDate)}</span>
                </div>

                {/* In-Kind Equipment Display */}
                {selectedApp.schemeSlug === 'marriage-sewing-machine' ? (
                  <div className="pt-2 border-t border-slate-200 space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-medium">Allocated Sewing Machine:</span>
                      <span className="font-bold text-slate-900">{selectedApp.details?.machineModel || 'Heavy Duty Tailor Model'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-medium">Brand / Make:</span>
                      <span className="font-semibold text-[#C6973F]">{selectedApp.details?.brand || 'Usha Stitch Master Deluxe'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-medium">Subsidized Asset Value:</span>
                      <span className="font-bold text-slate-900">₹15,000 (100% In-Kind Subsidized)</span>
                    </div>
                  </div>
                ) : selectedApp.schemeSlug === 'disability-cycle' ? (
                  <div className="pt-2 border-t border-slate-200 space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-medium">Allocated Mobility Unit:</span>
                      <span className="font-bold text-emerald-800">{selectedApp.details?.cycleType || 'Hand-Propelled Tricycle'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-medium">Disability Evaluation:</span>
                      <span className="font-semibold text-slate-800">{selectedApp.details?.disabilityPercentage || '60% Locomotor'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-medium">UDID Card Number:</span>
                      <span className="font-mono font-bold text-slate-900">{selectedApp.details?.certificateNo || 'RJ-JAI-UDID-2024'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-medium">Equipment Grant Value:</span>
                      <span className="font-bold text-emerald-800">₹18,500 (100% Mobility Aid)</span>
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Requested Amount:</span>
                    <span className="font-bold text-slate-800">{formatCurrency(selectedApp.requestedAmount)}</span>
                  </div>
                )}

                <div className="flex justify-between pt-1 border-t border-slate-200">
                  <span className="text-slate-500 font-medium">Current Status:</span>
                  <span className="font-bold text-[#C6973F]">{selectedApp.status}</span>
                </div>

                {selectedApp.documents && selectedApp.documents.length > 0 && (
                  <div className="pt-2 border-t border-slate-200">
                    <span className="text-slate-500 font-medium block mb-1.5">Attached & Verified Documents:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedApp.documents.map((doc: string, idx: number) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-50 text-amber-900 border border-amber-200 text-[11px] font-semibold"
                        >
                          <FileText className="w-3.5 h-3.5 text-[#C6973F]" />
                          <span>{doc}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selectedApp.remarks && (
                  <div className="pt-2 border-t border-slate-200 text-slate-600">
                    <span className="font-medium text-slate-500">Remarks: </span>
                    {selectedApp.remarks}
                  </div>
                )}
              </div>

              {/* Status Management Buttons */}
              <div className="space-y-2">
                <span className="font-bold text-slate-700 block">Update Demo Application Status:</span>
                <div className="flex flex-wrap gap-2">
                  {['Pending', 'Collecting', 'Approved', 'Disbursed', 'Rejected'].map((st) => (
                    <button
                      key={st}
                      onClick={() => {
                        updateApplicationStatus(selectedApp.id, st as any, selectedApp.requestedAmount);
                        setSelectedApp({ ...selectedApp, status: st });
                      }}
                      className={`px-3 py-1.5 rounded-lg font-bold border transition-all ${
                        selectedApp.status === st
                          ? 'bg-[#17243B] text-white border-[#17243B]'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      Set {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                <button
                  onClick={() => handleDownloadReceipt(selectedApp)}
                  className="flex items-center gap-1.5 px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg font-bold"
                >
                  <Download className="w-4 h-4" /> Download Sanction PDF
                </button>
                <button
                  onClick={() => setSelectedApp(null)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
