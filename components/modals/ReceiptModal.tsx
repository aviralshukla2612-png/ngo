'use client';

import React from 'react';
import { X, Download, Printer, ReceiptText, Sparkles, CheckCircle2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { generatePaymentReceiptPDF, downloadPdf } from '@/lib/pdf-generator';
import { formatCurrency, formatDate, numberToWordsINR } from '@/lib/utils';

export const ReceiptModal: React.FC = () => {
  const { modal, closeModal, settings } = useApp();

  if (modal.type !== 'view-receipt' || !modal.data) return null;

  const data = modal.data;
  const receiptNo = data.receiptNo || 'REC-2024-1189';
  const date = data.date || '2024-11-24';
  const memberId = data.memberId || 'FM012345';
  const memberName = data.memberName || 'Rajesh Mehta';
  const scheme = data.scheme || 'Insurance Bima Payment';
  const purpose = data.purpose || 'Group Insurance Premium Renewal';
  const amount = data.amount || 500;
  const paymentMode = data.paymentMode || 'Cash';
  const refNo = data.refNo || 'TXN-8901';
  const collectedBy = data.collectedBy || 'Admin Desk';

  const handleDownload = () => {
    const doc = generatePaymentReceiptPDF(
      {
        receiptNo,
        date,
        memberId,
        memberName,
        scheme,
        purpose,
        amount,
        paymentMode,
        refNo,
        collectedBy,
      },
      settings
    );
    downloadPdf(doc, `${receiptNo}.pdf`);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[94vh] animate-in zoom-in-95">
        {/* Top Action Bar */}
        <div className="px-6 py-3.5 bg-[#17243B] text-white flex items-center justify-between no-print shrink-0">
          <div className="flex items-center gap-2">
            <ReceiptText className="w-4 h-4 text-[#C6973F]" />
            <span className="text-xs font-bold">Official Payment Receipt & Acknowledgement</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded transition-colors"
              title="Print Receipt"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#C6973F] hover:bg-[#b58632] text-white text-xs font-bold rounded-lg transition-colors shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>
            <button
              onClick={closeModal}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Receipt Document Container - Exact Match to Downloaded PDF Certificate Design */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-[#EEF2F6]">
          {/* Double Gold Decorative Border Frame */}
          <div className="bg-white rounded-lg border-[3px] border-[#C6973F] p-1.5 shadow-lg relative max-w-xl mx-auto">
            <div className="border border-[#17243B] p-5 sm:p-6 relative overflow-hidden bg-white">
              {/* Diagonal Watermark matching PDF */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.06] select-none">
                <span className="text-5xl sm:text-6xl font-black rotate-[-30deg] text-slate-900 tracking-widest">
                  DEMO PROTOTYPE
                </span>
              </div>

              {/* 1. Deep Navy Header Block */}
              <div className="bg-[#17243B] text-white text-center py-4 px-3 rounded-xs space-y-1 relative z-10 shadow-sm">
                <h1 className="text-base sm:text-lg font-black tracking-wide uppercase text-white font-serif">
                  {settings.orgName}
                </h1>
                <p className="text-xs font-semibold text-[#C6973F]">
                  {settings.tagline}
                </p>
                <div className="text-[10px] text-slate-300 font-normal pt-1 border-t border-slate-700/60 mt-1.5 flex flex-wrap items-center justify-center gap-x-2">
                  <span>Reg. No: <strong>{settings.regNumber}</strong></span>
                  <span>|</span>
                  <span>PAN: <strong>{settings.panNumber}</strong></span>
                  <span>|</span>
                  <span>Contact: <strong>{settings.contactNumber}</strong></span>
                </div>
              </div>

              {/* 2. Gold Certificate Title Ribbon */}
              <div className="mt-3 bg-[#C6973F] text-white text-center py-1.5 px-4 rounded-xs shadow-xs relative z-10">
                <span className="text-xs sm:text-sm font-bold tracking-widest uppercase">
                  OFFICIAL PAYMENT RECEIPT / ACKNOWLEDGEMENT
                </span>
              </div>

              {/* 3. Reference Row */}
              <div className="mt-4 flex items-center justify-between text-xs text-slate-800 font-bold border-b border-slate-200 pb-2 relative z-10">
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-500 font-medium">Receipt No:</span>
                  <span className="font-mono text-slate-900">{receiptNo}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-500 font-medium">Date:</span>
                  <span className="font-semibold text-slate-900">{formatDate(date)}</span>
                </div>
              </div>

              {/* 4. Structured Receipt Details Box */}
              <div className="mt-3.5 bg-[#F6F7FA] border border-slate-200 rounded-sm p-4 relative z-10 text-xs text-slate-800">
                <div className="space-y-2.5">
                  <div className="flex justify-between border-b border-slate-200/70 pb-1.5">
                    <span className="text-slate-500 font-medium">Member ID:</span>
                    <span className="font-mono font-bold text-slate-900">{memberId}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/70 pb-1.5">
                    <span className="text-slate-500 font-medium">Member / Payer Name:</span>
                    <strong className="text-slate-900 text-sm">{memberName}</strong>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/70 pb-1.5">
                    <span className="text-slate-500 font-medium">Scheme / Category:</span>
                    <span className="font-bold text-[#17243B]">{scheme}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/70 pb-1.5">
                    <span className="text-slate-500 font-medium">Payment Purpose:</span>
                    <span className="font-semibold text-slate-800">{purpose}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/70 pb-1.5">
                    <span className="text-slate-500 font-medium">Payment Mode & Ref:</span>
                    <span className="font-semibold text-slate-800">
                      {paymentMode} (Ref: {refNo})
                    </span>
                  </div>
                  <div className="flex justify-between pt-0.5">
                    <span className="text-slate-500 font-medium">Collected By:</span>
                    <span className="font-bold text-slate-800">{collectedBy}</span>
                  </div>
                </div>
              </div>

              {/* 5. Highlighted Amount Box (Matching PDF) */}
              <div className="mt-4 p-3 bg-[#E8F5EE] border-2 border-emerald-600 rounded-md relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-1 shadow-xs">
                <div>
                  <span className="text-[10px] font-bold uppercase text-emerald-800 block">
                    Amount Received (INR):
                  </span>
                  <span className="text-lg font-black text-emerald-800 font-mono tracking-tight">
                    {formatCurrency(amount)}
                  </span>
                </div>
                <div className="text-[11px] text-emerald-900 font-medium italic sm:text-right">
                  ({numberToWordsINR(amount)})
                </div>
              </div>

              {/* 6. Terms Notice */}
              <div className="mt-3 text-[9px] text-slate-500 leading-relaxed border-t border-slate-200 pt-2 relative z-10">
                <p>
                  * This is an official electronic payment receipt issued under the NGO Foundation Welfare Management Platform. Verified payments are credited directly towards member subscription / welfare pool.
                </p>
              </div>

              {/* 7. Seals and Official Signatures (Exact Match to PDF) */}
              <div className="mt-5 pt-3 border-t border-slate-200 flex items-end justify-between relative z-10">
                {/* Official Circular Gold Seal */}
                <div className="w-20 h-20 rounded-full border-2 border-[#C6973F] p-1 flex items-center justify-center shrink-0">
                  <div className="w-full h-full rounded-full border border-dashed border-[#C6973F] flex flex-col items-center justify-center text-center p-1">
                    <span className="text-[6.5px] font-black text-[#C6973F] uppercase tracking-tighter leading-tight">
                      FOUNDATION
                    </span>
                    <span className="text-[6.5px] font-black text-[#C6973F] uppercase tracking-tighter leading-tight">
                      MANAGEMENT
                    </span>
                    <span className="text-[5.5px] font-bold text-[#17243B] uppercase mt-0.5">
                      OFFICIAL SEAL
                    </span>
                    <span className="text-[5.5px] font-bold text-[#C6973F]">* DEMO *</span>
                  </div>
                </div>

                {/* Payer Signature Area */}
                <div className="text-center pb-2">
                  <div className="w-24 h-5 border-b border-slate-300 mx-auto" />
                  <span className="text-[9px] text-slate-400 block mt-1">Payer Signature</span>
                </div>

                {/* Authorized Signatory */}
                <div className="text-center pb-1">
                  <div className="font-serif italic text-sm text-slate-900 font-bold mb-0.5">
                    {settings.authorizedSignatory || 'Suresh Chandra Sharma'}
                  </div>
                  <div className="w-32 h-0.5 bg-slate-300 mx-auto" />
                  <span className="text-[8.5px] text-slate-500 uppercase font-bold block mt-1">
                    {settings.signatoryDesignation || 'Chief Managing Trustee'}
                  </span>
                  <span className="text-[7.5px] text-slate-400 uppercase tracking-widest block">
                    Authorized Signatory
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
