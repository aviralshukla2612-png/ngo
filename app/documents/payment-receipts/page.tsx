'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import { ReceiptText } from 'lucide-react';

export default function DocumentPaymentReceiptsPage() {
  const { payments, openModal } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Payment Receipts Center"
        subtitle="Search, view and print receipts for all membership, subscription and scheme collections"
        breadcrumbs={[
          { label: 'Documents & Reports', href: '/documents/bonds' },
          { label: 'Payment Receipts' },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {payments.slice(0, 9).map((p) => (
          <div key={p.id} className="bg-white rounded-xl border border-slate-200 shadow-card p-5 space-y-3 text-xs">
            <div className="flex items-center justify-between border-b pb-2">
              <span className="font-mono font-bold text-[#17243B] flex items-center gap-1.5">
                <ReceiptText className="w-4 h-4 text-[#C6973F]" />
                {p.receiptNo || p.reference}
              </span>
              <span className="text-[10px] text-slate-400">{formatDate(p.date)}</span>
            </div>

            <div>
              <span className="text-slate-400 text-[10px] font-bold uppercase block">Payer</span>
              <div className="font-bold text-slate-900 text-sm">{p.memberName}</div>
              <span className="text-[11px] text-slate-500">{p.type}</span>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <span className="font-black text-emerald-700 text-sm">{formatCurrency(p.amount)}</span>
              <button
                onClick={() =>
                  openModal('view-receipt', {
                    receiptNo: p.receiptNo || 'REC-DOC-01',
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
                className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded"
              >
                View Receipt
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
