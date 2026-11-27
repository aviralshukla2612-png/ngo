'use client';

import React, { useState } from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Search, CreditCard, ReceiptText, Download } from 'lucide-react';

export default function MemberPaymentHistoryPage() {
  const { payments, openModal } = useApp();
  const [search, setSearch] = useState('');

  const filtered = payments.filter((p) =>
    p.memberName.toLowerCase().includes(search.toLowerCase()) ||
    p.reference.toLowerCase().includes(search.toLowerCase()) ||
    p.receiptNo?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Member Payment History"
        subtitle="Audit trail of registration fees, subscription installments, EMI collections and assistance contributions"
        breadcrumbs={[
          { label: 'Member Management', href: '/members' },
          { label: 'Payment History' },
        ]}
      />

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-card flex items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by payer, receipt no or reference..."
            className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Transaction ID</th>
                <th className="py-3 px-4">Member / Payer</th>
                <th className="py-3 px-4">Payment Category</th>
                <th className="py-3 px-4 text-right">Amount</th>
                <th className="py-3 px-4">Payment Mode</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Reference No.</th>
                <th className="py-3 px-4 text-center">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-[#17243B]">{p.transactionId}</td>
                  <td className="py-3 px-4">
                    <div className="font-bold text-slate-900">{p.memberName}</div>
                    {p.memberId && <div className="text-[10px] text-slate-400 font-mono">({p.memberId})</div>}
                  </td>
                  <td className="py-3 px-4 font-semibold text-slate-800">
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-800 text-[10px]">
                      {p.type}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-black text-emerald-700">
                    {formatCurrency(p.amount)}
                  </td>
                  <td className="py-3 px-4 font-medium text-slate-600">{p.mode}</td>
                  <td className="py-3 px-4 text-slate-600">{formatDate(p.date)}</td>
                  <td className="py-3 px-4 font-mono text-[11px] text-slate-500">{p.reference}</td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() =>
                        openModal('view-receipt', {
                          receiptNo: p.receiptNo || 'REC-HIST-001',
                          date: p.date,
                          memberId: p.memberId,
                          memberName: p.memberName,
                          purpose: p.type,
                          amount: p.amount,
                          paymentMode: p.mode,
                          refNo: p.reference,
                          collectedBy: p.collectedBy || 'Admin Desk',
                        })
                      }
                      className="p-1.5 text-[#C6973F] hover:text-[#996e23] hover:bg-amber-50 rounded"
                      title="View Official Receipt"
                    >
                      <ReceiptText className="w-4 h-4 mx-auto" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
