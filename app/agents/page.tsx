'use client';

import React from 'react';
import Link from 'next/link';
import { PageHeader } from '@/components/shared/PageHeader';
import { ModuleNavigationTabs } from '@/components/shared/ModuleNavigationTabs';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import { UserRoundCog, UserPlus, Eye, BadgePercent, ChartNoAxesCombined, ShieldCheck } from 'lucide-react';

export default function AgentDirectoryPage() {
  const { agents, openModal } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Agent Directory"
        subtitle="Manage field agents, ground enrollment performance and earned commissions"
        breadcrumbs={[
          { label: 'Agents & Staff', href: '/agents' },
          { label: 'Directory' },
        ]}
        actions={
          <Link
            href="/agents/register"
            className="flex items-center gap-1.5 px-4 py-2 bg-[#C6973F] hover:bg-[#b58632] text-white text-xs font-bold rounded-lg shadow-gold-glow transition-all"
          >
            <UserPlus className="w-4 h-4" />
            <span>+ Register New Agent</span>
          </Link>
        }
      />

      {/* Agents Contextual Module Tabs */}
      <ModuleNavigationTabs
        tabs={[
          { label: 'Directory', href: '/agents', icon: UserRoundCog },
          { label: 'Registration', href: '/agents/register', icon: UserPlus },
          { label: 'Commissions', href: '/agents/commissions', icon: BadgePercent },
          { label: 'Commission Reports', href: '/agents/commission-reports', icon: ChartNoAxesCombined },
          { label: 'Agent Wise Report', href: '/agents/agent-reports', icon: ChartNoAxesCombined },
          { label: 'Permissions', href: '/agents/permissions', icon: ShieldCheck },
        ]}
      />

      <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Agent ID</th>
                <th className="py-3 px-4">Agent Name</th>
                <th className="py-3 px-4">Mobile & District</th>
                <th className="py-3 px-4">Assigned Territory</th>
                <th className="py-3 px-4 text-center">Enrollments</th>
                <th className="py-3 px-4 text-right">Collections</th>
                <th className="py-3 px-4 text-right">Earned Comm.</th>
                <th className="py-3 px-4 text-right">Outstanding</th>
                <th className="py-3 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {agents.map((ag) => (
                <tr key={ag.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-[#17243B]">{ag.id}</td>
                  <td className="py-3 px-4">
                    <div className="font-bold text-slate-900">{ag.name}</div>
                    <span className="text-[10px] text-slate-400">Joined: {formatDate(ag.joiningDate)}</span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-mono">{ag.mobile}</div>
                    <div className="text-[10px] text-slate-500">{ag.district}</div>
                  </td>
                  <td className="py-3 px-4 font-medium text-slate-800">{ag.assignedArea}</td>
                  <td className="py-3 px-4 text-center font-bold text-slate-900">{ag.totalEnrollments}</td>
                  <td className="py-3 px-4 text-right font-bold text-slate-800">{formatCurrency(ag.totalCollections)}</td>
                  <td className="py-3 px-4 text-right font-bold text-emerald-700">{formatCurrency(ag.commissionEarned)}</td>
                  <td className="py-3 px-4 text-right font-black text-amber-700">{formatCurrency(ag.outstandingCommission)}</td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center gap-1.5">
                      <button
                        onClick={() => openModal('view-agent', { agentId: ag.id })}
                        className="p-1 text-slate-600 hover:text-[#17243B] hover:bg-slate-100 rounded transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <Link
                        href="/agents/commissions"
                        className="p-1 text-[#C6973F] hover:text-[#996e23] rounded"
                        title="Pay Commission"
                      >
                        <BadgePercent className="w-4 h-4" />
                      </Link>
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
