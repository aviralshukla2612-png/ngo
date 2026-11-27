'use client';

import React, { useState } from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { ModuleNavigationTabs } from '@/components/shared/ModuleNavigationTabs';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Search, CreditCard, ReceiptText, Filter, Coins, Wallet, Landmark, Receipt, ChartNoAxesCombined, FolderOpen, PieChart } from 'lucide-react';

export default function PaymentManagementPage() {
  const { payments, openModal } = useApp();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');

  const filtered = payments.filter((p) => {
    const matchSearch =
      p.memberName.toLowerCase().includes(search.toLowerCase()) ||
      p.transactionId.toLowerCase().includes(search.toLowerCase()) ||
      p.reference.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === 'All' || p.type === typeFilter;
    return matchSearch && matchType;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Payment & Collections Ledger"
        subtitle="Central transaction audit trail of all receipts, subscriptions, contributions and disbursements"
        breadcrumbs={[
          { label: 'Finance & Accounts', href: '/finance/payments' },
          { label: 'Payment Management' },
        ]}
      />

      {/* Finance Contextual Module Tabs */}
      <ModuleNavigationTabs
        tabs={[
          { label: 'Payments', href: '/finance/payments', icon: CreditCard },
          { label: 'Collections', href: '/finance/collections', icon: Coins },
          { label: 'Fund Management', href: '/finance/funds', icon: Wallet },
          { label: 'Expenses', href: '/finance/expenses', icon: Receipt },
          { label: 'Cashbook', href: '/finance/cashbook', icon: FolderOpen },
          { label: 'Bank Transactions', href: '/finance/bank-transactions', icon: Landmark },
          { label: 'Summary', href: '/finance/summary', icon: PieChart },
        ]}
      />

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search transaction ID, member or reference..."
            className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 text-xs">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-500 font-semibold">Category:</span>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-2.5 py-1 border border-slate-300 rounded-lg text-xs"
          >
            <option value="All">All Categories</option>
            <option value="Membership Registration">Membership Registration</option>
            <option value="Member Contribution">Member Contribution</option>
            <option value="Insurance Premium">Insurance Premium</option>
            <option value="EMI Collection">EMI Collection</option>
            <option value="Beneficiary Disbursement">Beneficiary Disbursement</option>
            <option value="Agent Commission">Agent Commission</option>
            <option value="Office Expense">Office Expense</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Transaction ID</th>
                <th className="py-3 px-4">Member / Counterparty</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4 text-right">Amount</th>
                <th className="py-3 px-4">Mode</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Reference</th>
                <th className="py-3 px-4 text-center">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-[#17243B]">{p.transactionId}</td>
                  <td className="py-3 px-4 font-bold text-slate-900">{p.memberName}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded bg-slate-100 font-semibold text-[10px] text-slate-700">
                      {p.type}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-black text-emerald-700">
                    {formatCurrency(p.amount)}
                  </td>
                  <td className="py-3 px-4 font-semibold text-slate-600">{p.mode}</td>
                  <td className="py-3 px-4 text-slate-600">{formatDate(p.date)}</td>
                  <td className="py-3 px-4 font-mono text-[11px] text-slate-500">{p.reference}</td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() =>
                        openModal('view-receipt', {
                          receiptNo: p.receiptNo || 'REC-PAY-001',
                          date: p.date,
                          memberId: p.memberId,
                          memberName: p.memberName,
                          purpose: p.type,
                          amount: p.amount,
                          paymentMode: p.mode,
                          refNo: p.reference,
                          collectedBy: p.collectedBy || 'Admin Desk',
                        })
                      }
                      className="p-1 text-[#C6973F] hover:bg-amber-50 rounded"
                    >
                      <ReceiptText className="w-4 h-4 mx-auto" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
