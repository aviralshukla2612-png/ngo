'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/utils';
import { ChartNoAxesCombined } from 'lucide-react';

export default function MemberReportsPage() {
  const { members, stats } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Member Analytics & Reports"
        subtitle="Statistical distribution of members across tiers, districts, and active subscription status"
        breadcrumbs={[
          { label: 'Documents & Reports', href: '/documents/bonds' },
          { label: 'Member Reports' },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-card">
          <span className="text-slate-400 text-[10px] font-bold uppercase block">Total Members</span>
          <span className="text-2xl font-black text-[#17243B] mt-1 block">{stats.totalMembers.toLocaleString('en-IN')}</span>
          <span className="text-xs text-emerald-700 font-semibold">+3.2% growth</span>
        </div>
        <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-card">
          <span className="text-slate-400 text-[10px] font-bold uppercase block">Active Good Standing</span>
          <span className="text-2xl font-black text-emerald-700 mt-1 block">{(stats.totalMembers * 0.94).toFixed(0)}</span>
          <span className="text-xs text-slate-500 font-semibold">94% active covenant rate</span>
        </div>
        <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-card">
          <span className="text-slate-400 text-[10px] font-bold uppercase block">Average Monthly Subscription</span>
          <span className="text-2xl font-black text-[#C6973F] mt-1 block">₹450</span>
          <span className="text-xs text-slate-500 font-semibold">Across Silver & Gold tiers</span>
        </div>
      </div>
    </div>
  );
}
