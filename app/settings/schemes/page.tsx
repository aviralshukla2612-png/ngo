'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { HeartHandshake } from 'lucide-react';

export default function SchemeSettingsPage() {
  const { schemes } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Welfare Scheme Configurations"
        subtitle="Set max benefit thresholds, eligibility rules, and document requirements for all 10 welfare schemes"
        breadcrumbs={[
          { label: 'Settings', href: '/settings/organization' },
          { label: 'Scheme Settings' },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {schemes.map((s) => (
          <div key={s.id} className="bg-white rounded-xl border border-slate-200 shadow-card p-4 space-y-2 text-xs">
            <div className="flex justify-between items-center">
              <span className="font-bold text-slate-900">{s.name}</span>
              <span className="font-bold text-[#C6973F]">{s.maxBenefit}</span>
            </div>
            <p className="text-slate-500 text-[11px]">{s.shortDesc}</p>
            <div className="text-[11px] text-slate-600 pt-1 border-t">
              <span className="font-semibold">Criteria: </span>{s.eligibilityCriteria}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
