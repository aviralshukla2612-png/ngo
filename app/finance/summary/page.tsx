'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/utils';
import { PieChart } from 'lucide-react';

export default function FinancialSummaryPage() {
  const { stats, members, agents } = useApp();

  const membershipCollections = 1250000;
  const subscriptionCollections = 1820000;
  const insuranceCollections = 680000;
  const schemeCollections = 540000;
  const memberContributions = 585000;
  const totalCollections = stats.totalCollections;
  const welfareDisbursements = stats.totalDisbursements;
  const agentCommissions = agents.reduce((sum, a) => sum + a.commissionPaid, 0);
  const officeExpenses = 68500;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Financial Summary & Balance Statement"
        subtitle="Clear breakdown between collections, allocated project funds and actual beneficiary disbursements"
        breadcrumbs={[
          { label: 'Finance & Accounts', href: '/finance/payments' },
          { label: 'Financial Summary' },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Collections Breakdown */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 space-y-4 text-xs">
          <h3 className="font-bold text-sm text-[#17243B] border-b pb-2">Collections & Inflows</h3>
          <div className="space-y-2.5">
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-600">Membership Registration Collections:</span>
              <span className="font-bold text-slate-900">{formatCurrency(membershipCollections)}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-600">Monthly/Yearly Subscription Collections:</span>
              <span className="font-bold text-slate-900">{formatCurrency(subscriptionCollections)}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-600">Insurance Premium Collections:</span>
              <span className="font-bold text-slate-900">{formatCurrency(insuranceCollections)}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-600">Welfare Scheme EMI Collections:</span>
              <span className="font-bold text-slate-900">{formatCurrency(schemeCollections)}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-600">Member & Public Assistance Contributions:</span>
              <span className="font-bold text-slate-900">{formatCurrency(memberContributions)}</span>
            </div>
            <div className="flex justify-between pt-2 border-t font-black text-sm text-emerald-700">
              <span>Total Mobilized Collections:</span>
              <span>{formatCurrency(totalCollections)}</span>
            </div>
          </div>
        </div>

        {/* Disbursements & Overheads */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 space-y-4 text-xs">
          <h3 className="font-bold text-sm text-[#17243B] border-b pb-2">Disbursements & Expenditures</h3>
          <div className="space-y-2.5">
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-600">Direct Beneficiary Welfare Disbursements:</span>
              <span className="font-bold text-blue-700">{formatCurrency(welfareDisbursements)}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-600">Field Agent Commissions Paid:</span>
              <span className="font-bold text-amber-800">{formatCurrency(agentCommissions)}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-600">Office Administration & Print Consumables:</span>
              <span className="font-bold text-rose-700">{formatCurrency(officeExpenses)}</span>
            </div>
            <div className="flex justify-between pt-2 border-t font-black text-sm text-[#17243B]">
              <span>Net Foundation Operating Reserve:</span>
              <span className="text-emerald-700">{formatCurrency(totalCollections - welfareDisbursements - agentCommissions - officeExpenses)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
