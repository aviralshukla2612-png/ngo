'use client';

import React, { use } from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import { UserRoundCog } from 'lucide-react';

export default function AgentDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const { id } = resolvedParams;
  const { agents, members } = useApp();

  const agent = agents.find((a) => a.id === id) || agents[0];
  const enrolledMembers = members.filter((m) => m.agentId === agent?.id);

  if (!agent) {
    return <div className="p-8 text-center text-slate-500">Agent not found.</div>;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={`${agent.name} (${agent.id})`}
        subtitle={`Field Agent Profile • ${agent.assignedArea}`}
        breadcrumbs={[
          { label: 'Agents & Staff', href: '/agents' },
          { label: agent.name },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-card">
          <span className="text-[10px] text-slate-400 font-bold uppercase block">Enrollments</span>
          <span className="text-xl font-black text-slate-900 block mt-1">{agent.totalEnrollments}</span>
        </div>
        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-card">
          <span className="text-[10px] text-slate-400 font-bold uppercase block">Total Collections</span>
          <span className="text-xl font-black text-slate-900 block mt-1">{formatCurrency(agent.totalCollections)}</span>
        </div>
        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-card">
          <span className="text-[10px] text-slate-400 font-bold uppercase block">Commission Earned</span>
          <span className="text-xl font-black text-emerald-700 block mt-1">{formatCurrency(agent.commissionEarned)}</span>
        </div>
        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-card">
          <span className="text-[10px] text-slate-400 font-bold uppercase block">Outstanding</span>
          <span className="text-xl font-black text-amber-700 block mt-1">{formatCurrency(agent.outstandingCommission)}</span>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-card p-5 space-y-3">
        <h3 className="font-bold text-sm text-[#17243B]">Enrolled Members Sample ({enrolledMembers.length})</h3>
        <div className="divide-y divide-slate-100 text-xs">
          {enrolledMembers.slice(0, 5).map((m) => (
            <div key={m.id} className="py-2.5 flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-900">{m.name}</span> ({m.id})
                <span className="text-slate-400 block text-[11px]">{m.address.fullAddress}</span>
              </div>
              <span className="font-semibold text-[#C6973F]">{m.membership.type} Plan</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
