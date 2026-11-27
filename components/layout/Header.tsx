'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Bell,
  ChevronDown,
  RotateCcw,
  Shield,
  CheckCircle2,
  AlertTriangle,
  Info,
  Calendar,
  Plus,
  UsersRound,
  HandHeart,
  Wallet,
  Landmark,
  UserPlus,
  CreditCard,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { cn } from '@/lib/utils';

export const Header: React.FC<{ onToggleSidebar?: () => void }> = () => {
  const router = useRouter();
  const { openModal, resetDemoData, notifications = [], requests, applications, logout } = useApp() as any;
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showCreateMenu, setShowCreateMenu] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('This Month');

  const createMenuRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (createMenuRef.current && !createMenuRef.current.contains(e.target as Node)) {
        setShowCreateMenu(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const pendingCount = (requests?.filter((r: any) => r.status === 'Collecting')?.length || 0) +
                       (applications?.filter((a: any) => a.status === 'Pending')?.length || 0);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 md:px-6 bg-white border-b border-slate-200/90 shadow-2xs">
      {/* Left: Platform Branding */}
      <div className="flex items-center">
        <div className="flex flex-col">
          <span className="text-sm font-bold text-[#17243B] tracking-wide whitespace-nowrap">
            Foundation Admin Panel
          </span>
          <span className="text-[11px] text-slate-400 font-medium hidden sm:inline whitespace-nowrap">
            NGO Welfare & Community Support Platform
          </span>
        </div>
      </div>

      {/* Right: Quick Create, Date Filter, Demo Badge, Notifications, Admin Profile */}
      <div className="flex items-center gap-2 md:gap-3">
        {/* Global + Create Button */}
        <div className="relative" ref={createMenuRef}>
          <button
            type="button"
            onClick={() => setShowCreateMenu(!showCreateMenu)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-[#C6973F] to-[#b58632] hover:from-[#d4a44b] hover:to-[#c6973f] text-white rounded-lg text-xs font-bold shadow-xs transition-all active:scale-95 cursor-pointer select-none"
            title="Create New Record"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Create</span>
            <ChevronDown className={cn('w-3.5 h-3.5 transition-transform duration-150', showCreateMenu && 'rotate-180')} />
          </button>

          {showCreateMenu && (
            <div className="absolute right-0 mt-2 w-60 bg-white border border-slate-200 rounded-xl shadow-xl py-1.5 z-50 animate-in fade-in slide-in-from-top-2">
              <div className="px-3.5 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                Quick Shortcuts
              </div>
              <div className="py-1">
                <button
                  type="button"
                  onClick={() => {
                    setShowCreateMenu(false);
                    openModal('register-member');
                  }}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#C6973F] transition-colors cursor-pointer text-left"
                >
                  <UsersRound className="w-4 h-4 text-amber-600" />
                  <span>Register Member</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowCreateMenu(false);
                    openModal('add-assistance');
                  }}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#C6973F] transition-colors cursor-pointer text-left"
                >
                  <HandHeart className="w-4 h-4 text-emerald-600" />
                  <span>Add Assistance Request</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowCreateMenu(false);
                    openModal('add-fund');
                  }}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#C6973F] transition-colors cursor-pointer text-left"
                >
                  <Wallet className="w-4 h-4 text-blue-600" />
                  <span>Add Fund</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowCreateMenu(false);
                    openModal('disbursement');
                  }}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#C6973F] transition-colors cursor-pointer text-left"
                >
                  <Landmark className="w-4 h-4 text-indigo-600" />
                  <span>Record Disbursement</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowCreateMenu(false);
                    router.push('/agents/register');
                  }}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#C6973F] transition-colors cursor-pointer text-left"
                >
                  <UserPlus className="w-4 h-4 text-purple-600" />
                  <span>Register Agent</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowCreateMenu(false);
                    router.push('/finance/payments');
                  }}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#C6973F] transition-colors cursor-pointer text-left"
                >
                  <CreditCard className="w-4 h-4 text-teal-600" />
                  <span>Record Payment</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Date Filter Dropdown */}
        <div className="relative hidden md:flex items-center">
          <button
            type="button"
            onClick={() => {
              const options = ['Today', 'This Week', 'This Month', 'This Quarter', 'This Year'];
              const next = options[(options.indexOf(selectedPeriod) + 1) % options.length];
              setSelectedPeriod(next);
            }}
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg border border-slate-200 transition-colors cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5 text-[#C6973F]" />
            <span>{selectedPeriod}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>
        </div>

        {/* Notifications Dropdown */}
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 text-slate-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
            title="Notifications"
          >
            <Bell className="w-5 h-5 text-slate-600" />
            {pendingCount > 0 && (
              <span className="absolute top-1 right-1 flex items-center justify-center w-4 h-4 text-[10px] font-bold text-white bg-red-500 rounded-full animate-bounce">
                {pendingCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2">
              <div className="px-4 py-2 border-b border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold text-[#17243B]">Notifications</span>
                <span className="text-[10px] text-slate-400">{pendingCount} Active Alerts</span>
              </div>
              <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                <div className="p-3 hover:bg-slate-50 transition-colors text-xs">
                  <div className="flex items-center gap-2 font-semibold text-amber-700">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                    <span>REQ-0142 Needs Contributions</span>
                  </div>
                  <p className="text-slate-600 mt-1">Rajesh Mehta marriage assistance is 65% funded. ₹35,000 remaining.</p>
                  <span className="text-[10px] text-slate-400 mt-1 block">15 mins ago</span>
                </div>
                <div className="p-3 hover:bg-slate-50 transition-colors text-xs">
                  <div className="flex items-center gap-2 font-semibold text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>REQ-0141 100% Funded</span>
                  </div>
                  <p className="text-slate-600 mt-1">Pooja Sharma Mayra assistance is ready for bank disbursement.</p>
                  <span className="text-[10px] text-slate-400 mt-1 block">1 hour ago</span>
                </div>
                <div className="p-3 hover:bg-slate-50 transition-colors text-xs">
                  <div className="flex items-center gap-2 font-semibold text-blue-700">
                    <Info className="w-3.5 h-3.5 text-blue-600" />
                    <span>New Application Submitted</span>
                  </div>
                  <p className="text-slate-600 mt-1">APP-1042 General Marriage application under verification.</p>
                  <span className="text-[10px] text-slate-400 mt-1 block">3 hours ago</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Admin Profile */}
        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2.5 p-1.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full bg-[#17243B] text-amber-300 font-bold flex items-center justify-center text-xs border border-[#C6973F]/40 shadow-xs">
              AD
            </div>
            <div className="hidden md:flex flex-col text-left">
              <span className="text-xs font-bold text-[#17243B]">Admin</span>
              <span className="text-[10px] text-[#C6973F] font-semibold">Super Admin</span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden md:block" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2">
              <div className="px-4 py-2 border-b border-slate-100">
                <p className="text-xs font-bold text-slate-800">Administrator</p>
                <p className="text-[11px] text-slate-500">admin@foundation.org</p>
              </div>

              <div className="py-1">
                <button
                  type="button"
                  onClick={() => {
                    setShowProfileMenu(false);
                    router.push('/settings/organization');
                  }}
                  className="w-full flex items-center gap-2 px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <Shield className="w-4 h-4 text-slate-400" />
                  <span>Admin Credentials & Profile</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowProfileMenu(false);
                    resetDemoData();
                  }}
                  className="w-full flex items-center gap-2 px-4 py-2 text-xs text-amber-700 hover:bg-amber-50 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4 text-amber-600" />
                  <span>Reset Demo Data</span>
                </button>
              </div>

              <div className="border-t border-slate-100 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setShowProfileMenu(false);
                    logout();
                    router.push('/login');
                  }}
                  className="w-full flex items-center gap-2 px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <span>Logout from Panel</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
