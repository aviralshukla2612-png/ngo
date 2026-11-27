'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { FolderOpen } from 'lucide-react';

export default function DocumentApplicationDocsPage() {
  const { applications } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Application Documents Repository"
        subtitle="Supporting certificates, wedding invitation cards, and medical invoices submitted for verification"
        breadcrumbs={[
          { label: 'Documents & Reports', href: '/documents/bonds' },
          { label: 'Application Documents' },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {applications.slice(0, 9).map((app) => (
          <div key={app.id} className="bg-white rounded-xl border border-slate-200 shadow-card p-5 space-y-3 text-xs">
            <div className="flex items-center justify-between border-b pb-2">
              <span className="font-mono font-bold text-[#17243B]">{app.id}</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-900">{app.schemeName}</span>
            </div>

            <div>
              <span className="text-slate-400 text-[10px] font-bold uppercase block">Applicant</span>
              <div className="font-bold text-slate-900 text-sm">{app.applicantName}</div>
              <span className="text-[11px] text-slate-500">Member: {app.memberName} ({app.memberId})</span>
            </div>

            <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-1">
              {app.documents?.map((d, i) => (
                <span key={i} className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-semibold">
                  {d}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
