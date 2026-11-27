'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Landmark } from 'lucide-react';

export default function BankTransactionsPage() {
  const { payments, disbursements } = useApp();
  const bankEntries = payments.filter((p) => p.mode !== 'Cash');

  return (
    <div className="space-y-6">
      <PageHeader
        title="Bank Transactions & Reconciliation"
        subtitle="Electronic banking transactions, NEFT/RTGS credits and direct beneficiary debits"
        breadcrumbs={[
          { label: 'Finance & Accounts', href: '/finance/payments' },
          { label: 'Bank Transactions' },
        ]}
      />

      <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Transaction Ref</th>
                <th className="py-3 px-4">Account / Counterparty</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4 text-right">Credit / Debit</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Channel</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {bankEntries.map((b) => (
                <tr key={b.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-[#17243B]">{b.reference}</td>
                  <td className="py-3 px-4 font-bold text-slate-900">{b.memberName}</td>
                  <td className="py-3 px-4">{b.type}</td>
                  <td className="py-3 px-4 text-right font-black text-emerald-700">
                    {formatCurrency(b.amount)}
                  </td>
                  <td className="py-3 px-4 text-slate-600">{formatDate(b.date)}</td>
                  <td className="py-3 px-4 font-medium text-slate-700">{b.mode}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
