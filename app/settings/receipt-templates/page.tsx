'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { ReceiptText } from 'lucide-react';

export default function ReceiptTemplateSettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Receipt Template & Formatting"
        subtitle="Configure A4 and compact receipt formats, QR verification codes and official stamps"
        breadcrumbs={[
          { label: 'Settings', href: '/settings/organization' },
          { label: 'Receipt Template' },
        ]}
      />

      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 max-w-xl mx-auto space-y-3 text-xs">
        <div className="p-3 bg-slate-50 rounded-lg flex justify-between">
          <span className="font-semibold text-slate-700">Watermark Policy:</span>
          <span className="font-bold text-amber-800">CLIENT DEMO PROTOTYPE (Mandatory)</span>
        </div>
        <div className="p-3 bg-slate-50 rounded-lg flex justify-between">
          <span className="font-semibold text-slate-700">Receipt Paper Standard:</span>
          <span className="font-bold text-slate-900">A4 Portrait with Compact Slip option</span>
        </div>
      </div>
    </div>
  );
}
