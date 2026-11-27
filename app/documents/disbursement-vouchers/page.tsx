'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Landmark, Download } from 'lucide-react';
import { generateDisbursementVoucherPDF, downloadPdf } from '@/lib/pdf-generator';

export default function DocumentDisbursementVouchersPage() {
  const { disbursements, settings } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Beneficiary Disbursement Vouchers"
        subtitle="Electronic bank settlement vouchers with bank UTR and trustee attestation"
        breadcrumbs={[
          { label: 'Documents & Reports', href: '/documents/bonds' },
          { label: 'Disbursement Vouchers' },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {disbursements.map((d) => (
          <div key={d.id} className="bg-white rounded-xl border border-slate-200 shadow-card p-5 space-y-3 text-xs">
            <div className="flex items-center justify-between border-b pb-2">
              <span className="font-mono font-bold text-[#17243B] flex items-center gap-1.5">
                <Landmark className="w-4 h-4 text-emerald-700" />
                {d.voucherNo}
              </span>
              <span className="text-[10px] text-slate-400">{formatDate(d.date)}</span>
            </div>

            <div>
              <span className="text-slate-400 text-[10px] font-bold uppercase block">Beneficiary</span>
              <div className="font-bold text-slate-900 text-sm">{d.beneficiaryName}</div>
              <span className="text-[11px] text-slate-500">{d.bankName} • UTR: {d.utr}</span>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <span className="font-black text-emerald-700 text-sm">{formatCurrency(d.amount)}</span>
              <button
                onClick={() => {
                  const doc = generateDisbursementVoucherPDF(d, settings);
                  downloadPdf(doc, `Voucher_${d.voucherNo}.pdf`);
                }}
                className="flex items-center gap-1 px-3 py-1 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
