'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import { LifeBuoy } from 'lucide-react';

export default function InsuranceClaimsPage() {
  const { insurancePolicies } = useApp();
  const claimedPolicies = insurancePolicies.filter((p) => p.status === 'Claimed');

  return (
    <div className="space-y-6">
      <PageHeader
        title="Insurance Claims Management"
        subtitle="Tracking and settlement of medical and accidental claim settlements"
        breadcrumbs={[
          { label: 'Insurance Management', href: '/insurance/plans' },
          { label: 'Claims' },
        ]}
      />

      <div className="bg-white rounded-xl border border-slate-200 shadow-card p-6 space-y-4">
        <h3 className="font-bold text-sm text-[#17243B]">Claimed Policy Settlements</h3>
        {claimedPolicies.map((p) => (
          <div key={p.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs flex justify-between items-center">
            <div>
              <span className="font-mono font-bold text-slate-900">{p.policyNumber}: {p.memberName}</span>
              <div className="text-slate-500 mt-0.5">Medical settlement processed via hospital direct clearing.</div>
            </div>
            <span className="font-black text-emerald-700">{formatCurrency(p.coverageAmount)} Claim Settled</span>
          </div>
        ))}
      </div>
    </div>
  );
}
