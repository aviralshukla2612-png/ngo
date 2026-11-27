'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  X,
  UsersRound,
  HandHeart,
  HeartHandshake,
  ReceiptText,
  FileBadge,
  UserRoundCog,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

export const GlobalSearchModal: React.FC = () => {
  const router = useRouter();
  const { modal, closeModal, members, requests, schemes, agents, payments, openModal } = useApp();
  const [query, setQuery] = useState('');

  // Keyboard shortcut Ctrl+K / Cmd+K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (modal.type === 'global-search') {
          closeModal();
        } else {
          openModal('global-search');
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modal.type]);

  if (modal.type !== 'global-search') return null;

  const q = query.toLowerCase().trim();

  const filteredMembers = q
    ? members.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.id.toLowerCase().includes(q) ||
          m.mobile.includes(q)
      ).slice(0, 5)
    : members.slice(0, 3);

  const filteredRequests = q
    ? requests.filter(
        (r) =>
          r.memberName.toLowerCase().includes(q) ||
          r.id.toLowerCase().includes(q) ||
          r.purpose.toLowerCase().includes(q)
      ).slice(0, 5)
    : requests.slice(0, 3);

  const filteredSchemes = q
    ? schemes.filter((s) => s.name.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)).slice(0, 4)
    : schemes.slice(0, 4);

  const filteredPayments = q
    ? payments.filter((p) => p.memberName.toLowerCase().includes(q) || p.reference.toLowerCase().includes(q) || p.receiptNo?.toLowerCase().includes(q)).slice(0, 4)
    : [];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95">
        {/* Search Input Bar */}
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center gap-3">
          <Search className="w-5 h-5 text-slate-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search member ID, name, mobile, assistance request, receipt, scheme..."
            className="flex-1 bg-transparent text-sm text-slate-800 placeholder-slate-400 focus:outline-none font-medium"
          />
          {query && (
            <button onClick={() => setQuery('')} className="p-1 text-slate-400 hover:text-slate-600">
              <X className="w-4 h-4" />
            </button>
          )}
          <button onClick={closeModal} className="text-xs px-2 py-1 bg-slate-200 rounded text-slate-600 font-semibold hover:bg-slate-300">
            ESC
          </button>
        </div>

        {/* Results Body */}
        <div className="max-h-96 overflow-y-auto p-4 space-y-4 divide-y divide-slate-100">
          {/* Members */}
          {filteredMembers.length > 0 && (
            <div className="space-y-1.5 pt-2 first:pt-0">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <UsersRound className="w-3.5 h-3.5" /> Members
              </div>
              <div className="space-y-1">
                {filteredMembers.map((m) => (
                  <div
                    key={m.id}
                    onClick={() => {
                      closeModal();
                      router.push(`/members/${m.id}`);
                    }}
                    className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <img src={m.photoUrl} alt="" className="w-7 h-7 rounded-full object-cover" />
                      <div>
                        <div className="text-xs font-bold text-slate-800 group-hover:text-[#C6973F]">
                          {m.name} <span className="text-slate-400 font-normal">({m.id})</span>
                        </div>
                        <div className="text-[11px] text-slate-500">{m.mobile} • {m.address.city} • {m.membership.type}</div>
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#C6973F] group-hover:translate-x-1 transition-transform" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Assistance Requests */}
          {filteredRequests.length > 0 && (
            <div className="space-y-1.5 pt-3">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <HandHeart className="w-3.5 h-3.5" /> Assistance Requests
              </div>
              <div className="space-y-1">
                {filteredRequests.map((r) => (
                  <div
                    key={r.id}
                    onClick={() => {
                      closeModal();
                      router.push(`/assistance/${r.id}`);
                    }}
                    className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors group"
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-800 group-hover:text-[#C6973F]">
                        {r.id}: {r.memberName}
                      </div>
                      <div className="text-[11px] text-slate-500 truncate max-w-md">
                        {r.purpose} (Target: ₹{r.requestedAmount.toLocaleString('en-IN')})
                      </div>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-amber-50 text-amber-800 border border-amber-200">
                      {r.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Welfare Schemes */}
          {filteredSchemes.length > 0 && (
            <div className="space-y-1.5 pt-3">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <HeartHandshake className="w-3.5 h-3.5" /> Welfare Schemes
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {filteredSchemes.map((s) => (
                  <div
                    key={s.id}
                    onClick={() => {
                      closeModal();
                      router.push(`/schemes/${s.slug}`);
                    }}
                    className="p-2 rounded-lg hover:bg-slate-50 border border-slate-100 cursor-pointer transition-colors"
                  >
                    <div className="text-xs font-bold text-slate-800">{s.name}</div>
                    <div className="text-[10px] text-[#C6973F] font-semibold">{s.maxBenefit}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
          <span>Search live demo records</span>
          <div className="flex items-center gap-2">
            <span>Press <kbd className="px-1.5 py-0.5 bg-white border border-slate-300 rounded text-[10px]">ESC</kbd> to close</span>
          </div>
        </div>
      </div>
    </div>
  );
};
