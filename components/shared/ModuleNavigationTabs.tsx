'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface TabItem {
  label: string;
  href: string;
  icon?: LucideIcon;
  badge?: string | number;
}

interface ModuleNavigationTabsProps {
  tabs: TabItem[];
  className?: string;
}

export const ModuleNavigationTabs: React.FC<ModuleNavigationTabsProps> = ({ tabs, className }) => {
  const pathname = usePathname();

  return (
    <div className={cn('bg-white border border-slate-200/80 rounded-xl p-1 shadow-xs overflow-x-auto flex items-center gap-1.5 scrollbar-none', className)}>
      {tabs.map((tab) => {
        const isActive = pathname === tab.href || (tab.href !== '/' && pathname.startsWith(tab.href) && tab.href.split('/').length > 2);
        const Icon = tab.icon;

        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={cn(
              'flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-150',
              isActive
                ? 'bg-[#17243B] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
            )}
          >
            {Icon && (
              <Icon
                className={cn(
                  'w-3.5 h-3.5',
                  isActive ? 'text-[#C6973F]' : 'text-slate-400'
                )}
              />
            )}
            <span>{tab.label}</span>
            {tab.badge !== undefined && (
              <span
                className={cn(
                  'text-[10px] px-1.5 py-0.2 rounded-full font-bold',
                  isActive
                    ? 'bg-[#C6973F] text-slate-900'
                    : 'bg-slate-200 text-slate-700'
                )}
              >
                {tab.badge}
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
};
