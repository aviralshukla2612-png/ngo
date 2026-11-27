'use client';

import React from 'react';
import {
  UsersRound,
  Banknote,
  HandHeart,
  FileText,
  ShieldCheck,
  Bike,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/utils';

export const StatCards: React.FC = () => {
  const { stats } = useApp();

  const cards = [
    {
      title: 'Total Members',
      value: stats.totalMembers.toLocaleString('en-IN'),
      trend: '+3.2%',
      isPositive: true,
      icon: UsersRound,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      title: 'Total Collections',
      value: formatCurrency(stats.totalCollections),
      trend: '+12.8%',
      isPositive: true,
      icon: Banknote,
      color: 'bg-amber-50 text-amber-600',
    },
    {
      title: 'Total Disbursements',
      value: formatCurrency(stats.totalDisbursements),
      trend: '+8.6%',
      isPositive: true,
      icon: HandHeart,
      color: 'bg-rose-50 text-rose-600',
    },
    {
      title: 'Applications',
      value: stats.totalApplications.toLocaleString('en-IN'),
      trend: '+5.6%',
      isPositive: true,
      icon: FileText,
      color: 'bg-purple-50 text-purple-600',
    },
    {
      title: 'Insurance Members',
      value: stats.insuranceMembers.toLocaleString('en-IN'),
      trend: 'Active',
      isPositive: true,
      icon: ShieldCheck,
      color: 'bg-indigo-50 text-indigo-600',
    },
    {
      title: 'Benefits Distributed',
      value: stats.benefitsDistributed.toLocaleString('en-IN'),
      trend: 'Delivered',
      isPositive: true,
      icon: Bike,
      color: 'bg-emerald-50 text-emerald-600',
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 md:gap-4">
      {cards.map((c, i) => {
        const Icon = c.icon;
        return (
          <div
            key={i}
            className="p-4 bg-white rounded-xl border border-slate-200/90 shadow-card hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-2">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${c.color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                <TrendingUp className="w-3 h-3" />
                {c.trend}
              </span>
            </div>

            <div>
              <div className="text-base sm:text-lg font-black text-[#17243B] tracking-tight truncate">
                {c.value}
              </div>
              <div className="text-[11px] font-semibold text-slate-500 mt-0.5">
                {c.title}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
