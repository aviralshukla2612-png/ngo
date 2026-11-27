'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs: BreadcrumbItem[];
  actions?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  breadcrumbs,
  actions,
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
      <div className="space-y-1">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
          <Link href="/" className="hover:text-[#17243B] flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>Dashboard</span>
          </Link>
          {breadcrumbs.map((b, i) => (
            <React.Fragment key={i}>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              {b.href ? (
                <Link href={b.href} className="hover:text-[#17243B] font-medium">
                  {b.label}
                </Link>
              ) : (
                <span className="text-[#C6973F] font-semibold">{b.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <h1 className="text-xl sm:text-2xl font-black text-[#17243B] tracking-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xs text-slate-500 font-medium">{subtitle}</p>
        )}
      </div>

      {actions && <div className="flex items-center gap-2.5 flex-wrap">{actions}</div>}
    </div>
  );
};
