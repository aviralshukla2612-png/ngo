'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/utils';
import { Wallet, Landmark, HandCoins, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function FundManagementPage() {
  const { requests, stats } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Fund Management"
        subtitle="Manage community assistance corpus, project allocations and disbursement execution"
        breadcrumbs={[
          { label: 'Finance & Accounts', href: '/finance/payments' },
          { label: 'Fund Management' },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-card">
          <span className="text-[10px] text-slate-400 font-bold uppercase block">Total Collections</span>
          <div className="text-xl font-black text-emerald-700 mt-1">{formatCurrency(stats.totalCollections)}</div>
          <p className="text-[11px] text-slate-500 mt-1">Community funds mobilized</p>
        </div>
        <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-card">
          <span className="text-[10px] text-slate-400 font-bold uppercase block">Total Disbursed</span>
          <div className="text-xl font-black text-blue-700 mt-1">{formatCurrency(stats.totalDisbursements)}</div>
          <p className="text-[11px] text-slate-500 mt-1">Paid to needy members</p>
        </div>
        <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-card">
          <span className="text-[10px] text-slate-400 font-bold uppercase block">Net Available Corpus</span>
          <div className="text-xl font-black text-[#C6973F] mt-1">{formatCurrency(stats.totalCollections - stats.totalDisbursements)}</div>
          <p className="text-[11px] text-slate-500 mt-1">Reserved for ongoing welfare requests</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-card p-5 space-y-3 text-xs">
        <h3 className="font-bold text-slate-800 text-sm">Active Assistance Request Funds</h3>
        <div className="divide-y divide-slate-100">
          {requests.slice(0, 5).map((r) => (
            <div key={r.id} className="py-2.5 flex items-center justify-between">
              <div>
                <span className="font-mono font-bold text-[#17243B]">{r.id}</span> — {r.memberName}
                <span className="text-slate-400 block text-[11px]">{r.purpose}</span>
              </div>
              <div className="text-right">
                <span className="font-bold text-emerald-700 block">{formatCurrency(r.collectedAmount)}</span>
                <span className="text-[10px] text-slate-500">Target: {formatCurrency(r.requestedAmount)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
