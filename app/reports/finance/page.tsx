'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/utils';
import { ChartNoAxesCombined } from 'lucide-react';

export default function FinancialReportsPage() {
  const { stats } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Consolidated Financial Reports"
        subtitle="Audited financial summaries, collection ratios, and welfare distribution metrics"
        breadcrumbs={[
          { label: 'Documents & Reports', href: '/documents/bonds' },
          { label: 'Financial Reports' },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-card">
          <span className="text-slate-400 text-[10px] font-bold uppercase block">Total Collections</span>
          <span className="text-xl font-black text-emerald-700 mt-1 block">{formatCurrency(stats.totalCollections)}</span>
        </div>
        <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-card">
          <span className="text-slate-400 text-[10px] font-bold uppercase block">Total Disbursements</span>
          <span className="text-xl font-black text-blue-700 mt-1 block">{formatCurrency(stats.totalDisbursements)}</span>
        </div>
        <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-card">
          <span className="text-slate-400 text-[10px] font-bold uppercase block">Disbursement Ratio</span>
          <span className="text-xl font-black text-[#C6973F] mt-1 block">{((stats.totalDisbursements / stats.totalCollections) * 100).toFixed(1)}%</span>
        </div>
        <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-card">
          <span className="text-slate-400 text-[10px] font-bold uppercase block">Reserve Surplus</span>
          <span className="text-xl font-black text-slate-900 mt-1 block">{formatCurrency(stats.totalCollections - stats.totalDisbursements)}</span>
        </div>
      </div>
    </div>
  );
}
