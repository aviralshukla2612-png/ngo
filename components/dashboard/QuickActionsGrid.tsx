'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import {
  UserPlus,
  FilePlus2,
  HandCoins,
  ReceiptText,
  FileBadge,
  Landmark,
  ChartNoAxesCombined,
  Search,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

export const QuickActionsGrid: React.FC = () => {
  const router = useRouter();
  const { openModal } = useApp();

  const actions = [
    {
      label: 'Register Member',
      icon: UserPlus,
      onClick: () => openModal('register-member'),
      color: 'text-blue-600 bg-blue-50 border-blue-200 hover:bg-blue-100',
    },
    {
      label: 'New Application',
      icon: FilePlus2,
      onClick: () => openModal('add-request'),
      color: 'text-amber-600 bg-amber-50 border-amber-200 hover:bg-amber-100',
    },
    {
      label: 'Collect Payment',
      icon: HandCoins,
      onClick: () => openModal('add-fund'),
      color: 'text-emerald-600 bg-emerald-50 border-emerald-200 hover:bg-emerald-100',
    },
    {
      label: 'Generate Receipt',
      icon: ReceiptText,
      onClick: () => openModal('view-receipt'),
      color: 'text-purple-600 bg-purple-50 border-purple-200 hover:bg-purple-100',
    },
    {
      label: 'Generate PDF Bond',
      icon: FileBadge,
      onClick: () => openModal('view-bond'),
      color: 'text-[#C6973F] bg-amber-50 border-amber-200 hover:bg-amber-100',
    },
    {
      label: 'Disburse Amount',
      icon: Landmark,
      onClick: () => openModal('disburse'),
      color: 'text-rose-600 bg-rose-50 border-rose-200 hover:bg-rose-100',
    },
    {
      label: 'Reports',
      icon: ChartNoAxesCombined,
      onClick: () => router.push('/reports/finance'),
      color: 'text-indigo-600 bg-indigo-50 border-indigo-200 hover:bg-indigo-100',
    },
    {
      label: 'Member Search',
      icon: Search,
      onClick: () => openModal('global-search'),
      color: 'text-slate-600 bg-slate-50 border-slate-200 hover:bg-slate-100',
    },
  ];

  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-card">
      <h3 className="text-sm font-bold text-[#17243B] mb-3">Quick Actions</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {actions.map((act, i) => {
          const Icon = act.icon;
          return (
            <button
              key={i}
              onClick={act.onClick}
              className={`p-3 rounded-xl border flex flex-col items-center justify-center text-center gap-2 transition-all duration-150 hover:shadow-xs group cursor-pointer ${act.color}`}
            >
              <Icon className="w-5 h-5 transition-transform group-hover:scale-110" />
              <span className="text-xs font-bold text-slate-800 leading-tight">
                {act.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
