'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { UsersRound } from 'lucide-react';

export default function MembershipSettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Membership Settings & Tiers"
        subtitle="Manage membership tier parameters, registration fees, validity intervals and grace periods"
        breadcrumbs={[
          { label: 'Settings', href: '/settings/organization' },
          { label: 'Membership Settings' },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { name: 'Standard Member', reg: 200, fee: 300, period: 'Monthly' },
          { name: 'Silver Member', reg: 200, fee: 500, period: 'Monthly' },
          { name: 'Gold Member', reg: 200, fee: 3000, period: 'Yearly' },
        ].map((tier, i) => (
          <div key={i} className="bg-white rounded-xl border border-slate-200 shadow-card p-5 space-y-2 text-xs">
            <h4 className="font-bold text-slate-900 text-sm">{tier.name}</h4>
            <div className="text-slate-600">Registration Fee: ₹{tier.reg}</div>
            <div className="text-slate-600">Subscription: ₹{tier.fee} / {tier.period}</div>
            <span className="inline-block mt-2 px-2 py-0.5 rounded font-bold text-[10px] bg-emerald-100 text-emerald-800">
              Active Tier
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
