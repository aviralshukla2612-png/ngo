'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Coins } from 'lucide-react';

export default function AllCollectionsPage() {
  const { payments } = useApp();
  const collections = payments.filter(
    (p) => p.type !== 'Beneficiary Disbursement' && p.type !== 'Office Expense'
  );
  const totalCollections = collections.reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="All Welfare Collections"
        subtitle={`Cumulative collections mobilized across memberships, subscriptions, schemes & contributions`}
        breadcrumbs={[
          { label: 'Finance & Accounts', href: '/finance/payments' },
          { label: 'All Collections' },
        ]}
      />

      <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-card flex items-center justify-between">
        <div>
          <span className="text-[10px] text-slate-400 font-bold uppercase block">Total Collections Mobilized</span>
          <div className="text-2xl font-black text-emerald-700 mt-1">{formatCurrency(totalCollections)}</div>
        </div>
        <span className="text-xs font-semibold px-3 py-1 bg-emerald-50 text-emerald-800 rounded-full border border-emerald-200">
          {collections.length} Collection Transactions
        </span>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Receipt #</th>
                <th className="py-3 px-4">Payer / Member</th>
                <th className="py-3 px-4">Collection Head</th>
                <th className="py-3 px-4 text-right">Amount</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Mode</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {collections.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-[#17243B]">{c.receiptNo || c.reference}</td>
                  <td className="py-3 px-4 font-bold text-slate-900">{c.memberName}</td>
                  <td className="py-3 px-4">{c.type}</td>
                  <td className="py-3 px-4 text-right font-black text-emerald-700">{formatCurrency(c.amount)}</td>
                  <td className="py-3 px-4 text-slate-600">{formatDate(c.date)}</td>
                  <td className="py-3 px-4 font-medium">{c.mode}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
