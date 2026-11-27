'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/utils';

export default function AgentWiseReportPage() {
  const { agents } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Agent Wise Enrollment Report"
        subtitle="Territorial analysis of member mobilization, active membership conversion and retention"
        breadcrumbs={[
          { label: 'Agents & Staff', href: '/agents' },
          { label: 'Agent Wise Report' },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {agents.map((ag) => (
          <div key={ag.id} className="bg-white rounded-xl border border-slate-200 shadow-card p-5 space-y-3 text-xs">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-bold text-slate-900 text-sm">{ag.name}</h4>
                <span className="text-[10px] text-slate-400 font-mono">{ag.id} • {ag.district}</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                {ag.status}
              </span>
            </div>

            <div className="p-2.5 bg-slate-50 rounded-lg space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-500">Total Enrolled:</span>
                <span className="font-bold text-slate-800">{ag.totalEnrollments}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Active Members:</span>
                <span className="font-bold text-emerald-700">{ag.activeMembers}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Total Mobilized:</span>
                <span className="font-bold text-slate-900">{formatCurrency(ag.totalCollections)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
