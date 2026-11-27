'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { PageHeader } from './PageHeader';
import { ModuleNavigationTabs } from './ModuleNavigationTabs';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/utils';
import {
  CalendarClock,
  CheckSquare,
  Square,
  Search,
  Sparkles,
  HeartHandshake,
  ShieldCheck,
  Gift,
  Check,
  User,
  Filter,
  Eye,
  CreditCard,
  Coins,
  CheckCircle2,
} from 'lucide-react';

interface BulkEmiTemplateProps {
  schemeType: 'Marriage' | 'Suraksha Bima' | 'Mayra';
  title: string;
  subtitle: string;
}

export const BulkEmiTemplate: React.FC<BulkEmiTemplateProps> = ({
  schemeType,
  title,
  subtitle,
}) => {
  const { bulkEmiRecords, toggleBulkEmiSelection, selectAllBulkEmi, processSelectedBulkEmi, agents, openModal } = useApp() as any;
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Pending' | 'Paid'>('All');
  const [selectedAgent, setSelectedAgent] = useState('All');
  const [collectionMonth, setCollectionMonth] = useState('November 2024');
  const [paymentMode, setPaymentMode] = useState('Cash');
  const [refNo, setRefNo] = useState(`BULK-${Date.now().toString().slice(-6)}`);

  // Ensure checkboxes start unselected by default when viewing or switching schemes
  useEffect(() => {
    if (selectAllBulkEmi) {
      selectAllBulkEmi(schemeType, false);
    }
  }, [schemeType]);

  const emiTabs = [
    { label: 'Bulk Marriage EMI', href: '/bulk-emi/marriage', icon: HeartHandshake },
    { label: 'Bulk Suraksha Bima EMI', href: '/bulk-emi/bima', icon: ShieldCheck },
    { label: 'Bulk Mayra EMI', href: '/bulk-emi/mayra', icon: Gift },
  ];

  const schemeRecords = bulkEmiRecords.filter((r: any) => r.schemeType === schemeType);

  const filtered = schemeRecords.filter((r: any) => {
    const matchSearch =
      r.memberName.toLowerCase().includes(search.toLowerCase()) ||
      r.memberId.toLowerCase().includes(search.toLowerCase()) ||
      r.agentName?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || r.status === statusFilter;
    const matchAgent = selectedAgent === 'All' || r.agentName === selectedAgent;
    return matchSearch && matchStatus && matchAgent;
  });

  const pendingRecords = filtered.filter((r: any) => r.status === 'Pending');
  const selectedPending = pendingRecords.filter((r: any) => r.selected);
  const selectedCount = selectedPending.length;
  const selectedTotal = selectedPending.reduce((sum: number, r: any) => sum + r.emiAmount, 0);

  const isAllPendingSelected = pendingRecords.length > 0 && pendingRecords.every((r: any) => r.selected);

  const handleToggleSelectAll = () => {
    if (selectAllBulkEmi) {
      selectAllBulkEmi(schemeType, !isAllPendingSelected);
    } else {
      pendingRecords.forEach((r: any) => {
        if (r.selected === isAllPendingSelected) {
          toggleBulkEmiSelection(r.id);
        }
      });
    }
  };

  const handleProcessBulk = () => {
    processSelectedBulkEmi(schemeType, paymentMode, refNo);
    setRefNo(`BULK-${Date.now().toString().slice(-6)}`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        subtitle={subtitle}
        breadcrumbs={[
          { label: 'EMI Collection', href: '/bulk-emi/marriage' },
          { label: schemeType },
        ]}
      />

      {/* Contextual Tabs for EMI Schemes */}
      <ModuleNavigationTabs tabs={emiTabs} />

      {/* Batch Processing Controls Banner */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-card space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs flex-1 max-w-2xl">
            <div>
              <label className="block text-slate-500 font-bold mb-1">Collection Month</label>
              <select
                value={collectionMonth}
                onChange={(e) => setCollectionMonth(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg font-bold text-slate-800 bg-slate-50 focus:bg-white focus:ring-1 focus:ring-[#C6973F]"
              >
                <option value="November 2024">November 2024</option>
                <option value="December 2024">December 2024</option>
                <option value="January 2025">January 2025</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-500 font-bold mb-1">Payment Mode</label>
              <select
                value={paymentMode}
                onChange={(e) => setPaymentMode(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 bg-slate-50 focus:bg-white focus:ring-1 focus:ring-[#C6973F]"
              >
                <option value="Cash">Cash (Collected by Agent)</option>
                <option value="UPI">UPI Pool</option>
                <option value="Bank Transfer">Bank Transfer</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-500 font-bold mb-1">Batch Memo Ref</label>
              <input
                type="text"
                value={refNo}
                onChange={(e) => setRefNo(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 bg-slate-50 focus:bg-white focus:ring-1 focus:ring-[#C6973F] font-mono text-xs"
              />
            </div>
          </div>

          {/* Action & Counter Box */}
          <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-xl border border-slate-200">
            <div className="text-right min-w-[130px]">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                Selected Pending
              </span>
              <span className="text-sm font-black text-emerald-700">
                {selectedCount} / {pendingRecords.length} ({formatCurrency(selectedTotal)})
              </span>
            </div>

            <button
              type="button"
              onClick={handleProcessBulk}
              disabled={selectedCount === 0}
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold rounded-xl shadow-md transition-all cursor-pointer whitespace-nowrap"
            >
              <Coins className="w-4 h-4 text-emerald-100" />
              <span>Collect {formatCurrency(selectedTotal)}</span>
            </button>
          </div>
        </div>

        {/* Quick Selection Buttons & Filter Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => selectAllBulkEmi && selectAllBulkEmi(schemeType, true)}
              className="px-3 py-1.5 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 rounded-lg font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <CheckSquare className="w-3.5 h-3.5" />
              <span>Select All Pending ({pendingRecords.length})</span>
            </button>

            <button
              type="button"
              onClick={() => selectAllBulkEmi && selectAllBulkEmi(schemeType, false)}
              className="px-3 py-1.5 bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 rounded-lg font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Square className="w-3.5 h-3.5" />
              <span>Deselect All</span>
            </button>

            <div className="h-4 w-px bg-slate-200 mx-1 hidden sm:block" />

            {/* Status Pills */}
            <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200">
              {(['All', 'Pending', 'Paid'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-all cursor-pointer ${statusFilter === st
                      ? 'bg-white text-[#17243B] shadow-2xs'
                      : 'text-slate-500 hover:text-slate-900'
                    }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Search Input */}
          <div className="relative min-w-[220px]">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search member, ID, agent..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg bg-slate-50 focus:bg-white focus:ring-1 focus:ring-[#C6973F]"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200/90 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#17243B] text-slate-200 font-bold border-b border-slate-700">
              <tr>
                <th className="py-3.5 px-4 w-12 text-center">
                  <button
                    type="button"
                    onClick={handleToggleSelectAll}
                    className="p-1 rounded hover:bg-slate-800 transition-colors cursor-pointer inline-flex items-center justify-center"
                    title={isAllPendingSelected ? 'Deselect All' : 'Select All Pending'}
                  >
                    {isAllPendingSelected ? (
                      <CheckSquare className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-400" />
                    )}
                  </button>
                </th>
                <th className="py-3.5 px-4">Member ID</th>
                <th className="py-3.5 px-4">Member Name</th>
                <th className="py-3.5 px-4">Assigned Agent</th>
                <th className="py-3.5 px-4 text-right">EMI Amount</th>
                <th className="py-3.5 px-4 text-right">Paid</th>
                <th className="py-3.5 px-4 text-right">Outstanding</th>
                <th className="py-3.5 px-4">Month</th>
                <th className="py-3.5 px-4 text-center">Status</th>
                <th className="py-3.5 px-4">Receipt Ref</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={10} className="py-8 text-center text-slate-400">
                    No EMI records found matching your filters.
                  </td>
                </tr>
              ) : (
                filtered.map((emi: any) => {
                  const isPending = emi.status === 'Pending';
                  const isSelected = emi.selected && isPending;

                  return (
                    <tr
                      key={emi.id}
                      onClick={() => isPending && toggleBulkEmiSelection(emi.id)}
                      className={`transition-colors select-none ${isPending ? 'cursor-pointer hover:bg-slate-50' : 'bg-slate-50/40'
                        } ${isSelected ? 'bg-amber-50/70 font-semibold' : ''}`}
                    >
                      <td
                        className="py-3 px-4 text-center"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isPending) toggleBulkEmiSelection(emi.id);
                        }}
                      >
                        {isPending ? (
                          <button
                            type="button"
                            className="p-1 rounded hover:bg-slate-200 transition-colors cursor-pointer"
                          >
                            {emi.selected ? (
                              <CheckSquare className="w-4 h-4 text-emerald-600" />
                            ) : (
                              <Square className="w-4 h-4 text-slate-400" />
                            )}
                          </button>
                        ) : (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 mx-auto" />
                        )}
                      </td>
                      <td className="py-3 px-4 font-mono font-bold text-[#17243B]">{emi.memberId}</td>
                      <td className="py-3 px-4 font-bold text-slate-900">{emi.memberName}</td>
                      <td className="py-3 px-4 text-slate-600">{emi.agentName}</td>
                      <td className="py-3 px-4 text-right font-black text-slate-900">
                        {formatCurrency(emi.emiAmount)}
                      </td>
                      <td className="py-3 px-4 text-right font-bold text-emerald-700">
                        {formatCurrency(emi.paidAmount)}
                      </td>
                      <td className="py-3 px-4 text-right font-bold text-amber-700">
                        {formatCurrency(emi.outstandingAmount)}
                      </td>
                      <td className="py-3 px-4 text-slate-600">{emi.month}</td>
                      <td className="py-3 px-4 text-center">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${emi.status === 'Paid'
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                              : 'bg-amber-100 text-amber-900 border border-amber-200'
                            }`}
                        >
                          {emi.status === 'Paid' && <Check className="w-3 h-3 text-emerald-700" />}
                          <span>{emi.status}</span>
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono text-[11px] text-slate-500">
                        {emi.receiptNo ? (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              openModal('view-receipt', {
                                receiptNo: emi.receiptNo,
                                memberId: emi.memberId,
                                memberName: emi.memberName,
                                scheme: emi.schemeType,
                                amount: emi.paidAmount,
                                paymentMode: emi.paymentMode || 'Cash',
                                date: emi.month,
                              });
                            }}
                            className="text-[#C6973F] hover:underline font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <span>{emi.receiptNo}</span>
                            <Eye className="w-3 h-3 text-slate-400 hover:text-[#C6973F]" />
                          </button>
                        ) : (
                          '—'
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
