'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Receipt } from 'lucide-react';

export default function ExpensesPage() {
  const { payments } = useApp();
  const expenses = payments.filter((p) => p.type === 'Office Expense');

  return (
    <div className="space-y-6">
      <PageHeader
        title="Operational Expenses"
        subtitle="Audit tracking of foundation overheads, printing, certificate parchment and logistics"
        breadcrumbs={[
          { label: 'Finance & Accounts', href: '/finance/payments' },
          { label: 'Expenses' },
        ]}
      />

      <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Voucher No.</th>
                <th className="py-3 px-4">Expense Head</th>
                <th className="py-3 px-4 text-right">Amount</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Payment Mode</th>
                <th className="py-3 px-4">Remarks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {expenses.map((e) => (
                <tr key={e.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-[#17243B]">{e.voucherNo || e.reference}</td>
                  <td className="py-3 px-4 font-bold text-slate-900">{e.memberName}</td>
                  <td className="py-3 px-4 text-right font-black text-rose-700">{formatCurrency(e.amount)}</td>
                  <td className="py-3 px-4 text-slate-600">{formatDate(e.date)}</td>
                  <td className="py-3 px-4 font-medium">{e.mode}</td>
                  <td className="py-3 px-4 text-slate-600">{e.remarks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
