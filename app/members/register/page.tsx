'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { UserPlus, Sparkles } from 'lucide-react';

export default function RegisterMemberPage() {
  const { openModal } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Register New Member (Agent Enrollment)"
        subtitle="Record field-enrolled member details, associate assigned field agent and issue Bond & Receipt"
        breadcrumbs={[
          { label: 'Member Management', href: '/members' },
          { label: 'Register New Member' },
        ]}
      />

      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-8 text-center max-w-2xl mx-auto space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-amber-50 text-[#C6973F] mx-auto flex items-center justify-center border border-amber-200">
          <UserPlus className="w-8 h-8" />
        </div>

        <h2 className="text-lg font-bold text-[#17243B]">
          Multi-Step Member Registration Wizard
        </h2>
        <p className="text-xs text-slate-500 leading-relaxed max-w-md mx-auto">
          The field agent collects photographs, identity verification, address proof, family structure,
          and registration fee. Click below to launch the 7-step interactive wizard.
        </p>

        <div className="pt-2">
          <button
            onClick={() => openModal('register-member')}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-[#C6973F] to-[#b58632] hover:from-[#b58632] text-white text-xs font-bold rounded-xl shadow-gold-glow transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Launch Registration Wizard</span>
          </button>
        </div>
      </div>
    </div>
  );
}
