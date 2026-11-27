'use client';

import React, { useState } from 'react';
import { X, HandCoins, Building2, User, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export const AddFundModal: React.FC = () => {
  const { modal, closeModal, requests, members, addFundToRequest, openModal } = useApp();

  const targetRequestId = modal.data?.requestId || requests[0]?.id || 'REQ-0142';
  const targetReq = requests.find((r) => r.id === targetRequestId) || requests[0];

  const [fundSourceType, setFundSourceType] = useState<'member' | 'external'>('member');
  const [selectedMemberId, setSelectedMemberId] = useState(members[1]?.id || 'MB102346');
  const [externalSourceName, setExternalSourceName] = useState('Sanganer Citizens Relief Fund');
  const [amount, setAmount] = useState(10000);
  const [paymentMode, setPaymentMode] = useState('UPI');
  const [reference, setReference] = useState('UPI/' + Math.floor(10000000 + Math.random() * 90000000));
  const [collectedBy, setCollectedBy] = useState('Admin Desk');
  const [remarks, setRemarks] = useState('Voluntary community solidarity contribution');

  if (modal.type !== 'add-fund') return null;

  const contributorMember = members.find((m) => m.id === selectedMemberId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const contributorName =
      fundSourceType === 'member'
        ? contributorMember?.name || 'Registered Member'
        : externalSourceName;

    const newCon = addFundToRequest({
      requestId: targetReq?.id || targetRequestId,
      contributorName,
      contributorMemberId: fundSourceType === 'member' ? selectedMemberId : undefined,
      amount: Number(amount),
      paymentMode,
      reference,
      isExternal: fundSourceType === 'external',
      sourceName: fundSourceType === 'external' ? externalSourceName : undefined,
      collectedBy,
      remarks,
    });

    closeModal();
    // Open receipt preview modal immediately
    openModal('view-receipt', {
      receiptNo: newCon.receiptNo,
      date: newCon.date,
      memberId: newCon.contributorMemberId,
      memberName: newCon.contributorName,
      scheme: `Assistance Fund for ${newCon.beneficiaryName}`,
      purpose: `Contribution towards Request ${newCon.requestId}`,
      amount: newCon.amount,
      paymentMode: newCon.paymentMode,
      refNo: newCon.reference,
      collectedBy: newCon.collectedBy,
    });
  };

  const remaining = (targetReq?.requestedAmount || 0) - (targetReq?.collectedAmount || 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95">
        <div className="px-6 py-4 bg-[#17243B] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#C6973F] flex items-center justify-center">
              <HandCoins className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-sm font-bold">Add Fund / Contribution to Request</h2>
              <p className="text-[11px] text-amber-200">Record member contribution or external NGO collection</p>
            </div>
          </div>
          <button onClick={closeModal} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[82vh] overflow-y-auto">
          {/* Target Request Info */}
          {targetReq && (
            <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-xl space-y-1 text-xs">
              <div className="flex justify-between font-bold text-slate-800">
                <span>Target Request: {targetReq.id} ({targetReq.memberName})</span>
                <span className="text-[#C6973F]">Goal: ₹{targetReq.requestedAmount.toLocaleString('en-IN')}</span>
              </div>
              <p className="text-slate-600 text-[11px] truncate">{targetReq.purpose}</p>
              <div className="flex justify-between text-[11px] pt-1 border-t border-amber-200/80">
                <span className="text-emerald-700 font-semibold">Collected: ₹{targetReq.collectedAmount.toLocaleString('en-IN')}</span>
                <span className="text-amber-800 font-semibold">Remaining Needed: ₹{remaining > 0 ? remaining.toLocaleString('en-IN') : 0}</span>
              </div>
            </div>
          )}

          {/* Source Type Toggle */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Contribution Source Option *</label>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => setFundSourceType('member')}
                className={`flex items-center justify-center gap-2 p-2.5 rounded-lg border font-semibold transition-all ${
                  fundSourceType === 'member'
                    ? 'bg-[#17243B] text-white border-[#17243B] shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span>1. From Specific Member</span>
              </button>

              <button
                type="button"
                onClick={() => setFundSourceType('external')}
                className={`flex items-center justify-center gap-2 p-2.5 rounded-lg border font-semibold transition-all ${
                  fundSourceType === 'external'
                    ? 'bg-[#17243B] text-white border-[#17243B] shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>2. Externally Recorded NGO</span>
              </button>
            </div>
          </div>

          {fundSourceType === 'member' ? (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Select Contributing Member *</label>
              <select
                value={selectedMemberId}
                onChange={(e) => setSelectedMemberId(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F]"
              >
                {members.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({m.id}) — {m.mobile} — {m.membership.type}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">External Collection Source / Drive Details *</label>
              <input
                type="text"
                value={externalSourceName}
                onChange={(e) => setExternalSourceName(e.target.value)}
                placeholder="e.g. Sanganer Market Collection Drive, Donor Trust"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F]"
                required
              />
              <span className="text-[10px] text-slate-500 mt-1 block">
                Clearly recorded as an external non-member NGO collection drive, not an unidentified donor.
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Contribution Amount (INR) *</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] font-bold text-slate-900"
                min={100}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Payment Mode</label>
              <select
                value={paymentMode}
                onChange={(e) => setPaymentMode(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F]"
              >
                <option value="UPI">UPI / QR Code</option>
                <option value="Cash">Cash</option>
                <option value="Bank Transfer">Bank Transfer / IMPS</option>
                <option value="Cheque">Cheque</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Transaction Ref / Cheque No</label>
              <input
                type="text"
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Collected By</label>
              <input
                type="text"
                value={collectedBy}
                onChange={(e) => setCollectedBy(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Remarks</label>
            <input
              type="text"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F]"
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
              className="px-5 py-2 bg-gradient-to-r from-[#17243B] to-[#263B59] hover:from-[#263B59] text-white text-xs font-bold rounded-lg shadow-md flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C6973F]" />
              Record Fund & Generate Receipt
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
