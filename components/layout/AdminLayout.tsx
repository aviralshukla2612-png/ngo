'use client';

import React, { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { RegisterMemberModal } from '@/components/modals/RegisterMemberModal';
import { AddAssistanceRequestModal } from '@/components/modals/AddAssistanceRequestModal';
import { AddFundModal } from '@/components/modals/AddFundModal';
import { DisbursementModal } from '@/components/modals/DisbursementModal';
import { ReceiptModal } from '@/components/modals/ReceiptModal';
import { BondModal } from '@/components/modals/BondModal';
import { DocumentViewerModal } from '@/components/modals/DocumentViewerModal';
import { GlobalSearchModal } from '@/components/modals/GlobalSearchModal';
import { ViewDetailsModal } from '@/components/modals/ViewDetailsModal';
import { useApp } from '@/context/AppContext';
import { CheckCircle2, AlertTriangle, Info, XCircle, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { toasts, removeToast, isAuthenticated } = useApp();

  // Load saved sidebar state from localStorage safely
  useEffect(() => {
    try {
      const saved = localStorage.getItem('ngo_sidebar_open');
      if (saved !== null) {
        setSidebarOpen(saved === 'true');
      }
    } catch {
      // Ignore localStorage errors
    }
  }, []);

  const handleToggleSidebar = () => {
    setSidebarOpen((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('ngo_sidebar_open', String(next));
      } catch {
        // Ignore localStorage errors
      }
      return next;
    });
  };

  // If not authenticated and not on login page, redirect to login
  useEffect(() => {
    if (!isAuthenticated && pathname !== '/login') {
      router.push('/login');
    }
  }, [isAuthenticated, pathname, router]);

  // If on the login page, render ONLY the login page full-screen without sidebar or header
  if (pathname === '/login') {
    return (
      <div className="min-h-screen w-full bg-[#17243B] text-slate-800">
        {children}

        {/* Toast Notification Stack for error or success messages on login */}
        <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm pointer-events-none">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className={cn(
                'pointer-events-auto p-3.5 rounded-xl border shadow-xl flex items-start gap-3 animate-in slide-in-from-bottom-3 duration-200 bg-white',
                toast.type === 'success' && 'border-emerald-200 text-emerald-950',
                toast.type === 'error' && 'border-red-200 text-red-950',
                toast.type === 'warning' && 'border-amber-200 text-amber-950',
                toast.type === 'info' && 'border-blue-200 text-blue-950'
              )}
            >
              {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />}
              {toast.type === 'error' && <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />}
              {toast.type === 'warning' && <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />}
              {toast.type === 'info' && <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />}

              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold">{toast.title}</div>
                <div className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">{toast.message}</div>
              </div>

              <button
                type="button"
                onClick={() => removeToast(toast.id)}
                className="p-1 text-slate-400 hover:text-slate-700 -mr-1 -mt-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F7FA] text-slate-800 flex relative">
      {/* Sidebar (Desktop: 260px expanded / 72px collapsed; Mobile: 260px slide-out drawer) */}
      <Sidebar isOpen={sidebarOpen} onToggle={handleToggleSidebar} />

      {/* Mobile Backdrop Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-30 lg:hidden cursor-pointer"
        />
      )}

      {/* Main Content Area */}
      <div
        className={cn(
          'flex-1 flex flex-col min-w-0 transition-all duration-200 ease-in-out',
          sidebarOpen ? 'lg:ml-[260px]' : 'lg:ml-[72px]'
        )}
      >
        {/* Header */}
        <Header onToggleSidebar={handleToggleSidebar} />

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-6 max-w-7xl w-full mx-auto space-y-6">
          {children}
        </main>
      </div>

      {/* Modals */}
      <RegisterMemberModal />
      <AddAssistanceRequestModal />
      <AddFundModal />
      <DisbursementModal />
      <ReceiptModal />
      <BondModal />
      <DocumentViewerModal />
      <GlobalSearchModal />
      <ViewDetailsModal />

      {/* Global Toast Stack */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={cn(
              'pointer-events-auto p-3.5 rounded-xl border shadow-xl flex items-start gap-3 animate-in slide-in-from-bottom-3 duration-200 bg-white',
              toast.type === 'success' && 'border-emerald-200 text-emerald-950',
              toast.type === 'error' && 'border-red-200 text-red-950',
              toast.type === 'warning' && 'border-amber-200 text-amber-950',
              toast.type === 'info' && 'border-blue-200 text-blue-950'
            )}
          >
            {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />}
            {toast.type === 'error' && <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />}
            {toast.type === 'warning' && <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />}
            {toast.type === 'info' && <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />}

            <div className="flex-1 min-w-0">
              <div className="text-xs font-bold">{toast.title}</div>
              <div className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">{toast.message}</div>
            </div>

            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              className="p-1 text-slate-400 hover:text-slate-700 -mr-1 -mt-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
