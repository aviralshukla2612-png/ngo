'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/utils';

export default function EmiReportsPage() {
  const { bulkEmiRecords } = useApp();

  const totalEmiDue = bulkEmiRecords.reduce((sum, e) => sum + e.emiAmount, 0);
  const totalEmiCollected = bulkEmiRecords.reduce((sum, e) => sum + e.paidAmount, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Monthly EMI Collection Report"
        subtitle="Tracking installment recovery ratios across Marriage, Suraksha Bima, and Mayra schemes"
        breadcrumbs={[
          { label: 'Documents & Reports', href: '/documents/bonds' },
          { label: 'EMI Reports' },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-card">
          <span className="text-slate-400 text-[10px] font-bold uppercase block">Total EMI Due</span>
          <span className="text-xl font-black text-slate-900 mt-1 block">{formatCurrency(totalEmiDue)}</span>
        </div>
        <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-card">
          <span className="text-slate-400 text-[10px] font-bold uppercase block">Total EMI Recovered</span>
          <span className="text-xl font-black text-emerald-700 mt-1 block">{formatCurrency(totalEmiCollected)}</span>
        </div>
        <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-card">
          <span className="text-slate-400 text-[10px] font-bold uppercase block">Recovery Efficiency</span>
          <span className="text-xl font-black text-[#C6973F] mt-1 block">{((totalEmiCollected / totalEmiDue) * 100).toFixed(0)}%</span>
        </div>
      </div>
    </div>
  );
}
