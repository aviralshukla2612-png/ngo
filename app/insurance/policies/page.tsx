'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import { FileCheck2 } from 'lucide-react';

export default function InsurancePolicyDetailsPage() {
  const { insurancePolicies } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Policy Details Registry"
        subtitle="Individual policy schedules, nominee appointments, and premium ledger history"
        breadcrumbs={[
          { label: 'Insurance Management', href: '/insurance/plans' },
          { label: 'Policy Details' },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {insurancePolicies.map((pol) => (
          <div key={pol.id} className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 space-y-4 text-xs">
            <div className="flex justify-between items-center border-b pb-3">
              <div>
                <span className="font-mono font-bold text-sm text-[#17243B] block">{pol.policyNumber}</span>
                <span className="text-slate-500 font-semibold">{pol.planName}</span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full font-bold text-[10px] bg-emerald-100 text-emerald-800">
                {pol.status}
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Insured Member:</span>
                <span className="font-bold text-slate-900">{pol.memberName} ({pol.memberId})</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Sum Insured:</span>
                <span className="font-black text-slate-900">{formatCurrency(pol.coverageAmount)}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Nominee / Relationship:</span>
                <span className="font-semibold text-slate-800">{pol.nomineeName} ({pol.nomineeRelation})</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Policy Term:</span>
                <span className="font-semibold text-slate-800">{formatDate(pol.startDate)} to {formatDate(pol.expiryDate)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
