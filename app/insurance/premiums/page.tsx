'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Wallet, ReceiptText } from 'lucide-react';

export default function InsurancePremiumCollectionPage() {
  const { insurancePolicies, recordInsurancePremium, openModal } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Insurance Premium Collection"
        subtitle="Record monthly premium collections and issue official acknowledgement receipts"
        breadcrumbs={[
          { label: 'Insurance Management', href: '/insurance/plans' },
          { label: 'Premium Collection' },
        ]}
      />

      <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Policy #</th>
                <th className="py-3 px-4">Member Name</th>
                <th className="py-3 px-4 text-right">Premium Due</th>
                <th className="py-3 px-4">Last Collected Date</th>
                <th className="py-3 px-4">Last Receipt</th>
                <th className="py-3 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {insurancePolicies.map((pol) => {
                const latest = pol.premiumHistory[0];
                return (
                  <tr key={pol.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-[#17243B]">{pol.policyNumber}</td>
                    <td className="py-3 px-4 font-bold text-slate-900">{pol.memberName}</td>
                    <td className="py-3 px-4 text-right font-black text-emerald-700">{formatCurrency(pol.premiumAmount)}</td>
                    <td className="py-3 px-4 text-slate-600">{latest ? formatDate(latest.date) : 'N/A'}</td>
                    <td className="py-3 px-4 font-mono text-[11px] text-slate-500">{latest?.receiptNo || '—'}</td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => {
                            recordInsurancePremium(pol.id, pol.premiumAmount, 'Cash', 'CASH-REC');
                          }}
                          className="px-2.5 py-1 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded text-[11px]"
                        >
                          Collect Premium
                        </button>
                        {latest && (
                          <button
                            onClick={() =>
                              openModal('view-receipt', {
                                receiptNo: latest.receiptNo,
                                date: latest.date,
                                memberId: pol.memberId,
                                memberName: pol.memberName,
                                scheme: pol.planName,
                                purpose: 'Insurance Premium Monthly Renewal',
                                amount: latest.amount,
                                paymentMode: latest.mode,
                                refNo: 'PREMIUM-COLLECT',
                                collectedBy: 'Admin Desk',
                              })
                            }
                            className="p-1 text-[#C6973F] hover:bg-amber-50 rounded"
                            title="View Receipt"
                          >
                            <ReceiptText className="w-4 h-4" />
                          </button>
                        )}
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
