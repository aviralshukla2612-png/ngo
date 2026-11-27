'use client';

import React, { useState } from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/utils';
import { BadgePercent, Sparkles } from 'lucide-react';

export default function AgentCommissionPaymentPage() {
  const { agents, payAgentCommission } = useApp();
  const [selectedAgentId, setSelectedAgentId] = useState(agents[0]?.id || 'AGT-101');
  const [amount, setAmount] = useState(15000);
  const [mode, setMode] = useState('Bank Transfer');
  const [refNo, setRefNo] = useState('NEFT/COMM/' + Math.floor(10000 + Math.random() * 90000));

  const targetAgent = agents.find((a) => a.id === selectedAgentId);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    payAgentCommission(selectedAgentId, Number(amount), mode, refNo);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Agent Commission Payment"
        subtitle="Settle earned field commissions and generate official payment vouchers"
        breadcrumbs={[
          { label: 'Agents & Staff', href: '/agents' },
          { label: 'Commission Payment' },
        ]}
      />

      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 max-w-lg mx-auto">
        <form onSubmit={handlePay} className="space-y-4 text-xs">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Select Field Agent *</label>
            <select
              value={selectedAgentId}
              onChange={(e) => setSelectedAgentId(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:ring-1 focus:ring-[#C6973F] font-medium"
            >
              {agents.map((ag) => (
                <option key={ag.id} value={ag.id}>
                  {ag.name} ({ag.id}) — Outstanding: ₹{ag.outstandingCommission.toLocaleString('en-IN')}
                </option>
              ))}
            </select>
          </div>

          {targetAgent && (
            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-600">Total Collections:</span>
                <span className="font-bold">{formatCurrency(targetAgent.totalCollections)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Commission Earned:</span>
                <span className="font-bold text-emerald-700">{formatCurrency(targetAgent.commissionEarned)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Outstanding Payable:</span>
                <span className="font-black text-amber-800">{formatCurrency(targetAgent.outstandingCommission)}</span>
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Settlement Payment Amount (INR) *</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full px-3 py-2 border rounded-lg focus:ring-1 focus:ring-[#C6973F] font-bold text-emerald-800"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Payment Mode</label>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:ring-1 focus:ring-[#C6973F]"
              >
                <option value="Bank Transfer">Bank Transfer / NEFT</option>
                <option value="UPI">UPI</option>
                <option value="Cheque">Cheque</option>
                <option value="Cash">Cash</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Reference No.</label>
              <input
                type="text"
                value={refNo}
                onChange={(e) => setRefNo(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:ring-1 focus:ring-[#C6973F]"
                required
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#17243B] hover:bg-[#263B59] text-white font-bold rounded-lg shadow-md flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C6973F]" />
              <span>Record Settlement & Issue Voucher</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
