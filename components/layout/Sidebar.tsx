'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  UsersRound,
  UserPlus,
  FileBadge,
  History,
  FolderOpen,
  HeartHandshake,
  Gift,
  Scissors,
  ShieldCheck,
  Bike,
  Banknote,
  HandHeart,
  HandCoins,
  Wallet,
  CreditCard,
  ReceiptText,
  UserRoundCog,
  CalendarClock,
  ChartNoAxesCombined,
  Files,
  Settings2,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Building2,
  Coins,
  Landmark,
  BadgePercent,
  Receipt,
  FileCheck2,
  PieChart,
  LifeBuoy,
  RefreshCw,
  Menu,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useApp } from '@/context/AppContext';

interface NavItem {
  title: string;
  href: string;
  icon: any;
  badge?: string;
}

interface NavGroup {
  id: string;
  title: string;
  primaryHref: string;
  icon: any;
  items: NavItem[];
}

export const Sidebar: React.FC<{ isOpen: boolean; onToggle: () => void }> = ({ isOpen, onToggle }) => {
  const pathname = usePathname();
  const { openModal, requests, applications } = useApp();

  const pendingRequestsCount = requests.filter((r) => r.status === 'Collecting').length;
  const pendingAppsCount = applications.filter((a) => a.status === 'Pending').length;

  const navigationGroups: NavGroup[] = [
    {
      id: 'members',
      title: 'Members',
      primaryHref: '/members',
      icon: UsersRound,
      items: [
        { title: 'All Members', href: '/members', icon: UsersRound },
        { title: 'Register Member', href: '/members/register', icon: UserPlus },
        { title: 'Member Details', href: '/members/FM012345', icon: UsersRound },
        { title: 'Membership Subscription', href: '/members/subscriptions', icon: CalendarClock },
        { title: 'Membership Bond', href: '/members/bonds', icon: FileBadge },
        { title: 'Payment History', href: '/members/payments', icon: History },
        { title: 'Member Documents', href: '/members/documents', icon: FolderOpen },
      ],
    },
    {
      id: 'schemes',
      title: 'Welfare Schemes',
      primaryHref: '/schemes/general-marriage',
      icon: HeartHandshake,
      items: [
        { title: 'General Marriage Application', href: '/schemes/general-marriage', icon: HeartHandshake },
        { title: 'Marriage Congratulations Payment', href: '/schemes/marriage-congratulations', icon: Gift },
        { title: 'Marriage Sewing Machine Distribution', href: '/schemes/marriage-sewing-machine', icon: Scissors },
        { title: 'Mayra General Application', href: '/schemes/mayra-general', icon: Gift },
        { title: 'Mayra Congratulations Payment', href: '/schemes/mayra-congratulations', icon: CreditCard },
        { title: 'Insurance Bima Application', href: '/schemes/insurance-bima-app', icon: ShieldCheck },
        { title: 'Insurance Bima Payment', href: '/schemes/insurance-bima-payment', icon: Wallet },
        { title: 'Disability Cycle Distribution', href: '/schemes/disability-cycle', icon: Bike },
        { title: 'Balika Loan Application', href: '/schemes/balika-loan', icon: Banknote },
        { title: 'Financial Application Payment', href: '/schemes/financial-app-payment', icon: Landmark },
      ],
    },
    {
      id: 'assistance',
      title: 'Financial Assistance',
      primaryHref: '/assistance',
      icon: HandHeart,
      items: [
        { title: 'All Requests', href: '/assistance', icon: HandHeart, badge: pendingRequestsCount ? `${pendingRequestsCount}` : undefined },
        { title: 'Add Assistance Request', href: '/assistance/new', icon: HandHeart },
        { title: 'Request Details', href: '/assistance/REQ-0142', icon: HandHeart },
        { title: 'Contributions', href: '/assistance/contributions', icon: HandCoins },
        { title: 'Fund Collection', href: '/assistance/collection', icon: Wallet },
        { title: 'Fund Allocation', href: '/assistance/allocation', icon: PieChart },
        { title: 'Beneficiary Disbursement', href: '/assistance/disbursement', icon: Landmark },
        { title: 'Disbursement History', href: '/assistance/disbursement-history', icon: History },
        { title: 'Assistance Receipts', href: '/assistance/receipts', icon: ReceiptText },
      ],
    },
    {
      id: 'insurance',
      title: 'Insurance',
      primaryHref: '/insurance/plans',
      icon: ShieldCheck,
      items: [
        { title: 'Insurance Plans', href: '/insurance/plans', icon: ShieldCheck },
        { title: 'Insurance Applications', href: '/insurance/applications', icon: Files },
        { title: 'Insurance Members', href: '/insurance/members', icon: UsersRound },
        { title: 'Premium Collection', href: '/insurance/premiums', icon: Wallet },
        { title: 'Policy Details', href: '/insurance/policies', icon: FileCheck2 },
        { title: 'Insurance Claims', href: '/insurance/claims', icon: LifeBuoy },
        { title: 'Policy Renewal', href: '/insurance/renewals', icon: RefreshCw },
      ],
    },
    {
      id: 'agents',
      title: 'Agents & Commissions',
      primaryHref: '/agents',
      icon: UserRoundCog,
      items: [
        { title: 'Agent Registration', href: '/agents/register', icon: UserPlus },
        { title: 'Agent Directory', href: '/agents', icon: UserRoundCog },
        { title: 'Agent Details', href: '/agents/AGT-101', icon: UserRoundCog },
        { title: 'Agent Commission Payment', href: '/agents/commissions', icon: BadgePercent },
        { title: 'Agent Commission Report', href: '/agents/commission-reports', icon: ChartNoAxesCombined },
        { title: 'Agent Wise Report', href: '/agents/agent-reports', icon: ChartNoAxesCombined },
        { title: 'Agent Permissions', href: '/agents/permissions', icon: ShieldCheck },
      ],
    },
    {
      id: 'bulkEmi',
      title: 'EMI Collection',
      primaryHref: '/bulk-emi/marriage',
      icon: CalendarClock,
      items: [
        { title: 'Bulk Marriage EMI', href: '/bulk-emi/marriage', icon: HeartHandshake },
        { title: 'Bulk Suraksha Bima EMI', href: '/bulk-emi/bima', icon: ShieldCheck },
        { title: 'Bulk Mayra EMI', href: '/bulk-emi/mayra', icon: Gift },
      ],
    },
    {
      id: 'finance',
      title: 'Finance & Accounts',
      primaryHref: '/finance/payments',
      icon: Wallet,
      items: [
        { title: 'Payment Management', href: '/finance/payments', icon: CreditCard },
        { title: 'All Collections', href: '/finance/collections', icon: Coins },
        { title: 'Fund Management', href: '/finance/funds', icon: Wallet },
        { title: 'Beneficiary Payments', href: '/finance/beneficiary-payments', icon: Landmark },
        { title: 'Agent Commission Payments', href: '/finance/agent-commissions', icon: BadgePercent },
        { title: 'Expenses', href: '/finance/expenses', icon: Receipt },
        { title: 'Income Report', href: '/finance/income', icon: ChartNoAxesCombined },
        { title: 'Cashbook', href: '/finance/cashbook', icon: FolderOpen },
        { title: 'Bank Transactions', href: '/finance/bank-transactions', icon: Landmark },
        { title: 'Financial Summary', href: '/finance/summary', icon: PieChart },
      ],
    },
    {
      id: 'documents',
      title: 'Documents & Reports',
      primaryHref: '/documents/bonds',
      icon: Files,
      items: [
        { title: 'Membership Bonds', href: '/documents/bonds', icon: FileBadge },
        { title: 'Scheme Bonds', href: '/documents/scheme-bonds', icon: FileCheck2 },
        { title: 'Payment Receipts', href: '/documents/payment-receipts', icon: ReceiptText },
        { title: 'Contribution Receipts', href: '/documents/contribution-receipts', icon: Receipt },
        { title: 'Disbursement Vouchers', href: '/documents/disbursement-vouchers', icon: Landmark },
        { title: 'Application Documents', href: '/documents/application-docs', icon: FolderOpen },
        { title: 'Member Reports', href: '/reports/members', icon: ChartNoAxesCombined },
        { title: 'Scheme Reports', href: '/reports/schemes', icon: ChartNoAxesCombined },
        { title: 'Financial Reports', href: '/reports/finance', icon: ChartNoAxesCombined },
        { title: 'Agent Reports', href: '/reports/agents', icon: ChartNoAxesCombined },
        { title: 'EMI Reports', href: '/reports/emi', icon: ChartNoAxesCombined },
      ],
    },
    {
      id: 'settings',
      title: 'Settings',
      primaryHref: '/settings/organization',
      icon: Settings2,
      items: [
        { title: 'Organization Profile', href: '/settings/organization', icon: Building2 },
        { title: 'NGO Branding', href: '/settings/branding', icon: Sparkles },
        { title: 'Membership Settings', href: '/settings/membership', icon: UsersRound },
        { title: 'Scheme Settings', href: '/settings/schemes', icon: HeartHandshake },
        { title: 'Subscription Settings', href: '/settings/subscriptions', icon: CalendarClock },
        { title: 'Commission Settings', href: '/settings/commissions', icon: BadgePercent },
        { title: 'Receipt Templates', href: '/settings/receipt-templates', icon: ReceiptText },
        { title: 'Bond Templates', href: '/settings/bond-templates', icon: FileBadge },
        { title: 'Demo Data Reset', href: '/settings/reset', icon: RefreshCw },
      ],
    },
  ];

  // Accordion state: by default expand the group matching the current route
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});

  useEffect(() => {
    // Automatically expand the group that matches the current pathname
    const activeGroup = navigationGroups.find((g) =>
      g.items.some((item) => pathname === item.href)
    );
    if (activeGroup) {
      setExpandedGroups((prev) => ({ ...prev, [activeGroup.id]: true }));
    }
  }, [pathname]);

  const toggleGroup = (groupId: string) => {
    setExpandedGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  const isDashboardActive = pathname === '/';

  return (
    <aside
      className={cn(
        'fixed inset-y-0 left-0 z-40 flex flex-col bg-[#17243B] text-slate-200 transition-all duration-200 ease-in-out shadow-2xl',
        isOpen
          ? 'w-[260px] translate-x-0'
          : 'w-[72px] max-lg:-translate-x-full lg:translate-x-0'
      )}
    >
      {/* Brand Header */}
      <div className="flex items-center justify-between h-16 px-4 bg-[#131d30] border-b border-slate-700/60 shrink-0">
        {isOpen ? (
          <>
            <Link
              href="/"
              className="flex items-center gap-3 overflow-hidden select-none min-w-0"
              title="Foundation Management System"
            >
              {/* Logo Crest */}
              <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-gradient-to-br from-[#C6973F] to-[#996e23] flex items-center justify-center text-white shadow-md shadow-amber-900/40">
                <HandHeart className="w-5 h-5 text-amber-100" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-bold text-sm text-white tracking-wide truncate">
                  Foundation
                </span>
                <span className="text-[10px] text-[#C6973F] font-semibold tracking-wider uppercase truncate">
                  Management System
                </span>
              </div>
            </Link>

            {/* Toggle Collapse Button */}
            <button
              type="button"
              onClick={onToggle}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
              title="Collapse Sidebar"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </>
        ) : (
          /* When Collapsed: Open Sidebar Button */
          <div className="w-full flex items-center justify-center">
            <button
              type="button"
              onClick={onToggle}
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C6973F] to-[#996e23] hover:from-[#d8a84c] hover:to-[#b58632] flex items-center justify-center text-white shadow-md shadow-amber-900/40 transition-all cursor-pointer group"
              title="Click to Open Sidebar"
            >
              <ChevronRight className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
            </button>
          </div>
        )}
      </div>

      {/* Main Navigation List - Independently Scrollable */}
      <div className="flex-1 overflow-y-auto px-2 py-3 space-y-1 select-none scrollbar-thin scrollbar-thumb-slate-700">
        {/* 1. Dashboard (Direct Link) */}
        <div className="relative group">
          <Link
            href="/"
            className={cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150',
              isDashboardActive
                ? 'bg-gradient-to-r from-[#C6973F] to-[#b58632] text-white shadow-md shadow-amber-950/40 font-semibold'
                : 'text-slate-300 hover:bg-[#263B59] hover:text-white',
              !isOpen && 'justify-center px-0'
            )}
            title={!isOpen ? 'Dashboard' : undefined}
          >
            <LayoutDashboard
              className={cn(
                'w-4 h-4 flex-shrink-0 transition-transform group-hover:scale-110',
                isDashboardActive ? 'text-white' : 'text-slate-400 group-hover:text-[#C6973F]'
              )}
            />
            {isOpen && <span className="truncate text-xs font-semibold">Dashboard</span>}
          </Link>

          {/* Hover Tooltip in Collapsed Mode */}
          {!isOpen && (
            <div className="hidden group-hover:flex absolute left-full top-1/2 -translate-y-1/2 ml-2 z-50 bg-[#17243B] text-white text-xs font-semibold px-3 py-1.5 rounded-md shadow-xl border border-slate-700 whitespace-nowrap pointer-events-none">
              Dashboard
            </div>
          )}
        </div>

        {/* 2 to 10. Primary Module Groups */}
        {navigationGroups.map((group) => {
          const isExpanded = Boolean(expandedGroups[group.id]);
          const hasActiveChild = group.items.some((item) => pathname === item.href);
          const GroupIcon = group.icon;

          return (
            <div key={group.id} className="relative group/parent space-y-0.5">
              {/* Group Header */}
              {isOpen ? (
                <button
                  type="button"
                  onClick={() => toggleGroup(group.id)}
                  className={cn(
                    'w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/60 transition-colors cursor-pointer select-none',
                    hasActiveChild && 'text-[#C6973F] font-bold bg-[#131d30]/60'
                  )}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <GroupIcon
                      className={cn(
                        'w-4 h-4 flex-shrink-0',
                        hasActiveChild ? 'text-[#C6973F]' : 'text-slate-400'
                      )}
                    />
                    <span className="truncate">{group.title}</span>
                  </div>
                  {isExpanded ? (
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  )}
                </button>
              ) : (
                /* Collapsed Icon Button */
                <Link
                  href={group.primaryHref}
                  className={cn(
                    'w-full flex items-center justify-center py-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#263B59] transition-colors',
                    hasActiveChild && 'bg-[#C6973F] text-white shadow-sm'
                  )}
                  title={group.title}
                >
                  <GroupIcon className={cn('w-4 h-4', hasActiveChild && 'text-white')} />
                </Link>
              )}

              {/* Expanded Sub-items (When Sidebar is Open) */}
              {isOpen && isExpanded && (
                <div className="pl-6 pr-1 py-0.5 space-y-0.5 border-l border-slate-700/50 ml-4 animate-in fade-in duration-150">
                  {group.items.map((item) => {
                    const isActive = pathname === item.href;
                    const ItemIcon = item.icon;

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                          'flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all duration-100',
                          isActive
                            ? 'bg-gradient-to-r from-[#C6973F] to-[#b58632] text-white shadow-xs font-semibold'
                            : 'text-slate-300 hover:text-white hover:bg-[#263B59]/80'
                        )}
                      >
                        <ItemIcon
                          className={cn(
                            'w-3.5 h-3.5 flex-shrink-0',
                            isActive ? 'text-white' : 'text-slate-400'
                          )}
                        />
                        <span className="truncate flex-1">{item.title}</span>
                        {item.badge && (
                          <span
                            className={cn(
                              'text-[10px] px-1.5 py-0.2 rounded-full font-bold',
                              isActive
                                ? 'bg-white text-slate-900'
                                : 'bg-[#C6973F]/20 text-[#C6973F] border border-[#C6973F]/30'
                            )}
                          >
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              )}

              {/* Hover Dropdown Menu in Collapsed Mode */}
              {!isOpen && (
                <div className="hidden group-hover/parent:block absolute left-full top-0 ml-2 z-50 w-56 bg-[#17243B] border border-slate-700 rounded-xl shadow-2xl p-2 animate-in fade-in slide-in-from-left-2 duration-150">
                  <div className="px-2.5 py-1.5 text-[11px] font-bold text-[#C6973F] uppercase tracking-wider border-b border-slate-700/60 mb-1">
                    {group.title}
                  </div>
                  <div className="max-h-72 overflow-y-auto space-y-0.5 scrollbar-thin">
                    {group.items.map((item) => {
                      const isActive = pathname === item.href;
                      const ItemIcon = item.icon;

                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={cn(
                            'flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors',
                            isActive
                              ? 'bg-[#C6973F] text-white font-semibold'
                              : 'text-slate-300 hover:text-white hover:bg-[#263B59]'
                          )}
                        >
                          <ItemIcon className="w-3.5 h-3.5 text-slate-400" />
                          <span className="truncate flex-1">{item.title}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Fixed Demo Mode Indicator */}
      <div className="p-3 bg-[#131d30] border-t border-slate-700/60 shrink-0">
        {isOpen ? (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] text-slate-300 font-semibold truncate">Demo Admin Mode</span>
                <span className="text-[9px] text-slate-400 truncate">Foundation ERP</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => openModal('register-member')}
              className="text-[11px] px-2.5 py-1 rounded-md bg-[#C6973F] text-white hover:bg-[#b58632] font-semibold transition-colors cursor-pointer shrink-0 shadow-xs"
              title="Register Member"
            >
              + Register
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" title="Demo Admin Mode" />
            <button
              type="button"
              onClick={() => openModal('register-member')}
              className="w-7 h-7 rounded-md bg-[#C6973F] text-white flex items-center justify-center hover:bg-[#b58632] transition-colors cursor-pointer text-xs font-bold"
              title="Quick Register Member"
            >
              +
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};
