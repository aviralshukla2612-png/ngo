'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { ShieldCheck, AlertCircle } from 'lucide-react';

export default function AgentPermissionsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Agent Permissions (Record Management Only)"
        subtitle="Policy architecture note: Agents are field records only, with no login or operational portal access"
        breadcrumbs={[
          { label: 'Agents & Staff', href: '/agents' },
          { label: 'Permissions' },
        ]}
      />

      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 max-w-2xl mx-auto space-y-4 text-xs">
        <div className="flex items-center gap-3 text-emerald-800 bg-emerald-50 p-4 rounded-xl border border-emerald-200">
          <ShieldCheck className="w-6 h-6 flex-shrink-0 text-emerald-700" />
          <div>
            <h4 className="font-bold text-sm">Single Admin Security Covenant</h4>
            <p className="text-[11px] mt-0.5 leading-relaxed">
              As required by the Master Specification, only one central Admin Panel exists. Field agents
              physically visit applicants in the field and collect documentation and payments.
            </p>
          </div>
        </div>

        <div className="space-y-2 p-4 bg-slate-50 rounded-xl border border-slate-200 text-slate-700 leading-relaxed">
          <p className="font-bold text-slate-800">Operational Record Scope:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Admin registers the agent profile and assigns geographic territory.</li>
            <li>Admin logs enrollments executed by the agent.</li>
            <li>Commission calculations are calculated automatically based on fee collections.</li>
            <li>No agent login or agent credentials are ever created or issued.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
