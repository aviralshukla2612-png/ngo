'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/utils';
import { ShieldCheck, PlusCircle } from 'lucide-react';

export default function InsurancePlansPage() {
  const { insurancePlans } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Insurance Welfare Plans"
        subtitle="Group community protective health and life insurance plans managed for foundation members"
        breadcrumbs={[
          { label: 'Insurance Management', href: '/insurance/plans' },
          { label: 'Insurance Plans' },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {insurancePlans.map((plan) => (
          <div key={plan.id} className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold">
                <ShieldCheck className="w-6 h-6" />
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800">
                {plan.code}
              </span>
            </div>

            <div>
              <h3 className="text-base font-bold text-slate-900">{plan.name}</h3>
              <p className="text-xs text-slate-500 mt-1">{plan.provider}</p>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Coverage Sum Insured:</span>
                <span className="font-black text-slate-900">{formatCurrency(plan.coverageAmount)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Premium Rate:</span>
                <span className="font-black text-emerald-700">{formatCurrency(plan.premiumAmount)} / {plan.premiumFrequency}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Policy Period:</span>
                <span className="font-semibold text-slate-800">{plan.policyPeriodYears} Years</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Active Insured:</span>
                <span className="font-bold text-indigo-700">{plan.activeCount.toLocaleString('en-IN')} Members</span>
              </div>
            </div>

            <div className="text-[11px] text-slate-600">
              <span className="font-semibold text-slate-700">Eligibility: </span>{plan.eligibility}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
