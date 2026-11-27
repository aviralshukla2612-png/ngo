'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { HandHeart, Sparkles } from 'lucide-react';

export default function NewAssistanceRequestPage() {
  const { openModal } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Create Assistance Request (On Behalf of Member)"
        subtitle="Members do not submit requests through a public portal. Admin records verified requests directly."
        breadcrumbs={[
          { label: 'Financial Assistance', href: '/assistance' },
          { label: 'Add Assistance Request' },
        ]}
      />

      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-8 text-center max-w-2xl mx-auto space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-amber-50 text-[#C6973F] mx-auto flex items-center justify-center border border-amber-200">
          <HandHeart className="w-8 h-8" />
        </div>

        <h2 className="text-lg font-bold text-[#17243B]">
          Admin Driven Assistance Request Creation
        </h2>
        <p className="text-xs text-slate-500 leading-relaxed max-w-md mx-auto">
          Select any registered needy member, specify assistance category (Marriage, Medical, Education,
          Family Emergency, Financial Difficulty), target amount, and expected date.
        </p>

        <div className="pt-2">
          <button
            onClick={() => openModal('add-request')}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-[#C6973F] to-[#b58632] hover:from-[#b58632] text-white text-xs font-bold rounded-xl shadow-gold-glow transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Open Request Form</span>
          </button>
        </div>
      </div>
    </div>
  );
}
