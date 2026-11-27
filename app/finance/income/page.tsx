'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/utils';
import { ChartNoAxesCombined } from 'lucide-react';

export default function IncomeReportPage() {
  const { stats } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Income & Inflow Analysis"
        subtitle="Breakdown of community revenue, membership fees and philanthropic support"
        breadcrumbs={[
          { label: 'Finance & Accounts', href: '/finance/payments' },
          { label: 'Income Report' },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-card">
          <span className="text-[10px] text-slate-400 font-bold uppercase block">Total Income Mobilized</span>
          <div className="text-xl font-black text-emerald-700 mt-1">{formatCurrency(stats.totalCollections)}</div>
        </div>
        <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-card">
          <span className="text-[10px] text-slate-400 font-bold uppercase block">Membership Subscriptions</span>
          <div className="text-xl font-black text-amber-700 mt-1">{formatCurrency(stats.totalCollections * 0.42)}</div>
        </div>
        <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-card">
          <span className="text-[10px] text-slate-400 font-bold uppercase block">Assistance Contributions</span>
          <div className="text-xl font-black text-indigo-700 mt-1">{formatCurrency(stats.totalCollections * 0.38)}</div>
        </div>
      </div>
    </div>
  );
}
