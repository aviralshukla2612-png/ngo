'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import { BadgePercent } from 'lucide-react';

export default function AgentCommissionPaymentsPage() {
  const { payments } = useApp();
  const commPayments = payments.filter((p) => p.type === 'Agent Commission');

  return (
    <div className="space-y-6">
      <PageHeader
        title="Agent Commission Settlements"
        subtitle="History of incentive and enrollment commission vouchers paid to field agents"
        breadcrumbs={[
          { label: 'Finance & Accounts', href: '/finance/payments' },
          { label: 'Commission Payments' },
        ]}
      />

      <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Transaction ID</th>
                <th className="py-3 px-4">Agent Name</th>
                <th className="py-3 px-4 text-right">Commission Amount</th>
                <th className="py-3 px-4">Payment Date</th>
                <th className="py-3 px-4">Payment Mode</th>
                <th className="py-3 px-4">Reference No.</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {commPayments.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-[#17243B]">{p.transactionId}</td>
                  <td className="py-3 px-4 font-bold text-slate-900">{p.memberName}</td>
                  <td className="py-3 px-4 text-right font-black text-amber-800">{formatCurrency(p.amount)}</td>
                  <td className="py-3 px-4 text-slate-600">{formatDate(p.date)}</td>
                  <td className="py-3 px-4 font-medium text-slate-700">{p.mode}</td>
                  <td className="py-3 px-4 font-mono text-[11px] text-slate-500">{p.reference}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
