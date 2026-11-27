'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatDate } from '@/lib/utils';
import { FileCheck2, Download } from 'lucide-react';
import { generateMembershipBondPDF, downloadPdf } from '@/lib/pdf-generator';

export default function DocumentSchemeBondsPage() {
  const { members, settings, openModal } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Scheme Specific Entitlement Bonds"
        subtitle="Individual welfare scheme entitlement agreements and certificates"
        breadcrumbs={[
          { label: 'Documents & Reports', href: '/documents/bonds' },
          { label: 'Scheme Bonds' },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {members.slice(0, 6).map((m) => (
          <div key={m.id} className="bg-white rounded-xl border border-slate-200 shadow-card p-5 space-y-3 text-xs">
            <div className="flex items-center justify-between border-b pb-2">
              <span className="font-mono font-bold text-[#17243B] flex items-center gap-1.5">
                <FileCheck2 className="w-4 h-4 text-emerald-700" />
                {`SCH-BOND-${m.id}`}
              </span>
              <span className="text-[10px] text-slate-400">{formatDate(m.enrollmentDate)}</span>
            </div>

            <div>
              <span className="text-slate-400 text-[10px] font-bold uppercase block">Beneficiary Member</span>
              <div className="font-bold text-slate-900 text-sm">{m.name}</div>
              <span className="text-[11px] text-[#C6973F] font-semibold">{m.membership.selectedSchemes?.[0] || 'General Marriage Scheme'}</span>
            </div>

            <div className="pt-2 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => openModal('view-bond', { memberId: m.id })}
                className="flex items-center gap-1 px-3 py-1 bg-[#17243B] text-white hover:bg-[#263B59] font-bold rounded"
              >
                <Download className="w-3.5 h-3.5 text-[#C6973F]" />
                <span>View Scheme Bond</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
