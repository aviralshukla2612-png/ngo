'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import {
  HandHeart,
  HandCoins,
  Landmark,
  User,
  Clock,
  CheckCircle2,
  ReceiptText,
  FileBadge,
  Sparkles,
  Download,
  AlertCircle,
  Building2,
} from 'lucide-react';
import { generatePaymentReceiptPDF, generateDisbursementVoucherPDF, downloadPdf } from '@/lib/pdf-generator';

export default function AssistanceRequestDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const { id } = resolvedParams;
  const { requests, openModal, settings } = useApp();

  const request = requests.find((r) => r.id === id) || requests[0];

  if (!request) {
    return <div className="p-8 text-center text-slate-500">Request not found.</div>;
  }

  const remaining = Math.max(0, request.requestedAmount - request.collectedAmount);
  const availableToDisburse = Math.max(0, request.collectedAmount - request.disbursedAmount);
  const percent = Math.min(100, Math.round((request.collectedAmount / request.requestedAmount) * 100));

  const handleDownloadContributionReceipt = (c: any) => {
    const doc = generatePaymentReceiptPDF(
      {
        receiptNo: c.receiptNo || 'REC-CON-001',
        date: c.date,
        memberId: c.memberId,
        memberName: c.name,
        scheme: `Assistance Fund for ${request.memberName}`,
        purpose: `Contribution towards Request ${request.id}`,
        amount: c.amount,
        paymentMode: c.mode,
        refNo: c.refNo,
        collectedBy: 'Admin Desk',
      },
      settings
    );
    downloadPdf(doc, `Contribution_Receipt_${c.receiptNo}.pdf`);
  };

  const handleDownloadDisbursementVoucher = (d: any) => {
    const doc = generateDisbursementVoucherPDF(
      {
        id: d.id,
        requestId: request.id,
        memberId: request.memberId,
        beneficiaryName: d.accountHolder,
        bankName: d.bankName,
        accountHolder: d.accountHolder,
        accountNumber: d.accountNumber,
        ifsc: d.ifsc,
        amount: d.amount,
        date: d.date,
        method: 'RTGS / Bank Transfer',
        utr: d.utr,
        voucherNo: d.voucherNo,
        remarks: d.remarks,
      },
      settings
    );
    downloadPdf(doc, `Disbursement_Voucher_${d.voucherNo}.pdf`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Request Details: ${request.id}`}
        subtitle={`${request.category} Assistance • Created for ${request.memberName}`}
        breadcrumbs={[
          { label: 'Financial Assistance', href: '/assistance' },
          { label: request.id },
        ]}
        actions={
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => openModal('add-fund', { requestId: request.id })}
              className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-[#17243B] to-[#263B59] hover:from-[#263B59] text-white text-xs font-bold rounded-lg shadow-md transition-all"
            >
              <HandCoins className="w-4 h-4 text-[#C6973F]" />
              <span>+ Add Fund (Contribution)</span>
            </button>

            <button
              onClick={() => openModal('disburse', { requestId: request.id })}
              disabled={availableToDisburse <= 0}
              className="flex items-center gap-1.5 px-4 py-2 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white text-xs font-bold rounded-lg shadow-md transition-all"
            >
              <Landmark className="w-4 h-4" />
              <span>Disburse Fund to Beneficiary</span>
            </button>
          </div>
        }
      />

      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-card">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Target Required</span>
          <div className="text-xl font-black text-[#17243B] mt-1">{formatCurrency(request.requestedAmount)}</div>
          <span className="text-[11px] text-slate-500 font-medium">Need Date: {formatDate(request.needDate)}</span>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-card">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Total Collected</span>
          <div className="text-xl font-black text-emerald-700 mt-1">{formatCurrency(request.collectedAmount)}</div>
          <span className="text-[11px] text-emerald-800 font-bold">{percent}% funded</span>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-card">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Available in Pool</span>
          <div className="text-xl font-black text-amber-700 mt-1">{formatCurrency(availableToDisburse)}</div>
          <span className="text-[11px] text-slate-500 font-medium">Ready for bank transfer</span>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-card">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Disbursed to Member</span>
          <div className="text-xl font-black text-blue-700 mt-1">{formatCurrency(request.disbursedAmount)}</div>
          <span className="text-[11px] text-slate-500 font-medium">Remaining need: {formatCurrency(remaining)}</span>
        </div>
      </div>

      {/* Funding Progress Visualizer Banner */}
      <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-card space-y-2">
        <div className="flex justify-between items-center text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-800">Collection Progress:</span>
            <span className="font-black text-emerald-700">{formatCurrency(request.collectedAmount)}</span>
            <span className="text-slate-400">of</span>
            <span className="font-bold text-slate-800">{formatCurrency(request.requestedAmount)}</span>
          </div>
          <span className="px-2.5 py-0.5 rounded-full font-bold text-xs bg-amber-50 text-amber-900 border border-amber-200">
            {request.status}
          </span>
        </div>

        <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200/80">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              percent >= 100 ? 'bg-emerald-500' : 'bg-gradient-to-r from-[#C6973F] to-emerald-500'
            }`}
            style={{ width: `${percent}%` }}
          />
        </div>

        <div className="flex justify-between text-[11px] text-slate-500">
          <span>{request.contributors.length} Contributions recorded</span>
          <span>{remaining === 0 ? 'Goal 100% Met' : `${formatCurrency(remaining)} to complete target`}</span>
        </div>
      </div>

      {/* Beneficiary Details & Purpose */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 bg-white rounded-xl border border-slate-200 shadow-card p-5 space-y-3 text-xs">
          <h3 className="font-bold text-[#17243B] text-sm border-b pb-2 flex items-center gap-2">
            <User className="w-4 h-4 text-[#C6973F]" />
            <span>Needy Beneficiary</span>
          </h3>
          <div className="flex items-center gap-3">
            <img src={request.memberPhoto} alt="" className="w-12 h-12 rounded-xl object-cover border" />
            <div>
              <div className="font-bold text-slate-900 text-sm">{request.memberName}</div>
              <div className="text-slate-500 font-mono">ID: {request.memberId}</div>
              <div className="text-slate-500">Mobile: {request.memberMobile}</div>
            </div>
          </div>
          <div className="pt-2 border-t border-slate-100 space-y-1 text-slate-600">
            <div><span className="font-semibold text-slate-700">Address: </span>{request.memberAddress}</div>
            <div><span className="font-semibold text-slate-700">Priority: </span>{request.priority} Level</div>
            <div><span className="font-semibold text-slate-700">Request Date: </span>{formatDate(request.requestDate)}</div>
          </div>
          <Link
            href={`/members/${request.memberId}`}
            className="block text-center py-1.5 bg-slate-100 hover:bg-slate-200 font-bold text-slate-700 rounded transition-colors text-[11px]"
          >
            View Full Member Profile
          </Link>
        </div>

        <div className="md:col-span-2 bg-white rounded-xl border border-slate-200 shadow-card p-5 space-y-3 text-xs">
          <h3 className="font-bold text-[#17243B] text-sm border-b pb-2">
            Assistance Purpose & Admin Background Verification
          </h3>
          <div className="p-3 bg-amber-50/60 rounded-lg border border-amber-200 text-slate-800 font-semibold text-xs leading-relaxed">
            {request.purpose}
          </div>
          <p className="text-slate-600 leading-relaxed text-xs">
            {request.description}
          </p>
        </div>
      </div>

      {/* Contributors Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HandCoins className="w-4 h-4 text-[#C6973F]" />
            <h3 className="font-bold text-slate-800 text-xs">Fund Contributors ({request.contributors.length})</h3>
          </div>
          <button
            onClick={() => openModal('add-fund', { requestId: request.id })}
            className="text-xs px-3 py-1 bg-[#17243B] text-white hover:bg-[#263B59] rounded font-semibold"
          >
            + Add Contribution
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-4">Contributor Source</th>
                <th className="py-2.5 px-4 text-right">Amount</th>
                <th className="py-2.5 px-4">Date</th>
                <th className="py-2.5 px-4">Payment Mode</th>
                <th className="py-2.5 px-4">Reference No.</th>
                <th className="py-2.5 px-4 text-center">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {request.contributors.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-slate-400">
                    No contributions added yet. Click "+ Add Fund" to record first contribution.
                  </td>
                </tr>
              ) : (
                request.contributors.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-2.5 px-4">
                      <div className="font-bold text-slate-900">{c.name}</div>
                      {c.isExternal ? (
                        <span className="text-[10px] text-amber-700 bg-amber-50 px-1.5 py-0.2 rounded font-semibold">
                          {c.sourceName || 'Externally Recorded NGO Collection'}
                        </span>
                      ) : (
                        <span className="text-[10px] text-slate-400 font-mono">
                          Member ID: {c.memberId || 'N/A'}
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-4 text-right font-black text-emerald-700">
                      {formatCurrency(c.amount)}
                    </td>
                    <td className="py-2.5 px-4 text-slate-600">{formatDate(c.date)}</td>
                    <td className="py-2.5 px-4 font-semibold text-slate-800">{c.mode}</td>
                    <td className="py-2.5 px-4 font-mono text-[11px] text-slate-500">{c.refNo}</td>
                    <td className="py-2.5 px-4 text-center">
                      <button
                        onClick={() => handleDownloadContributionReceipt(c)}
                        className="p-1 text-[#C6973F] hover:text-[#996e23] hover:bg-amber-50 rounded"
                        title="Download Contribution Receipt PDF"
                      >
                        <ReceiptText className="w-4 h-4 mx-auto" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Beneficiary Bank Disbursements Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Landmark className="w-4 h-4 text-emerald-700" />
            <h3 className="font-bold text-slate-800 text-xs">
              Beneficiary Direct Bank Remittances ({request.disbursements.length})
            </h3>
          </div>
          {availableToDisburse > 0 && (
            <button
              onClick={() => openModal('disburse', { requestId: request.id })}
              className="text-xs px-3 py-1 bg-emerald-700 hover:bg-emerald-800 text-white rounded font-semibold"
            >
              + Disburse Available Fund
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-4">Voucher No.</th>
                <th className="py-2.5 px-4">Beneficiary Account</th>
                <th className="py-2.5 px-4">Bank & IFSC</th>
                <th className="py-2.5 px-4 text-right">Transfer Amount</th>
                <th className="py-2.5 px-4">Date</th>
                <th className="py-2.5 px-4">Bank UTR Ref</th>
                <th className="py-2.5 px-4 text-center">Voucher PDF</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {request.disbursements.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-6 text-center text-slate-400">
                    No disbursements released yet. Funds are available for bank transfer above.
                  </td>
                </tr>
              ) : (
                request.disbursements.map((d) => (
                  <tr key={d.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-2.5 px-4 font-mono font-bold text-[#17243B]">{d.voucherNo}</td>
                    <td className="py-2.5 px-4">
                      <div className="font-bold text-slate-900">{d.accountHolder}</div>
                      <div className="text-[10px] text-slate-400 font-mono">A/C: {d.accountNumber}</div>
                    </td>
                    <td className="py-2.5 px-4">
                      <div className="font-semibold text-slate-800">{d.bankName}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{d.ifsc}</div>
                    </td>
                    <td className="py-2.5 px-4 text-right font-black text-emerald-700">
                      {formatCurrency(d.amount)}
                    </td>
                    <td className="py-2.5 px-4 text-slate-600">{formatDate(d.date)}</td>
                    <td className="py-2.5 px-4 font-mono text-[11px] text-slate-600">{d.utr}</td>
                    <td className="py-2.5 px-4 text-center">
                      <button
                        onClick={() => handleDownloadDisbursementVoucher(d)}
                        className="p-1 text-emerald-700 hover:text-emerald-900 hover:bg-emerald-50 rounded"
                        title="Download Disbursement Voucher PDF"
                      >
                        <Download className="w-4 h-4 mx-auto" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Activity Timeline */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-card p-5 space-y-3">
        <h3 className="font-bold text-slate-800 text-xs border-b pb-2 flex items-center gap-2">
          <Clock className="w-4 h-4 text-[#C6973F]" />
          <span>Audit Activity Timeline</span>
        </h3>
        <div className="space-y-3">
          {request.timeline.map((item) => (
            <div key={item.id} className="flex items-start gap-3 text-xs">
              <span className="w-2 h-2 rounded-full bg-[#C6973F] mt-1.5 flex-shrink-0" />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">{item.action}</span>
                  <span className="text-[10px] text-slate-400">{formatDate(item.date)}</span>
                </div>
                <p className="text-slate-600 mt-0.5">{item.note}</p>
                <span className="text-[10px] text-slate-400">Recorded by: {item.author}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
