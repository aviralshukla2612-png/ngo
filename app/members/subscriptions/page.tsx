'use client';

import React, { useState } from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Search, CalendarClock, CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react';

export default function MembershipSubscriptionsPage() {
  const { members, updateMember } = useApp();
  const [search, setSearch] = useState('');

  const filtered = members.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Membership Subscriptions"
        subtitle="Manage monthly and yearly subscriptions, renewal statuses and active covenants"
        breadcrumbs={[
          { label: 'Member Management', href: '/members' },
          { label: 'Subscriptions' },
        ]}
      />

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-card flex items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search member name or ID..."
            className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Member ID</th>
                <th className="py-3 px-4">Member Name</th>
                <th className="py-3 px-4">Tier</th>
                <th className="py-3 px-4">Frequency</th>
                <th className="py-3 px-4 text-right">Fee</th>
                <th className="py-3 px-4">Valid Until</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((m) => (
                <tr key={m.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-[#17243B]">{m.id}</td>
                  <td className="py-3 px-4 font-bold text-slate-900">{m.name}</td>
                  <td className="py-3 px-4 font-semibold text-amber-800">{m.membership.type}</td>
                  <td className="py-3 px-4">{m.membership.planPeriod}</td>
                  <td className="py-3 px-4 text-right font-bold text-slate-800">
                    {formatCurrency(m.membership.subscriptionAmount)}
                  </td>
                  <td className="py-3 px-4 text-slate-600">{formatDate(m.membership.validityDate)}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {m.membership.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => {
                        const newValidity = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
                        updateMember(m.id, {
                          membership: { ...m.membership, validityDate: newValidity },
                        });
                      }}
                      className="px-2.5 py-1 text-[11px] bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded flex items-center gap-1 mx-auto"
                    >
                      <RefreshCw className="w-3 h-3 text-[#C6973F]" />
                      <span>Renew</span>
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
