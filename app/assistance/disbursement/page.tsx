'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { Landmark, Sparkles } from 'lucide-react';

export default function BeneficiaryDisbursementPage() {
  const { openModal, requests } = useApp();

  const fundReadyRequests = requests.filter(
    (r) => r.collectedAmount > r.disbursedAmount
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Beneficiary Bank Disbursement"
        subtitle="The NGO admin directly remits collected welfare funds to the needy member's validated bank account"
        breadcrumbs={[
          { label: 'Financial Assistance', href: '/assistance' },
          { label: 'Beneficiary Disbursement' },
        ]}
      />

      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-8 text-center max-w-2xl mx-auto space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-700 mx-auto flex items-center justify-center border border-emerald-200">
          <Landmark className="w-8 h-8" />
        </div>

        <h2 className="text-lg font-bold text-[#17243B]">
          Direct Bank Disbursement Console
        </h2>
        <p className="text-xs text-slate-500 leading-relaxed max-w-md mx-auto">
          Disburse grants via RTGS/NEFT/IMPS with bank account number, IFSC code, and Bank UTR.
          Generates an official audit Disbursement Voucher with DEMO watermark.
        </p>

        <div className="pt-2">
          <button
            onClick={() => openModal('disburse')}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl shadow-md transition-all"
          >
            <Sparkles className="w-4 h-4 text-amber-200" />
            <span>Launch Disbursement Form</span>
          </button>
        </div>
      </div>
    </div>
  );
}
