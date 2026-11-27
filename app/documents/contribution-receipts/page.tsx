'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import { HandCoins } from 'lucide-react';

export default function DocumentContributionReceiptsPage() {
  const { contributions, openModal } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Contribution Receipts Repository"
        subtitle="Official acknowledgments issued to contributing members and donor partners"
        breadcrumbs={[
          { label: 'Documents & Reports', href: '/documents/bonds' },
          { label: 'Contribution Receipts' },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {contributions.map((c) => (
          <div key={c.id} className="bg-white rounded-xl border border-slate-200 shadow-card p-5 space-y-3 text-xs">
            <div className="flex items-center justify-between border-b pb-2">
              <span className="font-mono font-bold text-[#17243B] flex items-center gap-1.5">
                <HandCoins className="w-4 h-4 text-emerald-700" />
                {c.receiptNo}
              </span>
              <span className="text-[10px] text-slate-400">{formatDate(c.date)}</span>
            </div>

            <div>
              <span className="text-slate-400 text-[10px] font-bold uppercase block">Contributor</span>
              <div className="font-bold text-slate-900 text-sm">{c.contributorName}</div>
              <span className="text-[11px] text-slate-500">For {c.beneficiaryName} ({c.requestId})</span>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <span className="font-black text-emerald-700 text-sm">{formatCurrency(c.amount)}</span>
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
                className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded"
              >
                View
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
