'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { RotateCcw, AlertTriangle } from 'lucide-react';

export default function DemoDataResetPage() {
  const { resetDemoData } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Demo Data Reset"
        subtitle="Restore all demo data to default initial state (30 members, 8 agents, 10 schemes, 8 assistance requests)"
        breadcrumbs={[
          { label: 'Settings', href: '/settings/organization' },
          { label: 'Demo Data Reset' },
        ]}
      />

      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-8 text-center max-w-xl mx-auto space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-700 mx-auto flex items-center justify-center border border-amber-200">
          <RotateCcw className="w-8 h-8" />
        </div>

        <h3 className="text-base font-bold text-[#17243B]">Reset Demonstration Prototype State</h3>
        <p className="text-xs text-slate-500 leading-relaxed">
          If you have added test members, recorded contributions, or tested simulated disbursements and
          wish to reset the demo back to the original client presentation baseline, click the button below.
        </p>

        <div className="pt-3">
          <button
            onClick={resetDemoData}
            className="px-6 py-2.5 bg-gradient-to-r from-red-600 to-rose-700 hover:from-rose-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2 mx-auto"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Demo Data to Initial Baseline</span>
          </button>
        </div>
      </div>
    </div>
  );
}
