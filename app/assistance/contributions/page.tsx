'use client';

import React, { useState } from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Search, HandCoins, ReceiptText, PlusCircle, Download } from 'lucide-react';
import { generatePaymentReceiptPDF, downloadPdf } from '@/lib/pdf-generator';

export default function MemberContributionsPage() {
  const { contributions, openModal, settings } = useApp();
  const [search, setSearch] = useState('');

  const filtered = contributions.filter((c) =>
    c.contributorName.toLowerCase().includes(search.toLowerCase()) ||
    c.beneficiaryName.toLowerCase().includes(search.toLowerCase()) ||
    c.receiptNo.toLowerCase().includes(search.toLowerCase()) ||
    c.requestId.toLowerCase().includes(search.toLowerCase())
  );

  const handleDownloadReceipt = (c: any) => {
    const doc = generatePaymentReceiptPDF(
      {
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
      },
      settings
    );
    downloadPdf(doc, `Contribution_${c.receiptNo}.pdf`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Member Contributions"
        subtitle="Record, view, filter and export assistance contributions received from members & community drives"
        breadcrumbs={[
          { label: 'Financial Assistance', href: '/assistance' },
          { label: 'Contributions' },
        ]}
        actions={
          <button
            onClick={() => openModal('add-fund')}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#C6973F] hover:bg-[#b58632] text-white text-xs font-bold rounded-lg shadow-gold-glow transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ Add Contribution</span>
          </button>
        }
      />

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-card flex items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search contributor, beneficiary, receipt no..."
            className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Receipt #</th>
                <th className="py-3 px-4">Contributor</th>
                <th className="py-3 px-4">Assisted Beneficiary</th>
                <th className="py-3 px-4">Request Ref</th>
                <th className="py-3 px-4 text-right">Amount</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Mode & Ref</th>
                <th className="py-3 px-4 text-center">Receipt PDF</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-[#17243B]">{c.receiptNo}</td>
                  <td className="py-3 px-4">
                    <div className="font-bold text-slate-900">{c.contributorName}</div>
                    {c.contributorMemberId && (
                      <span className="text-[10px] text-slate-400 font-mono">({c.contributorMemberId})</span>
                    )}
                  </td>
                  <td className="py-3 px-4 font-semibold text-slate-800">{c.beneficiaryName}</td>
                  <td className="py-3 px-4 font-mono text-slate-600">{c.requestId}</td>
                  <td className="py-3 px-4 text-right font-black text-emerald-700">
                    {formatCurrency(c.amount)}
                  </td>
                  <td className="py-3 px-4 text-slate-600">{formatDate(c.date)}</td>
                  <td className="py-3 px-4 text-slate-600 font-medium">
                    {c.paymentMode} ({c.reference})
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => handleDownloadReceipt(c)}
                      className="p-1 text-[#C6973F] hover:text-[#996e23] hover:bg-amber-50 rounded"
                      title="Download PDF Receipt"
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
