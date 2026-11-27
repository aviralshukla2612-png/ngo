'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PageHeader } from '@/components/shared/PageHeader';
import { ModuleNavigationTabs } from '@/components/shared/ModuleNavigationTabs';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import {
  Search,
  UserPlus,
  Eye,
  FileBadge,
  ReceiptText,
  Filter,
  Trash2,
  Download,
  UsersRound,
  CalendarClock,
  FolderOpen,
  History,
} from 'lucide-react';

export default function MembersDirectoryPage() {
  const { members, openModal, deleteMember } = useApp();
  const [search, setSearch] = useState('');
  const [planFilter, setPlanFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = members.filter((m) => {
    const matchSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.id.toLowerCase().includes(search.toLowerCase()) ||
      m.mobile.includes(search) ||
      m.agentName.toLowerCase().includes(search.toLowerCase());
    const matchPlan = planFilter === 'All' || m.membership.type === planFilter;
    const matchStatus = statusFilter === 'All' || m.membership.status === statusFilter;
    return matchSearch && matchPlan && matchStatus;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="All Members Directory"
        subtitle={`Total ${members.length} registered members enrolled through verified field agents`}
        breadcrumbs={[{ label: 'Member Management', href: '/members' }, { label: 'All Members' }]}
        actions={
          <button
            onClick={() => openModal('register-member')}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#C6973F] hover:bg-[#b58632] text-white text-xs font-bold rounded-lg shadow-gold-glow transition-all"
          >
            <UserPlus className="w-4 h-4" />
            <span>+ Register New Member</span>
          </button>
        }
      />

      {/* Members Contextual Module Tabs */}
      <ModuleNavigationTabs
        tabs={[
          { label: 'All Members', href: '/members', icon: UsersRound },
          { label: 'Registration', href: '/members/register', icon: UserPlus },
          { label: 'Subscriptions', href: '/members/subscriptions', icon: CalendarClock },
          { label: 'Bonds', href: '/members/bonds', icon: FileBadge },
          { label: 'Payments', href: '/members/payments', icon: History },
          { label: 'Documents', href: '/members/documents', icon: FolderOpen },
        ]}
      />

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search member ID, name, mobile or agent..."
            className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none font-medium"
          />
        </div>

        <div className="flex items-center gap-3 flex-wrap text-xs">
          <div className="flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-500 font-semibold">Tier:</span>
            <select
              value={planFilter}
              onChange={(e) => setPlanFilter(e.target.value)}
              className="px-2 py-1 border border-slate-300 rounded-lg text-xs"
            >
              <option value="All">All Plans</option>
              <option value="Standard">Standard</option>
              <option value="Silver">Silver</option>
              <option value="Gold">Gold</option>
              <option value="Platinum">Platinum</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-slate-500 font-semibold">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-2 py-1 border border-slate-300 rounded-lg text-xs"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Member ID</th>
                <th className="py-3 px-4">Photo & Name</th>
                <th className="py-3 px-4">Mobile</th>
                <th className="py-3 px-4">Field Agent</th>
                <th className="py-3 px-4">Reg. Date</th>
                <th className="py-3 px-4">Tier / Plan</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((m) => (
                <tr key={m.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-[#17243B]">{m.id}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={m.photoUrl}
                        alt=""
                        className="w-8 h-8 rounded-full object-cover border border-slate-200 shadow-2xs"
                      />
                      <div>
                        <div className="font-bold text-slate-900">{m.name}</div>
                        <div className="text-[10px] text-slate-400">{m.address.city}, {m.address.district}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-mono">{m.mobile}</td>
                  <td className="py-3 px-4">
                    <div className="font-semibold text-slate-800">{m.agentName}</div>
                    <div className="text-[10px] text-slate-400 font-mono">({m.agentId})</div>
                  </td>
                  <td className="py-3 px-4 text-slate-600">{formatDate(m.enrollmentDate)}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded font-bold text-[10px] bg-amber-50 text-amber-900 border border-amber-200">
                      {m.membership.type} ({m.membership.planPeriod})
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                      {m.membership.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-center gap-1.5">
                      <button
                        onClick={() => openModal('view-member', { memberId: m.id })}
                        className="p-1.5 text-slate-600 hover:text-[#17243B] hover:bg-slate-100 rounded transition-colors"
                        title="View Member Profile & Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => openModal('view-bond', { memberId: m.id })}
                        className="p-1.5 text-[#C6973F] hover:text-[#b58632] hover:bg-amber-50 rounded transition-colors"
                        title="View Membership Bond"
                      >
                        <FileBadge className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() =>
                          openModal('view-receipt', {
                            receiptNo: m.receipts[0]?.receiptNo || 'REC-REG-01',
                            date: m.enrollmentDate,
                            memberId: m.id,
                            memberName: m.name,
                            purpose: 'Membership Registration & Subscription',
                            amount: (m.membership.registrationFee || 200) + (m.membership.subscriptionAmount || 500),
                            paymentMode: 'Cash',
                            refNo: 'CASH-REC',
                            collectedBy: m.agentName,
                          })
                        }
                        className="p-1.5 text-emerald-600 hover:text-emerald-800 hover:bg-emerald-50 rounded transition-colors"
                        title="View Registration Receipt"
                      >
                        <ReceiptText className="w-4 h-4" />
                      </button>
                    </div>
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
