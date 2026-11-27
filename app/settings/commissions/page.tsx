'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { BadgePercent } from 'lucide-react';

export default function CommissionSettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Agent Commission Parameters"
        subtitle="Configure default percentage and fixed incentive structures for ground agent member enrollments"
        breadcrumbs={[
          { label: 'Settings', href: '/settings/organization' },
          { label: 'Commission Settings' },
        ]}
      />

      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 max-w-xl mx-auto space-y-3 text-xs">
        <div className="p-3 bg-slate-50 rounded-lg flex justify-between">
          <span className="font-semibold text-slate-700">Default Enrollment Percentage:</span>
          <span className="font-bold text-slate-900">10% of Collected Subscription</span>
        </div>
        <div className="p-3 bg-slate-50 rounded-lg flex justify-between">
          <span className="font-semibold text-slate-700">Fixed Tier Alternative:</span>
          <span className="font-bold text-slate-900">₹150 per Registered Member</span>
        </div>
      </div>
    </div>
  );
}
