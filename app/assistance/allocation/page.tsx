'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/utils';
import { PieChart, Landmark, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function FundAllocationPage() {
  const { requests } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Fund Allocation & Utilization"
        subtitle="Clear distinction between collected money, committed allocations and actually disbursed grants"
        breadcrumbs={[
          { label: 'Financial Assistance', href: '/assistance' },
          { label: 'Fund Allocation' },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {requests.map((r) => {
          const available = Math.max(0, r.collectedAmount - r.disbursedAmount);
          return (
            <div key={r.id} className="bg-white rounded-xl border border-slate-200 shadow-card p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-xs text-[#17243B]">{r.id}</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                  {r.category}
                </span>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 text-sm">{r.memberName}</h4>
                <p className="text-[11px] text-slate-500 truncate">{r.purpose}</p>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Collected:</span>
                  <span className="font-bold text-slate-800">{formatCurrency(r.collectedAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Disbursed to Bank:</span>
                  <span className="font-bold text-blue-700">{formatCurrency(r.disbursedAmount)}</span>
                </div>
                <div className="flex justify-between bg-emerald-50 p-1.5 rounded">
                  <span className="font-bold text-emerald-900">Available to Disburse:</span>
                  <span className="font-black text-emerald-700">{formatCurrency(available)}</span>
                </div>
              </div>

              <Link
                href={`/assistance/${r.id}`}
                className="w-full py-1.5 bg-[#17243B] text-white hover:bg-[#263B59] rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <span>Manage Fund</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
