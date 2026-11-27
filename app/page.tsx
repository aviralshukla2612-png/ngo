'use client';

import React from 'react';
import { StatCards } from '@/components/dashboard/StatCards';
import { SchemeApplicationsChart } from '@/components/dashboard/SchemeApplicationsChart';
import { CollectionsDisbursementsChart } from '@/components/dashboard/CollectionsDisbursementsChart';
import { RecentApplicationsTable } from '@/components/dashboard/RecentApplicationsTable';
import { QuickActionsGrid } from '@/components/dashboard/QuickActionsGrid';
import { UserPlus, HandHeart, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function DashboardPage() {
  const { openModal } = useApp();

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-[#17243B] via-[#20314d] to-[#17243B] p-6 rounded-2xl text-white shadow-xl border border-slate-700/50 relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute right-0 top-0 w-80 h-full bg-gradient-to-l from-[#C6973F]/20 to-transparent pointer-events-none" />

        <div className="relative z-10 space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-black tracking-tight">
              Welcome, Admin 👋
            </h1>
            <span className="text-[10px] uppercase font-bold bg-[#C6973F] text-amber-950 px-2 py-0.5 rounded-full">
              Super Admin
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300">
            Manage members, schemes, assistance requests, payments, receipts and all records from one place.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => openModal('register-member')}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#C6973F] hover:bg-[#b58632] text-white text-xs font-bold rounded-lg shadow-gold-glow transition-all"
          >
            <UserPlus className="w-4 h-4" />
            <span>Register Member</span>
          </button>
          <button
            onClick={() => openModal('add-request')}
            className="flex items-center gap-1.5 px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-lg border border-white/20 transition-all backdrop-blur-xs"
          >
            <HandHeart className="w-4 h-4 text-[#C6973F]" />
            <span>Add Assistance Request</span>
          </button>
        </div>
      </div>

      {/* 6 Top Stat Cards */}
      <StatCards />

      {/* Analytics Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SchemeApplicationsChart />
        <CollectionsDisbursementsChart />
      </div>

      {/* Operations Row: Tables & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentApplicationsTable />
        </div>
        <div className="lg:col-span-1">
          <QuickActionsGrid />
        </div>
      </div>
    </div>
  );
}
