'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { ModuleNavigationTabs } from '@/components/shared/ModuleNavigationTabs';
import { useApp } from '@/context/AppContext';
import { formatDate } from '@/lib/utils';
import { FileBadge, Download, FileCheck2, ReceiptText, Receipt, Landmark, FolderOpen } from 'lucide-react';
import { generateMembershipBondPDF, downloadPdf } from '@/lib/pdf-generator';

export default function DocumentMembershipBondsPage() {
  const { members, settings, openModal } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Membership Bonds Center"
        subtitle="Repository of all issued official membership bonds with verification codes and seals"
        breadcrumbs={[
          { label: 'Documents & Reports', href: '/documents/bonds' },
          { label: 'Membership Bonds' },
        ]}
      />

      {/* Documents Contextual Module Tabs */}
      <ModuleNavigationTabs
        tabs={[
          { label: 'Membership Bonds', href: '/documents/bonds', icon: FileBadge },
          { label: 'Scheme Bonds', href: '/documents/scheme-bonds', icon: FileCheck2 },
          { label: 'Payment Receipts', href: '/documents/payment-receipts', icon: ReceiptText },
          { label: 'Contribution Receipts', href: '/documents/contribution-receipts', icon: Receipt },
          { label: 'Disbursement Vouchers', href: '/documents/disbursement-vouchers', icon: Landmark },
          { label: 'Application Documents', href: '/documents/application-docs', icon: FolderOpen },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {members.slice(0, 9).map((m) => (
          <div key={m.id} className="bg-white rounded-xl border border-slate-200 shadow-card p-5 space-y-3 text-xs">
            <div className="flex items-center justify-between border-b pb-2">
              <span className="font-mono font-bold text-[#17243B] flex items-center gap-1.5">
                <FileBadge className="w-4 h-4 text-[#C6973F]" />
                {m.bonds?.[0]?.bondNo || `BOND-2024-${m.id}`}
              </span>
              <span className="text-[10px] text-slate-400">{formatDate(m.enrollmentDate)}</span>
            </div>

            <div>
              <span className="text-slate-400 text-[10px] font-bold uppercase block">Member</span>
              <div className="font-bold text-slate-900 text-sm">{m.name}</div>
              <span className="text-[11px] text-slate-500 font-mono">ID: {m.id} • {m.membership.type} Plan</span>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <button
                onClick={() => openModal('view-bond', { memberId: m.id })}
                className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded"
              >
                Preview
              </button>
              <button
                onClick={() => {
                  const doc = generateMembershipBondPDF(m, settings);
                  downloadPdf(doc, `Bond_${m.id}.pdf`);
                }}
                className="flex items-center gap-1 px-3 py-1 bg-[#17243B] text-white hover:bg-[#263B59] font-bold rounded"
              >
                <Download className="w-3.5 h-3.5 text-[#C6973F]" />
                <span>PDF</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
