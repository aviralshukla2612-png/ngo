'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { FileBadge } from 'lucide-react';

export default function BondTemplateSettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Membership Bond Template Settings"
        subtitle="Configure golden borders, organization seal stamps, and covenant legal declarations"
        breadcrumbs={[
          { label: 'Settings', href: '/settings/organization' },
          { label: 'Bond Template' },
        ]}
      />

      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 max-w-xl mx-auto space-y-3 text-xs">
        <div className="p-3 bg-slate-50 rounded-lg flex justify-between">
          <span className="font-semibold text-slate-700">Border Accent Style:</span>
          <span className="font-bold text-[#C6973F]">Double Royal Gold & Navy Border</span>
        </div>
        <div className="p-3 bg-slate-50 rounded-lg flex justify-between">
          <span className="font-semibold text-slate-700">Trustee Digital Seal:</span>
          <span className="font-bold text-slate-900">Circular Seal with Foundation Crest</span>
        </div>
      </div>
    </div>
  );
}
