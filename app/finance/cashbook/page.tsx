'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import { FolderOpen } from 'lucide-react';

export default function CashbookPage() {
  const { payments } = useApp();
  const cashEntries = payments.filter((p) => p.mode === 'Cash');

  return (
    <div className="space-y-6">
      <PageHeader
        title="Daily Physical Cashbook"
        subtitle="Tracking of physical currency handovers by field agents and counter cash receipts"
        breadcrumbs={[
          { label: 'Finance & Accounts', href: '/finance/payments' },
          { label: 'Cashbook' },
        ]}
      />

      <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Receipt #</th>
                <th className="py-3 px-4">Particulars</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4 text-right">Cash Received</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Custodian / Agent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {cashEntries.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-[#17243B]">{c.receiptNo || c.reference}</td>
                  <td className="py-3 px-4 font-bold text-slate-900">{c.memberName}</td>
                  <td className="py-3 px-4">{c.type}</td>
                  <td className="py-3 px-4 text-right font-black text-emerald-700">{formatCurrency(c.amount)}</td>
                  <td className="py-3 px-4 text-slate-600">{formatDate(c.date)}</td>
                  <td className="py-3 px-4 font-semibold text-slate-600">{c.collectedBy || 'Field Agent'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
