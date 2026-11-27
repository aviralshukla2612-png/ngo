'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Lock,
  User,
  Eye,
  EyeOff,
  Sparkles,
  ShieldCheck,
  UserPlus,
  Phone,
  Calendar,
  MapPin,
  CheckCircle2,
  FileBadge,
  ReceiptText,
  Download,
  Image,
  FileText,
  Home,
  Check,
  HandHeart,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { generateMembershipBondPDF, generatePaymentReceiptPDF, downloadPdf } from '@/lib/pdf-generator';
import {
  IndividualDocumentUpload,
  defaultDocumentsState,
  DocumentsState,
} from '@/components/shared/IndividualDocumentUpload';
import { PremiumDatePicker } from '@/components/shared/PremiumDatePicker';

export default function AdminLoginPage() {
  const router = useRouter();
  const { login, addMember, agents, settings } = useApp();

  // Admin Login State
  const [username, setUsername] = useState('admin@foundation.org');
  const [password, setPassword] = useState('admin123');
  const [showPassword, setShowPassword] = useState(false);

  // New Member Registration (Agent Use) State
  const [selectedAgentId, setSelectedAgentId] = useState(agents[0]?.id || 'AGT-101');
  const [fullName, setFullName] = useState('Manoj Kumar Sharma');
  const [mobileNumber, setMobileNumber] = useState('9829055443');
  const [dob, setDob] = useState('1990-05-15');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [address, setAddress] = useState('14-A, Shyam Nagar, Ajmer Road, Jaipur - 302019');
  const [selectedSchemes, setSelectedSchemes] = useState<string[]>([
    'Membership',
    'Insurance (Bima)',
    'Marriage Assistance',
  ]);
  const [docFiles, setDocFiles] = useState<DocumentsState>(defaultDocumentsState);

  // Success State for Newly Registered Member
  const [registeredMember, setRegisteredMember] = useState<any>(null);

  const selectedAgent = agents.find((a) => a.id === selectedAgentId) || agents[0];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login();
    router.push('/');
  };

  const handleRegisterMember = (e: React.FormEvent) => {
    e.preventDefault();

    const newMember = addMember({
      name: fullName,
      fatherName: 'Late Shri Rameshwar Sharma',
      dob,
      gender,
      mobile: mobileNumber,
      occupation: 'Self-Employed / Skilled Artisan',
      maritalStatus: 'Married',
      photoUrl:
        gender === 'Female'
          ? 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80'
          : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      address: {
        houseNo: '14-A',
        street: 'Shyam Nagar',
        area: 'Ajmer Road',
        city: 'Jaipur',
        district: 'Jaipur',
        state: 'Rajasthan',
        pinCode: '302019',
        fullAddress: address,
      },
      family: {
        headName: fullName,
        memberCount: 4,
        emergencyContact: 'Sunita Sharma (Spouse)',
        relationship: 'Spouse',
        contactNumber: mobileNumber,
      },
      agentId: selectedAgent.id,
      agentName: selectedAgent.name,
      enrollmentDate: new Date().toISOString().split('T')[0],
      enrollmentArea: selectedAgent.assignedArea,
      membership: {
        type: 'Gold',
        planPeriod: 'Monthly',
        registrationFee: 200,
        subscriptionAmount: 500,
        startDate: new Date().toISOString().split('T')[0],
        validityDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        selectedSchemes,
        status: 'Active',
      },
      documents: {
        photo: docFiles.photo.uploaded,
        idProof: docFiles.idProof.uploaded,
        addressProof: docFiles.addressProof.uploaded,
        other: docFiles.other.uploaded ? (docFiles.other.fileName || 'Aadhaar & Residence Verified') : '',
      },
    });

    setRegisteredMember(newMember);
  };

  const toggleScheme = (scheme: string) => {
    setSelectedSchemes((prev) =>
      prev.includes(scheme) ? prev.filter((s) => s !== scheme) : [...prev, scheme]
    );
  };

  const handleDownloadBond = () => {
    if (!registeredMember) return;
    const doc = generateMembershipBondPDF(registeredMember, settings);
    downloadPdf(doc, `Membership_Bond_${registeredMember.id}.pdf`);
  };

  const handleDownloadReceipt = () => {
    if (!registeredMember) return;
    const doc = generatePaymentReceiptPDF(
      {
        receiptNo: registeredMember.receipts[0]?.receiptNo || 'REC-REG-001',
        date: registeredMember.enrollmentDate,
        memberId: registeredMember.id,
        memberName: registeredMember.name,
        scheme: registeredMember.membership.selectedSchemes.join(', '),
        purpose: 'Membership Registration & First Subscription',
        amount: 700,
        paymentMode: 'Cash',
        refNo: 'CASH-REC',
        collectedBy: `${selectedAgent.name} (${selectedAgent.id})`,
      },
      settings
    );
    downloadPdf(doc, `Payment_Receipt_${registeredMember.id}.pdf`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#17243B] via-[#20314d] to-[#17243B] p-4 sm:p-6 lg:p-10 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Decorative Crest */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
        <HandHeart className="w-[600px] h-[600px] text-amber-200" />
      </div>

      {/* Main Top Header Branding */}
      <div className="text-center space-y-2 mb-8 relative z-10">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#C6973F] to-[#996e23] mx-auto flex items-center justify-center text-white shadow-xl shadow-amber-950/40">
          <HandHeart className="w-8 h-8 text-amber-100" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Foundation Management System
        </h1>
        <p className="text-xs sm:text-sm text-[#C6973F] font-semibold tracking-wider uppercase">
          NGO Welfare & Support Platform
        </p>
      </div>

      {/* Container: Matches the 2-Card structure in Screenshot 1 */}
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10 items-start">
        {/* LEFT COLUMN: Admin Login Card (5 Columns) */}
        <div className="lg:col-span-5 bg-white rounded-3xl shadow-2xl border border-slate-200/90 p-6 sm:p-8 space-y-5 animate-in zoom-in-95">
          <div className="text-center space-y-1.5 border-b border-slate-100 pb-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-900 border border-amber-200 rounded-full text-xs font-bold">
              <Lock className="w-3.5 h-3.5 text-[#C6973F]" />
              <span>Admin Login • Only for Authorized Admin</span>
            </div>
            <p className="text-[11px] text-slate-500">Access dashboard, financial ledgers and approvals</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 text-xs">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Username / Admin ID</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#C6973F] focus:outline-none font-medium text-slate-800 text-xs"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#C6973F] focus:outline-none font-medium text-slate-800 text-xs tracking-wider"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600 transition-colors"
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <Eye className="w-4 h-4 text-[#C6973F]" />
                  ) : (
                    <EyeOff className="w-4 h-4 text-slate-400" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-[#C6973F] to-[#b58632] hover:from-[#b58632] text-white font-bold rounded-xl shadow-gold-glow transition-all text-xs tracking-wider uppercase"
            >
              Login to Admin Panel
            </button>
          </form>

          {/* Demo Credentials Box */}
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-[11px] text-slate-600 space-y-1.5">
            <div className="flex items-center gap-1 font-bold text-slate-800">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C6973F]" />
              <span>Configured Demo Admin Credentials:</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Username:</span>
              <span className="font-mono font-bold text-slate-800">admin@foundation.org</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Password:</span>
              <span className="font-mono font-bold text-slate-800">admin123</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: New Member Registration (Agent Use) Card (7 Columns) */}
        <div className="lg:col-span-7 bg-white rounded-3xl shadow-2xl border border-slate-200/90 p-6 sm:p-8 space-y-5 animate-in zoom-in-95">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-[#C6973F] flex items-center justify-center border border-amber-200">
                <UserPlus className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm sm:text-base font-bold text-[#17243B]">
                  New Member Registration
                </h2>
                <p className="text-[11px] text-[#C6973F] font-semibold">(Agent Use)</p>
              </div>
            </div>

            <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
              Field Registration
            </span>
          </div>

          {/* Success Overlay if Member Registered */}
          {registeredMember ? (
            <div className="p-6 bg-emerald-50/70 border border-emerald-200 rounded-2xl text-center space-y-4 animate-in fade-in">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Member Registered Successfully!</h3>
                <p className="text-xs text-slate-600 mt-1">
                  Enrolled under Agent: <span className="font-bold text-slate-800">{registeredMember.agentName}</span> ({registeredMember.agentId})
                </p>
              </div>

              <div className="p-3 bg-white rounded-xl border border-emerald-200 text-xs text-left space-y-1.5 max-w-sm mx-auto">
                <div className="flex justify-between">
                  <span className="text-slate-500">Generated Member ID:</span>
                  <span className="font-mono font-bold text-[#17243B]">{registeredMember.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Member Name:</span>
                  <span className="font-bold text-slate-800">{registeredMember.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Bond Number:</span>
                  <span className="font-semibold text-[#C6973F]">{registeredMember.bonds[0]?.bondNo}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Receipt Number:</span>
                  <span className="font-semibold text-emerald-700">{registeredMember.receipts[0]?.receiptNo}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleDownloadBond}
                  className="flex items-center gap-1.5 px-3 py-2 bg-[#17243B] text-white hover:bg-[#263B59] text-xs font-bold rounded-lg shadow-sm"
                >
                  <Download className="w-3.5 h-3.5 text-[#C6973F]" />
                  <span>Download Bond PDF</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadReceipt}
                  className="flex items-center gap-1.5 px-3 py-2 bg-emerald-700 text-white hover:bg-emerald-800 text-xs font-bold rounded-lg shadow-sm"
                >
                  <ReceiptText className="w-3.5 h-3.5" />
                  <span>Download Receipt PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRegisteredMember(null)}
                  className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg"
                >
                  Register Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleRegisterMember} className="space-y-4 text-xs">
              {/* Enrolling Agent Selector (Requested explicitly by user) */}
              <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-xl space-y-1.5">
                <label className="block text-xs font-bold text-slate-800">
                  Select Enrolling Field Agent (Agent ID & Name) *
                </label>
                <select
                  value={selectedAgentId}
                  onChange={(e) => setSelectedAgentId(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 focus:ring-1 focus:ring-[#C6973F]"
                  required
                >
                  {agents.map((ag) => (
                    <option key={ag.id} value={ag.id}>
                      {ag.id} — {ag.name} ({ag.assignedArea})
                    </option>
                  ))}
                </select>
                <div className="flex items-center justify-between text-[11px] text-amber-900 font-medium pt-1">
                  <span>Assigned Agent ID: <strong className="font-mono">{selectedAgent.id}</strong></span>
                  <span>Agent Name: <strong>{selectedAgent.name}</strong></span>
                </div>
              </div>

              {/* Full Name & Mobile */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                  <div className="relative">
                    <User className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Manoj Kumar Sharma"
                      className="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] text-xs font-medium"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Number *</label>
                  <div className="relative">
                    <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="tel"
                      value={mobileNumber}
                      onChange={(e) => {
                        const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10);
                        setMobileNumber(digitsOnly);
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
                      placeholder="e.g. 9829055443"
                      className="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] text-xs font-mono font-bold tracking-wider"
                      required
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10px] mt-1">
                    <span className={mobileNumber.length === 10 ? 'text-emerald-600 font-bold' : 'text-slate-400'}>
                      {mobileNumber.length === 10 ? '✓ Valid 10-digit mobile' : `Strictly 10 digits required (${mobileNumber.length}/10)`}
                    </span>
                    <span className="font-mono text-slate-400 text-[9px]">Numbers only</span>
                  </div>
                </div>
              </div>

              {/* DOB & Gender */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <PremiumDatePicker
                    value={dob}
                    onChange={setDob}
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
                    value={gender}
                    onChange={(e) => setGender(e.target.value as any)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] text-xs font-medium"
                    required
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              {/* Address */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Complete Address *</label>
                <div className="relative">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House No, Area, Village/City, District, PIN Code"
                    className="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] text-xs font-medium"
                    required
                  />
                </div>
              </div>

              {/* Select Scheme(s) */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Select Scheme(s) *
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'Membership',
                    'Insurance (Bima)',
                    'Marriage Assistance',
                    'Mayra Support',
                    'Balika Loan',
                    'Sewing Machine',
                  ].map((sch) => {
                    const isChecked = selectedSchemes.includes(sch);
                    return (
                      <button
                        key={sch}
                        type="button"
                        onClick={() => toggleScheme(sch)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all flex items-center gap-1 ${
                          isChecked
                            ? 'bg-[#17243B] text-white border-[#17243B]'
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3 text-[#C6973F]" />}
                        <span>{sch}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Individual Document Uploads (Photo, ID Proof, Address Proof, Other) */}
              <IndividualDocumentUpload
                documents={docFiles}
                onChange={setDocFiles}
              />

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-[#C6973F] to-[#b58632] hover:from-[#b58632] hover:to-[#996e23] text-white font-bold rounded-xl shadow-gold-glow transition-all text-xs tracking-wider uppercase flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Register Member</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
