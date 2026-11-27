'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Landmark, Download } from 'lucide-react';
import { generateDisbursementVoucherPDF, downloadPdf } from '@/lib/pdf-generator';

export default function BeneficiaryPaymentsPage() {
  const { disbursements, settings } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Beneficiary Payments Ledger"
        subtitle="Record of direct electronic bank transfers remitted into verified beneficiary accounts"
        breadcrumbs={[
          { label: 'Finance & Accounts', href: '/finance/payments' },
          { label: 'Beneficiary Payments' },
        ]}
      />

      <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Voucher No.</th>
                <th className="py-3 px-4">Beneficiary Name</th>
                <th className="py-3 px-4">Bank & Account</th>
                <th className="py-3 px-4 text-right">Disbursed Amount</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">UTR Ref</th>
                <th className="py-3 px-4 text-center">Voucher PDF</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {disbursements.map((d) => (
                <tr key={d.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-[#17243B]">{d.voucherNo}</td>
                  <td className="py-3 px-4 font-bold text-slate-900">{d.beneficiaryName}</td>
                  <td className="py-3 px-4 font-medium text-slate-700">{d.bankName} (A/C: {d.accountNumber.slice(-4)})</td>
                  <td className="py-3 px-4 text-right font-black text-emerald-700">{formatCurrency(d.amount)}</td>
                  <td className="py-3 px-4 text-slate-600">{formatDate(d.date)}</td>
                  <td className="py-3 px-4 font-mono text-[11px] text-slate-600">{d.utr}</td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => {
                        const doc = generateDisbursementVoucherPDF(d, settings);
                        downloadPdf(doc, `Voucher_${d.voucherNo}.pdf`);
                      }}
                      className="p-1 text-emerald-700 hover:bg-emerald-50 rounded"
                    >
                      <Download className="w-4 h-4 mx-auto" />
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
