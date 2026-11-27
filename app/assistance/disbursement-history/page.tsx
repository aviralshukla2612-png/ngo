'use client';

import React, { useState } from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Search, Landmark, Download } from 'lucide-react';
import { generateDisbursementVoucherPDF, downloadPdf } from '@/lib/pdf-generator';

export default function DisbursementHistoryPage() {
  const { disbursements, settings } = useApp();
  const [search, setSearch] = useState('');

  const filtered = disbursements.filter((d) =>
    d.beneficiaryName.toLowerCase().includes(search.toLowerCase()) ||
    d.voucherNo.toLowerCase().includes(search.toLowerCase()) ||
    d.bankName.toLowerCase().includes(search.toLowerCase()) ||
    d.utr.toLowerCase().includes(search.toLowerCase())
  );

  const handleDownload = (d: any) => {
    const doc = generateDisbursementVoucherPDF(d, settings);
    downloadPdf(doc, `Disbursement_${d.voucherNo}.pdf`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Disbursement History & Vouchers"
        subtitle="Complete audit trail of all electronic fund transfers directly remitted to beneficiary bank accounts"
        breadcrumbs={[
          { label: 'Financial Assistance', href: '/assistance' },
          { label: 'Disbursement History' },
        ]}
      />

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-card flex items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search voucher no, beneficiary, bank or UTR..."
            className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Voucher No.</th>
                <th className="py-3 px-4">Beneficiary Account</th>
                <th className="py-3 px-4">Bank Name & IFSC</th>
                <th className="py-3 px-4 text-right">Disbursed Amount</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Transfer Method</th>
                <th className="py-3 px-4">UTR Reference</th>
                <th className="py-3 px-4 text-center">Voucher PDF</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((d) => (
                <tr key={d.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-[#17243B]">{d.voucherNo}</td>
                  <td className="py-3 px-4">
                    <div className="font-bold text-slate-900">{d.beneficiaryName}</div>
                    <div className="text-[10px] text-slate-400 font-mono">A/C: {d.accountNumber}</div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-semibold text-slate-800">{d.bankName}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{d.ifsc}</div>
                  </td>
                  <td className="py-3 px-4 text-right font-black text-emerald-700">
                    {formatCurrency(d.amount)}
                  </td>
                  <td className="py-3 px-4 text-slate-600">{formatDate(d.date)}</td>
                  <td className="py-3 px-4 font-medium text-slate-600">{d.method}</td>
                  <td className="py-3 px-4 font-mono text-[11px] text-slate-600">{d.utr}</td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => handleDownload(d)}
                      className="p-1 text-emerald-700 hover:text-emerald-900 hover:bg-emerald-50 rounded"
                      title="Download Disbursement Voucher PDF"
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
