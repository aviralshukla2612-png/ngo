'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { Sparkles, Palette } from 'lucide-react';

export default function NgoBrandingSettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="NGO Logo & Branding"
        subtitle="Manage brand identity, palette tokens, official seal graphics and watermarks"
        breadcrumbs={[
          { label: 'Settings', href: '/settings/organization' },
          { label: 'Branding' },
        ]}
      />

      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 max-w-xl mx-auto space-y-4 text-xs">
        <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#C6973F] to-[#996e23] flex items-center justify-center text-white shadow-md">
            <Sparkles className="w-8 h-8 text-amber-100" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-sm">Official Crest / Emblema</h4>
            <p className="text-slate-500 text-[11px]">Rendered on all client demo bonds and payment receipts</p>
          </div>
        </div>

        <div className="space-y-2">
          <span className="font-bold text-slate-800 block">Design Palette Reference:</span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className="p-2 rounded bg-[#17243B] text-white text-center font-mono text-[10px]">#17243B<br/>Navy</div>
            <div className="p-2 rounded bg-[#263B59] text-white text-center font-mono text-[10px]">#263B59<br/>Deep Navy</div>
            <div className="p-2 rounded bg-[#C6973F] text-white text-center font-mono text-[10px]">#C6973F<br/>Gold</div>
            <div className="p-2 rounded bg-[#16845B] text-white text-center font-mono text-[10px]">#16845B<br/>Success</div>
          </div>
        </div>
      </div>
    </div>
  );
}
