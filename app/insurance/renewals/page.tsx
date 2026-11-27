'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import { RefreshCw } from 'lucide-react';

export default function InsuranceRenewalsPage() {
  const { insurancePolicies } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Insurance Policy Renewals"
        subtitle="Track expiring terms and execute policy term renewals"
        breadcrumbs={[
          { label: 'Insurance Management', href: '/insurance/plans' },
          { label: 'Policy Renewal' },
        ]}
      />

      <div className="bg-white rounded-xl border border-slate-200 shadow-card p-6 space-y-4">
        <div className="space-y-2">
          {insurancePolicies.map((p) => (
            <div key={p.id} className="p-3 bg-slate-50 rounded-xl border flex items-center justify-between text-xs">
              <div>
                <span className="font-bold text-slate-900">{p.policyNumber} — {p.memberName}</span>
                <span className="text-[11px] text-slate-500 block">Expiry: {formatDate(p.expiryDate)}</span>
              </div>
              <button className="px-3 py-1 bg-[#17243B] text-white rounded font-bold hover:bg-[#263B59]">
                Renew Term
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
