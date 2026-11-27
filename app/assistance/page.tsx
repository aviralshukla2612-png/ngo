'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PageHeader } from '@/components/shared/PageHeader';
import { ModuleNavigationTabs } from '@/components/shared/ModuleNavigationTabs';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import {
  HandHeart,
  PlusCircle,
  Search,
  Eye,
  HandCoins,
  Landmark,
  Filter,
  Wallet,
  History,
  ReceiptText,
} from 'lucide-react';

export default function AllAssistanceRequestsPage() {
  const { requests, openModal } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const filtered = requests.filter((r) => {
    const matchSearch =
      r.memberName.toLowerCase().includes(search.toLowerCase()) ||
      r.id.toLowerCase().includes(search.toLowerCase()) ||
      r.purpose.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || r.status === statusFilter;
    const matchCat = categoryFilter === 'All' || r.category === categoryFilter;
    return matchSearch && matchStatus && matchCat;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Financial Assistance Requests (Needy Member Support)"
        subtitle="Admin-driven community welfare requests created on behalf of needy verified members"
        breadcrumbs={[
          { label: 'Financial Assistance', href: '/assistance' },
          { label: 'All Requests' },
        ]}
        actions={
          <button
            onClick={() => openModal('add-request')}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#C6973F] hover:bg-[#b58632] text-white text-xs font-bold rounded-lg shadow-gold-glow transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ Add Assistance Request</span>
          </button>
        }
      />

      {/* Financial Assistance Contextual Module Tabs */}
      <ModuleNavigationTabs
        tabs={[
          { label: 'All Requests', href: '/assistance', icon: HandHeart },
          { label: 'Contributions', href: '/assistance/contributions', icon: HandCoins },
          { label: 'Fund Collection', href: '/assistance/collection', icon: Wallet },
          { label: 'Disbursement', href: '/assistance/disbursement', icon: Landmark },
          { label: 'Disbursement History', href: '/assistance/disbursement-history', icon: History },
          { label: 'Receipts', href: '/assistance/receipts', icon: ReceiptText },
        ]}
      />

      {/* Filter Tabs */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search request ID, member name, purpose..."
            className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap text-xs">
          <span className="text-slate-500 font-semibold">Status:</span>
          {['All', 'Collecting', 'Fund Complete', 'Partially Disbursed', 'Disbursed'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1 rounded-lg font-bold transition-all ${
                statusFilter === st
                  ? 'bg-[#17243B] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Requests Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Request #</th>
                <th className="py-3 px-4">Needy Beneficiary</th>
                <th className="py-3 px-4">Category & Purpose</th>
                <th className="py-3 px-4 text-right">Target Amount</th>
                <th className="py-3 px-4 text-right">Collected</th>
                <th className="py-3 px-4 text-right">Disbursed</th>
                <th className="py-3 px-4 min-w-[120px]">Funding Progress</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((req) => {
                const percent = Math.min(100, Math.round((req.collectedAmount / req.requestedAmount) * 100));

                return (
                  <tr key={req.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-[#17243B]">{req.id}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <img src={req.memberPhoto} alt="" className="w-7 h-7 rounded-full object-cover border" />
                        <div>
                          <div className="font-bold text-slate-900">{req.memberName}</div>
                          <div className="text-[10px] text-slate-400 font-mono">({req.memberId})</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 max-w-xs">
                      <span className="font-bold text-amber-900 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded text-[10px] block w-fit mb-0.5">
                        {req.category}
                      </span>
                      <div className="truncate text-slate-700 font-medium">{req.purpose}</div>
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-slate-800">
                      {formatCurrency(req.requestedAmount)}
                    </td>
                    <td className="py-3 px-4 text-right font-black text-emerald-700">
                      {formatCurrency(req.collectedAmount)}
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-blue-700">
                      {formatCurrency(req.disbursedAmount)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden border">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              percent >= 100 ? 'bg-emerald-500' : 'bg-[#C6973F]'
                            }`}
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                        <span className="font-bold text-[10px] text-slate-700">{percent}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          req.status === 'Fund Complete'
                            ? 'bg-emerald-100 text-emerald-800'
                            : req.status === 'Disbursed'
                            ? 'bg-blue-100 text-blue-800'
                            : req.status === 'Collecting'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {req.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => openModal('view-assistance', { requestId: req.id })}
                          className="p-1.5 text-slate-600 hover:text-[#17243B] hover:bg-slate-100 rounded transition-colors"
                          title="Open Full Request Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {req.status === 'Collecting' && (
                          <button
                            onClick={() => openModal('add-fund', { requestId: req.id })}
                            className="p-1.5 text-[#C6973F] hover:text-[#996e23] hover:bg-amber-50 rounded"
                            title="Add Fund / Member Contribution"
                          >
                            <HandCoins className="w-4 h-4" />
                          </button>
                        )}
                        {(req.status === 'Fund Complete' || req.collectedAmount > req.disbursedAmount) && (
                          <button
                            onClick={() => openModal('disburse', { requestId: req.id })}
                            className="p-1.5 text-emerald-600 hover:text-emerald-800 hover:bg-emerald-50 rounded"
                            title="Record Bank Disbursement to Beneficiary"
                          >
                            <Landmark className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
