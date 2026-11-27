'use client';

import React, { useState } from 'react';
import {
  X,
  User,
  MapPin,
  Users,
  Shield,
  CreditCard,
  FileText,
  Upload,
  CheckCircle2,
  FileBadge,
  ReceiptText,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Download,
  Printer,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { generateMembershipBondPDF, generatePaymentReceiptPDF, downloadPdf } from '@/lib/pdf-generator';
import {
  IndividualDocumentUpload,
  defaultDocumentsState,
  DocumentsState,
} from '@/components/shared/IndividualDocumentUpload';
import { PremiumDatePicker } from '@/components/shared/PremiumDatePicker';

export const RegisterMemberModal: React.FC = () => {
  const { modal, closeModal, addMember, agents, settings, openModal } = useApp();
  const [step, setStep] = useState(1);
  const [createdMember, setCreatedMember] = useState<any>(null);
  const [docFiles, setDocFiles] = useState<DocumentsState>(defaultDocumentsState);

  // Form State
  const [formData, setFormData] = useState({
    // Step 1: Personal
    name: 'Ramesh Chandra Sharma',
    fatherName: 'Badri Prasad Sharma',
    husbandName: '',
    dob: '1986-07-15',
    gender: 'Male' as const,
    mobile: '9829088219',
    alternateMobile: '9414011928',
    email: 'ramesh.sharma@gmail.com',
    occupation: 'Small Artisan / Craftsman',
    maritalStatus: 'Married' as const,
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',

    // Step 2: Address
    houseNo: '24-A',
    street: 'Gopal Ji Ka Rasta',
    area: 'Johari Bazar',
    village: 'Jaipur City',
    city: 'Jaipur',
    district: 'Jaipur',
    state: 'Rajasthan',
    pinCode: '302003',

    // Step 3: Family
    familyHeadName: 'Ramesh Chandra Sharma',
    familyMemberCount: 5,
    emergencyContact: 'Sunita Sharma (Wife)',
    relationship: 'Spouse',
    contactNumber: '94140 11928',

    // Step 4: Agent
    agentId: agents[0]?.id || 'AGT-101',
    agentName: agents[0]?.name || 'Virendra Singh Rathore',
    enrollmentDate: new Date().toISOString().split('T')[0],
    enrollmentArea: 'Mansarovar & Sanganer Zone',

    // Step 5: Membership
    membershipType: 'Gold' as const,
    planPeriod: 'Monthly' as const,
    registrationFee: 200,
    subscriptionAmount: 500,
    startDate: new Date().toISOString().split('T')[0],
    validityDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    selectedSchemes: ['General Marriage Application', 'Insurance Bima Application'],

    // Step 6: Documents
    docPhoto: true,
    docIdProof: true,
    docAddressProof: true,
    otherDoc: 'Aadhaar & Ration Card Verified',

    // Step 7: Payment
    paymentMode: 'Cash' as const,
    transactionRef: 'CASH-REC-' + Math.floor(1000 + Math.random() * 9000),
    collectedBy: 'Field Agent / Admin Counter',
  });

  if (modal.type !== 'register-member') return null;

  const handleNext = () => {
    if (step < 7) {
      setStep(step + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    const fullAddress = `${formData.houseNo}, ${formData.street}, ${formData.area}, ${formData.city}, ${formData.state} - ${formData.pinCode}`;
    const newMember = addMember({
      name: formData.name,
      fatherName: formData.fatherName,
      husbandName: formData.husbandName,
      dob: formData.dob,
      gender: formData.gender,
      mobile: formData.mobile,
      alternateMobile: formData.alternateMobile,
      email: formData.email,
      occupation: formData.occupation,
      maritalStatus: formData.maritalStatus,
      photoUrl: formData.photoUrl,
      address: {
        houseNo: formData.houseNo,
        street: formData.street,
        area: formData.area,
        village: formData.village,
        city: formData.city,
        district: formData.district,
        state: formData.state,
        pinCode: formData.pinCode,
        fullAddress,
      },
      family: {
        headName: formData.familyHeadName,
        memberCount: formData.familyMemberCount,
        emergencyContact: formData.emergencyContact,
        relationship: formData.relationship,
        contactNumber: formData.contactNumber,
      },
      agentId: formData.agentId,
      agentName: formData.agentName,
      enrollmentDate: formData.enrollmentDate,
      enrollmentArea: formData.enrollmentArea,
      membership: {
        type: formData.membershipType,
        planPeriod: formData.planPeriod,
        registrationFee: Number(formData.registrationFee),
        subscriptionAmount: Number(formData.subscriptionAmount),
        startDate: formData.startDate,
        validityDate: formData.validityDate,
        selectedSchemes: formData.selectedSchemes,
        status: 'Active',
      },
      documents: {
        photo: docFiles.photo.uploaded,
        idProof: docFiles.idProof.uploaded,
        addressProof: docFiles.addressProof.uploaded,
        other: docFiles.other.uploaded ? (docFiles.other.fileName || formData.otherDoc) : '',
      },
    });

    setCreatedMember(newMember);
  };

  const handleDownloadBond = () => {
    if (!createdMember) return;
    const doc = generateMembershipBondPDF(createdMember, settings);
    downloadPdf(doc, `Membership_Bond_${createdMember.id}.pdf`);
  };

  const handleDownloadReceipt = () => {
    if (!createdMember) return;
    const doc = generatePaymentReceiptPDF(
      {
        receiptNo: createdMember.receipts[0]?.receiptNo || 'REC-REG-001',
        date: createdMember.enrollmentDate,
        memberId: createdMember.id,
        memberName: createdMember.name,
        purpose: 'Membership Registration & Subscription Fee',
        amount: (createdMember.membership?.registrationFee || 200) + (createdMember.membership?.subscriptionAmount || 500),
        paymentMode: formData.paymentMode,
        refNo: formData.transactionRef,
        collectedBy: formData.collectedBy,
      },
      settings
    );
    downloadPdf(doc, `Payment_Receipt_${createdMember.id}.pdf`);
  };

  const steps = [
    { num: 1, label: 'Personal', icon: User },
    { num: 2, label: 'Address', icon: MapPin },
    { num: 3, label: 'Family', icon: Users },
    { num: 4, label: 'Agent', icon: Shield },
    { num: 5, label: 'Membership', icon: FileBadge },
    { num: 6, label: 'Documents', icon: FileText },
    { num: 7, label: 'Payment', icon: CreditCard },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95">
        {/* Header */}
        <div className="px-6 py-4 bg-[#17243B] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#C6973F] flex items-center justify-center text-white">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold">New Member Registration (Agent Enrolled)</h2>
              <p className="text-xs text-amber-200">Enrolled in field by agent • Recorded by NGO Admin</p>
            </div>
          </div>
          <button
            onClick={closeModal}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Success Screen after registration */}
        {createdMember ? (
          <div className="p-8 text-center space-y-6 overflow-y-auto">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-800">Member Successfully Registered!</h3>
              <p className="text-sm text-slate-500 mt-1">
                Official membership records updated and assigned to agent {createdMember.agentName}.
              </p>
            </div>

            {/* Generated Details Card */}
            <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 max-w-md mx-auto text-left space-y-2">
              <div className="flex justify-between text-xs py-1 border-b border-slate-200">
                <span className="text-slate-500 font-medium">Generated Member ID:</span>
                <span className="font-bold text-[#17243B] text-sm">{createdMember.id}</span>
              </div>
              <div className="flex justify-between text-xs py-1 border-b border-slate-200">
                <span className="text-slate-500 font-medium">Member Name:</span>
                <span className="font-semibold text-slate-800">{createdMember.name}</span>
              </div>
              <div className="flex justify-between text-xs py-1 border-b border-slate-200">
                <span className="text-slate-500 font-medium">Assigned Agent:</span>
                <span className="font-semibold text-slate-800">{createdMember.agentName} ({createdMember.agentId})</span>
              </div>
              <div className="flex justify-between text-xs py-1 border-b border-slate-200">
                <span className="text-slate-500 font-medium">Membership Bond No:</span>
                <span className="font-semibold text-[#C6973F]">{createdMember.bonds[0]?.bondNo}</span>
              </div>
              <div className="flex justify-between text-xs py-1">
                <span className="text-slate-500 font-medium">Payment Receipt No:</span>
                <span className="font-semibold text-emerald-600">{createdMember.receipts[0]?.receiptNo}</span>
              </div>
            </div>

            {/* Actions for PDF downloads */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={handleDownloadBond}
                className="flex items-center gap-2 px-4 py-2.5 bg-[#17243B] hover:bg-[#263B59] text-white rounded-lg text-xs font-semibold shadow-md transition-colors"
              >
                <Download className="w-4 h-4 text-[#C6973F]" />
                Download Membership Bond PDF
              </button>
              <button
                onClick={handleDownloadReceipt}
                className="flex items-center gap-2 px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-semibold shadow-md transition-colors"
              >
                <ReceiptText className="w-4 h-4" />
                Download Payment Receipt PDF
              </button>
              <button
                onClick={closeModal}
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-colors"
              >
                Close & View Directory
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Stepper Bar */}
            <div className="px-6 py-3 bg-slate-50 border-b border-slate-200 overflow-x-auto">
              <div className="flex items-center justify-between min-w-[500px]">
                {steps.map((s, idx) => {
                  const Icon = s.icon;
                  const isCurrent = step === s.num;
                  const isPast = step > s.num;

                  return (
                    <div key={s.num} className="flex items-center gap-2">
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${isCurrent
                          ? 'bg-[#C6973F] text-white ring-2 ring-amber-300'
                          : isPast
                            ? 'bg-[#17243B] text-white'
                            : 'bg-slate-200 text-slate-500'
                          }`}
                      >
                        {isPast ? '✓' : s.num}
                      </div>
                      <span
                        className={`text-xs font-medium ${isCurrent ? 'text-[#17243B] font-bold' : isPast ? 'text-slate-700' : 'text-slate-400'
                          }`}
                      >
                        {s.label}
                      </span>
                      {idx < steps.length - 1 && (
                        <div className={`w-8 h-0.5 mx-1 ${isPast ? 'bg-[#17243B]' : 'bg-slate-200'}`} />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Form Body */}
            <div className="p-6 overflow-y-auto flex-1 space-y-4">
              {/* Step 1: Personal Details */}
              {step === 1 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Father's Name *</label>
                    <input
                      type="text"
                      value={formData.fatherName}
                      onChange={(e) => setFormData({ ...formData, fatherName: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Husband's Name (Optional)</label>
                    <input
                      type="text"
                      value={formData.husbandName}
                      onChange={(e) => setFormData({ ...formData, husbandName: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <PremiumDatePicker
                      value={formData.dob}
                      onChange={(d) => setFormData({ ...formData, dob: d })}
                      label="Date of Birth"
                      required={true}
                      minYear={1940}
                      maxYear={new Date().getFullYear()}
                      showAge={true}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Gender *</label>
                    <select
                      value={formData.gender}
                      onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Number *</label>
                    <input
                      type="tel"
                      value={formData.mobile}
                      onChange={(e) => {
                        const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10);
                        setFormData({ ...formData, mobile: digitsOnly });
                      }}
                      onKeyDown={(e) => {
                        if (
                          !/^\d$/.test(e.key) &&
                          !['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab', 'Enter'].includes(e.key) &&
                          !(e.ctrlKey || e.metaKey)
                        ) {
                          e.preventDefault();
                        }
                      }}
                      maxLength={10}
                      inputMode="numeric"
                      pattern="[0-9]{10}"
                      placeholder="10-digit mobile number"
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none font-mono font-bold tracking-wider"
                    />
                    <div className="flex items-center justify-between text-[10px] mt-0.5">
                      <span className={formData.mobile.length === 10 ? 'text-emerald-600 font-bold' : 'text-slate-400'}>
                        {formData.mobile.length === 10 ? '✓ Valid 10-digit mobile' : `10 digits required (${formData.mobile.length}/10)`}
                      </span>
                      <span className="font-mono text-slate-400 text-[9px]">Numbers only</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Occupation</label>
                    <input
                      type="text"
                      value={formData.occupation}
                      onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Marital Status</label>
                    <select
                      value={formData.maritalStatus}
                      onChange={(e) => setFormData({ ...formData, maritalStatus: e.target.value as any })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
                    >
                      <option value="Married">Married</option>
                      <option value="Single">Single</option>
                      <option value="Widowed">Widowed</option>
                      <option value="Divorced">Divorced</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Step 2: Address */}
              {step === 2 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">House / Flat Number</label>
                    <input
                      type="text"
                      value={formData.houseNo}
                      onChange={(e) => setFormData({ ...formData, houseNo: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Street / Gali</label>
                    <input
                      type="text"
                      value={formData.street}
                      onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Area / Mohalla</label>
                    <input
                      type="text"
                      value={formData.area}
                      onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">City / Town</label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">District</label>
                    <input
                      type="text"
                      value={formData.district}
                      onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">State</label>
                    <input
                      type="text"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">PIN Code</label>
                    <input
                      type="text"
                      value={formData.pinCode}
                      onChange={(e) => setFormData({ ...formData, pinCode: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Family Details */}
              {step === 3 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Family Head Name</label>
                    <input
                      type="text"
                      value={formData.familyHeadName}
                      onChange={(e) => setFormData({ ...formData, familyHeadName: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Total Family Member Count</label>
                    <input
                      type="number"
                      value={formData.familyMemberCount}
                      onChange={(e) => setFormData({ ...formData, familyMemberCount: Number(e.target.value) })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Emergency Contact Person</label>
                    <input
                      type="text"
                      value={formData.emergencyContact}
                      onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Relationship</label>
                    <input
                      type="text"
                      value={formData.relationship}
                      onChange={(e) => setFormData({ ...formData, relationship: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* Step 4: Agent Info */}
              {step === 4 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Enrolling Field Agent *</label>
                    <select
                      value={formData.agentId}
                      onChange={(e) => {
                        const sel = agents.find((a) => a.id === e.target.value);
                        setFormData({
                          ...formData,
                          agentId: e.target.value,
                          agentName: sel?.name || '',
                          enrollmentArea: sel?.assignedArea || formData.enrollmentArea,
                        });
                      }}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none font-medium"
                    >
                      {agents.map((ag) => (
                        <option key={ag.id} value={ag.id}>
                          {ag.name} ({ag.id}) — {ag.assignedArea}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <PremiumDatePicker
                      value={formData.enrollmentDate}
                      onChange={(d) => setFormData({ ...formData, enrollmentDate: d })}
                      label="Enrollment Date"
                      showAge={false}
                    />
                  </div>
                  <div className="md:col-span-2 p-3 bg-amber-50 rounded-lg border border-amber-200 text-xs text-amber-800">
                    <p className="font-semibold">Note on Field Agent Registration:</p>
                    <p className="text-[11px] mt-0.5 text-amber-700">
                      The field agent physically visits the member, inspects documents, and collects registration fees.
                      Submitting records their commission eligibility under the agent commission ledger.
                    </p>
                  </div>
                </div>
              )}

              {/* Step 5: Membership Details */}
              {step === 5 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Membership Plan</label>
                      <select
                        value={formData.membershipType}
                        onChange={(e) => setFormData({ ...formData, membershipType: e.target.value as any })}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
                      >
                        <option value="Standard">Standard Member</option>
                        <option value="Silver">Silver Tier</option>
                        <option value="Gold">Gold Tier</option>
                        <option value="Platinum">Platinum Tier</option>
                        <option value="Life">Life Member</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Frequency</label>
                      <select
                        value={formData.planPeriod}
                        onChange={(e) => setFormData({ ...formData, planPeriod: e.target.value as any })}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
                      >
                        <option value="Monthly">Monthly Plan</option>
                        <option value="Yearly">Yearly Plan</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">One-time Registration Fee</label>
                      <input
                        type="number"
                        value={formData.registrationFee}
                        onChange={(e) => setFormData({ ...formData, registrationFee: Number(e.target.value) })}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Select Enrolled Welfare Schemes</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {[
                        'General Marriage Application',
                        'Insurance Bima Application',
                        'Marriage Sewing Machine Distribution',
                        'Mayra General Application',
                        'Balika Loan Application',
                        'Disability Cycle Distribution',
                      ].map((sch) => {
                        const checked = formData.selectedSchemes.includes(sch);
                        return (
                          <label
                            key={sch}
                            className={`flex items-center gap-2 p-2.5 rounded-lg border cursor-pointer transition-colors ${checked
                              ? 'bg-amber-50 border-[#C6973F] text-amber-950 font-medium'
                              : 'bg-slate-50 border-slate-200 text-slate-600'
                              }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setFormData({ ...formData, selectedSchemes: [...formData.selectedSchemes, sch] });
                                } else {
                                  setFormData({
                                    ...formData,
                                    selectedSchemes: formData.selectedSchemes.filter((s) => s !== sch),
                                  });
                                }
                              }}
                              className="rounded text-[#C6973F] focus:ring-[#C6973F]"
                            />
                            <span>{sch}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 6: Documents */}
              {step === 6 && (
                <div className="space-y-4">
                  <IndividualDocumentUpload
                    documents={docFiles}
                    onChange={setDocFiles}
                  />

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Other Document Remarks</label>
                    <input
                      type="text"
                      value={formData.otherDoc}
                      onChange={(e) => setFormData({ ...formData, otherDoc: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
                      placeholder="Optional notes or verification remarks"
                    />
                  </div>
                </div>
              )}

              {/* Step 7: Payment */}
              {step === 7 && (
                <div className="space-y-4">
                  {/* Summary Card */}
                  <div className="p-4 bg-amber-50/60 rounded-xl border border-amber-200/80 space-y-2">
                    <div className="flex justify-between text-xs text-slate-700">
                      <span>One-time Registration Fee:</span>
                      <span className="font-semibold">₹{formData.registrationFee}</span>
                    </div>
                    <div className="flex justify-between text-xs text-slate-700">
                      <span>First Period Subscription ({formData.planPeriod}):</span>
                      <span className="font-semibold">₹{formData.subscriptionAmount}</span>
                    </div>
                    <div className="pt-2 border-t border-amber-200 flex justify-between text-sm font-bold text-[#17243B]">
                      <span>Total Initial Amount Payable:</span>
                      <span className="text-emerald-700">
                        ₹{Number(formData.registrationFee) + Number(formData.subscriptionAmount)}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Payment Mode</label>
                      <select
                        value={formData.paymentMode}
                        onChange={(e) => setFormData({ ...formData, paymentMode: e.target.value as any })}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
                      >
                        <option value="Cash">Cash (Handed to Field Agent)</option>
                        <option value="UPI">UPI / QR Code</option>
                        <option value="Bank Transfer">Bank Transfer / IMPS</option>
                        <option value="Cheque">Cheque</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Transaction Ref / Cash Memo</label>
                      <input
                        type="text"
                        value={formData.transactionRef}
                        onChange={(e) => setFormData({ ...formData, transactionRef: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer Controls */}
            <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
              <button
                onClick={handlePrev}
                disabled={step === 1}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" /> Previous
              </button>

              <button
                onClick={handleNext}
                className="flex items-center gap-1.5 px-5 py-2 bg-gradient-to-r from-[#C6973F] to-[#b58632] hover:from-[#b58632] hover:to-[#996e23] text-white text-xs font-bold rounded-lg shadow-md transition-all"
              >
                {step === 7 ? 'Submit & Issue Bond' : 'Next Step'}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
