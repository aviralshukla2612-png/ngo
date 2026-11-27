'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { CalendarClock } from 'lucide-react';

export default function SubscriptionSettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Subscription Cycle & Penalty Settings"
        subtitle="Configure billing frequencies, auto-generation of bulk EMI lists, and reminder intervals"
        breadcrumbs={[
          { label: 'Settings', href: '/settings/organization' },
          { label: 'Subscription Settings' },
        ]}
      />

      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 max-w-xl mx-auto space-y-3 text-xs">
        <div className="p-3 bg-slate-50 rounded-lg flex justify-between">
          <span className="font-semibold text-slate-700">Billing Grace Period:</span>
          <span className="font-bold text-slate-900">15 Days from 1st of Month</span>
        </div>
        <div className="p-3 bg-slate-50 rounded-lg flex justify-between">
          <span className="font-semibold text-slate-700">Late Payment Surcharge:</span>
          <span className="font-bold text-emerald-700">₹0 (Non-Profit Covenanted Mutual)</span>
        </div>
      </div>
    </div>
  );
}
