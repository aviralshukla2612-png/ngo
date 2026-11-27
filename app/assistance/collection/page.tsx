'use client';

import React from 'react';
import Link from 'next/link';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/utils';
import { Wallet, Eye, HandCoins } from 'lucide-react';

export default function FundCollectionOverviewPage() {
  const { requests, openModal } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Fund Collection Overview"
        subtitle="Tracking of collection targets, mobilized amounts, and pending requirements across requests"
        breadcrumbs={[
          { label: 'Financial Assistance', href: '/assistance' },
          { label: 'Fund Collection' },
        ]}
      />

      <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Request ID</th>
                <th className="py-3 px-4">Beneficiary</th>
                <th className="py-3 px-4 text-right">Requested Amount</th>
                <th className="py-3 px-4 text-right">Collected Amount</th>
                <th className="py-3 px-4 text-right">Remaining Amount</th>
                <th className="py-3 px-4 text-center">Contributors</th>
                <th className="py-3 px-4">Collection Status</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {requests.map((r) => {
                const rem = Math.max(0, r.requestedAmount - r.collectedAmount);
                return (
                  <tr key={r.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-[#17243B]">{r.id}</td>
                    <td className="py-3 px-4 font-bold text-slate-900">{r.memberName}</td>
                    <td className="py-3 px-4 text-right font-bold text-slate-800">
                      {formatCurrency(r.requestedAmount)}
                    </td>
                    <td className="py-3 px-4 text-right font-black text-emerald-700">
                      {formatCurrency(r.collectedAmount)}
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-amber-800">
                      {formatCurrency(rem)}
                    </td>
                    <td className="py-3 px-4 text-center font-bold text-slate-700">
                      {r.contributors.length}
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                        {r.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => openModal('view-assistance', { requestId: r.id })}
                          className="p-1 text-slate-600 hover:text-[#17243B] hover:bg-slate-100 rounded transition-colors"
                          title="View Assistance Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openModal('add-fund', { requestId: r.id })}
                          className="p-1 text-[#C6973F] hover:text-[#996e23] rounded"
                          title="Add Fund"
                        >
                          <HandCoins className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
