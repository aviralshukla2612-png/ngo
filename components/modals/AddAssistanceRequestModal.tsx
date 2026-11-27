'use client';

import React, { useState } from 'react';
import { X, HandHeart, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export const AddAssistanceRequestModal: React.FC = () => {
  const { modal, closeModal, members, addAssistanceRequest } = useApp();

  const [memberId, setMemberId] = useState(members[0]?.id || 'FM012345');
  const [category, setCategory] = useState<'Marriage' | 'Medical' | 'Education' | 'Family Emergency' | 'Financial Difficulty' | 'Other'>('Marriage');
  const [requestedAmount, setRequestedAmount] = useState(100000);
  const [purpose, setPurpose] = useState('Marriage Assistance for Daughter Wedding');
  const [description, setDescription] = useState('Applicant requested community welfare assistance for daughter solemnisation.');
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High' | 'Urgent'>('High');
  const [needDate, setNeedDate] = useState('2024-12-20');

  if (modal.type !== 'add-request') return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addAssistanceRequest({
      memberId,
      category,
      requestedAmount: Number(requestedAmount),
      purpose,
      description,
      priority,
      needDate,
    });
    closeModal();
  };

  const selectedMember = members.find((m) => m.id === memberId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95">
        <div className="px-6 py-4 bg-[#17243B] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#C6973F] flex items-center justify-center">
              <HandHeart className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-sm font-bold">Add Assistance Request (On Behalf of Member)</h2>
              <p className="text-[11px] text-amber-200">Needy members are assisted via Admin-driven request</p>
            </div>
          </div>
          <button onClick={closeModal} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {/* Member Search / Select */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Select Registered Needy Member *</label>
            <select
              value={memberId}
              onChange={(e) => setMemberId(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] font-medium"
            >
              {members.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.id}) — {m.mobile} — {m.address.city}
                </option>
              ))}
            </select>
            {selectedMember && (
              <div className="mt-2 p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-[11px] text-slate-600 flex items-center gap-3">
                <img src={selectedMember.photoUrl} alt="" className="w-8 h-8 rounded-full object-cover" />
                <div>
                  <span className="font-bold text-slate-800">{selectedMember.name}</span> • Plan: {selectedMember.membership.type} • Agent: {selectedMember.agentName}
                  <div className="text-slate-500">{selectedMember.address.fullAddress}</div>
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Assistance Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F]"
              >
                <option value="Marriage">General Marriage</option>
                <option value="Medical">Medical Emergency</option>
                <option value="Education">Balika Education</option>
                <option value="Family Emergency">Family Emergency</option>
                <option value="Financial Difficulty">Financial Difficulty</option>
                <option value="Other">Other Community Need</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Requested Amount (INR) *</label>
              <input
                type="number"
                value={requestedAmount}
                onChange={(e) => setRequestedAmount(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] font-bold text-slate-800"
                min={1000}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Purpose / Title *</label>
            <input
              type="text"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F]"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Detailed Description & Reason *</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F]"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Priority Level</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as any)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F]"
              >
                <option value="Low">Low Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="High">High Priority</option>
                <option value="Urgent">Urgent Crisis</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Expected Need Date</label>
              <input
                type="date"
                value={needDate}
                onChange={(e) => setNeedDate(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F]"
              />
            </div>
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
              className="px-5 py-2 bg-gradient-to-r from-[#C6973F] to-[#b58632] hover:from-[#b58632] text-white text-xs font-bold rounded-lg shadow-md"
            >
              Create Assistance Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
