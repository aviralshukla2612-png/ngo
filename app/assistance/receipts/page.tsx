'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import { ReceiptText, Download } from 'lucide-react';
import { generatePaymentReceiptPDF, downloadPdf } from '@/lib/pdf-generator';

export default function AssistanceReceiptsPage() {
  const { contributions, settings, openModal } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Assistance Contribution Receipts"
        subtitle="Official acknowledgments generated for all donor and member assistance contributions"
        breadcrumbs={[
          { label: 'Financial Assistance', href: '/assistance' },
          { label: 'Receipts' },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {contributions.map((c) => (
          <div key={c.id} className="bg-white rounded-xl border border-slate-200 shadow-card p-5 space-y-3">
            <div className="flex items-center justify-between border-b pb-2">
              <span className="font-mono font-bold text-xs text-[#17243B] flex items-center gap-1.5">
                <ReceiptText className="w-3.5 h-3.5 text-[#C6973F]" />
                {c.receiptNo}
              </span>
              <span className="text-[10px] text-slate-400 font-semibold">{formatDate(c.date)}</span>
            </div>

            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Payer / Contributor</span>
              <div className="font-bold text-slate-900 text-sm">{c.contributorName}</div>
              <div className="text-[11px] text-slate-500 mt-0.5">Assistance for {c.beneficiaryName} ({c.requestId})</div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <span className="text-base font-black text-emerald-700">{formatCurrency(c.amount)}</span>
              <button
                onClick={() =>
                  openModal('view-receipt', {
                    receiptNo: c.receiptNo,
                    date: c.date,
                    memberId: c.contributorMemberId,
                    memberName: c.contributorName,
                    scheme: `Assistance Fund for ${c.beneficiaryName}`,
                    purpose: `Contribution towards Request ${c.requestId}`,
                    amount: c.amount,
                    paymentMode: c.paymentMode,
                    refNo: c.reference,
                    collectedBy: c.collectedBy,
                  })
                }
                className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded"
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
