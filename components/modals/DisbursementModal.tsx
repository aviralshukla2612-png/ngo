'use client';

import React, { useState } from 'react';
import { X, Landmark, AlertCircle, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export const DisbursementModal: React.FC = () => {
  const { modal, closeModal, requests, disburseFundToBeneficiary, openModal } = useApp();

  const targetRequestId = modal.data?.requestId || requests[0]?.id || 'REQ-0141';
  const targetReq = requests.find((r) => r.id === targetRequestId) || requests[0];

  const availableFund = (targetReq?.collectedAmount || 0) - (targetReq?.disbursedAmount || 0);

  const [bankName, setBankName] = useState('State Bank of India');
  const [accountHolder, setAccountHolder] = useState(targetReq?.memberName || 'Pooja Sharma');
  const [accountNumber, setAccountNumber] = useState('39100010091823');
  const [ifsc, setIfsc] = useState('SBIN0001829');
  const [amount, setAmount] = useState(availableFund > 0 ? availableFund : 50000);
  const [method, setMethod] = useState('RTGS / Bank Transfer');
  const [utr, setUtr] = useState('UTR/SBI/' + new Date().getFullYear() + '/' + Math.floor(10000 + Math.random() * 90000));
  const [remarks, setRemarks] = useState('Beneficiary grant disbursed directly to savings account');
  const [errorMsg, setErrorMsg] = useState('');

  if (modal.type !== 'disburse') return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount > availableFund) {
      setErrorMsg(`Transfer amount cannot exceed available collected fund (₹${availableFund.toLocaleString('en-IN')})`);
      return;
    }
    setErrorMsg('');

    try {
      const disburse = disburseFundToBeneficiary({
        requestId: targetReq.id,
        bankName,
        accountHolder,
        accountNumber,
        ifsc,
        amount: Number(amount),
        method,
        utr,
        remarks,
      });

      closeModal();
      // Trigger receipt/voucher preview
      openModal('view-receipt', {
        receiptNo: disburse.voucherNo,
        date: disburse.date,
        memberId: disburse.memberId,
        memberName: disburse.accountHolder,
        purpose: `Beneficiary Disbursement for ${targetReq.purpose} (${disburse.requestId})`,
        amount: disburse.amount,
        paymentMode: `${disburse.method} (${disburse.bankName} A/C ${disburse.accountNumber.slice(-4)})`,
        refNo: disburse.utr,
        collectedBy: 'Super Admin / Managing Trustee',
      });
    } catch (err: any) {
      setErrorMsg(err.message || 'Error recording disbursement');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95">
        <div className="px-6 py-4 bg-[#17243B] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center">
              <Landmark className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-sm font-bold">Record Beneficiary Bank Disbursement</h2>
              <p className="text-[11px] text-emerald-200">Admin direct bank remittance to needy member</p>
            </div>
          </div>
          <button onClick={closeModal} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[82vh] overflow-y-auto">
          {/* Target Request Info */}
          {targetReq && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl space-y-1 text-xs">
              <div className="flex justify-between font-bold text-slate-800">
                <span>Request: {targetReq.id} ({targetReq.memberName})</span>
                <span className="text-emerald-700">Available Fund: ₹{availableFund.toLocaleString('en-IN')}</span>
              </div>
              <p className="text-slate-600 text-[11px] truncate">{targetReq.purpose}</p>
              <div className="flex justify-between text-[10px] text-slate-500 pt-1">
                <span>Requested: ₹{targetReq.requestedAmount.toLocaleString('en-IN')}</span>
                <span>Already Disbursed: ₹{targetReq.disbursedAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="p-2.5 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-xs text-red-700 font-medium">
              <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Beneficiary Account Name *</label>
              <input
                type="text"
                value={accountHolder}
                onChange={(e) => setAccountHolder(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-600 font-medium"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Bank Name & Branch *</label>
              <input
                type="text"
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-600"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Bank Account Number *</label>
              <input
                type="text"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-600 font-mono"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">IFSC Code *</label>
              <input
                type="text"
                value={ifsc}
                onChange={(e) => setIfsc(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-600 font-mono"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Transfer Amount (INR) *</label>
              <input
                type="number"
                value={amount}
                max={availableFund}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-600 font-bold text-emerald-800"
                required
              />
              <span className="text-[10px] text-slate-500">Max available: ₹{availableFund.toLocaleString('en-IN')}</span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Transfer Method</label>
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-600"
              >
                <option value="RTGS / Bank Transfer">RTGS Transfer</option>
                <option value="NEFT">NEFT</option>
                <option value="IMPS">Direct IMPS</option>
                <option value="Direct Account Transfer">Account Transfer</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Bank UTR Number / Reference *</label>
            <input
              type="text"
              value={utr}
              onChange={(e) => setUtr(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-600 font-mono"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Remarks</label>
            <input
              type="text"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-600"
            />
          </div>

          <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={closeModal}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={availableFund <= 0}
              className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white text-xs font-bold rounded-lg shadow-md flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-200" />
              Confirm Bank Disbursement & Issue Voucher
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
