'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/utils';
import { ChartNoAxesCombined } from 'lucide-react';

export default function AgentCommissionReportsPage() {
  const { agents } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Agent Commission Report"
        subtitle="Consolidated statement of commissions accrued, disbursed and outstanding balances across all field agents"
        breadcrumbs={[
          { label: 'Agents & Staff', href: '/agents' },
          { label: 'Commission Report' },
        ]}
      />

      <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Agent Name</th>
                <th className="py-3 px-4">Territory</th>
                <th className="py-3 px-4 text-center">Enrollments</th>
                <th className="py-3 px-4 text-right">Eligible Collections</th>
                <th className="py-3 px-4 text-right">Commission Earned</th>
                <th className="py-3 px-4 text-right">Paid to Date</th>
                <th className="py-3 px-4 text-right">Outstanding Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {agents.map((ag) => (
                <tr key={ag.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-bold text-slate-900">{ag.name} ({ag.id})</td>
                  <td className="py-3 px-4 text-slate-600">{ag.assignedArea}</td>
                  <td className="py-3 px-4 text-center font-bold">{ag.totalEnrollments}</td>
                  <td className="py-3 px-4 text-right font-bold text-slate-800">{formatCurrency(ag.totalCollections)}</td>
                  <td className="py-3 px-4 text-right font-bold text-emerald-700">{formatCurrency(ag.commissionEarned)}</td>
                  <td className="py-3 px-4 text-right font-semibold text-slate-700">{formatCurrency(ag.commissionPaid)}</td>
                  <td className="py-3 px-4 text-right font-black text-amber-700">{formatCurrency(ag.outstandingCommission)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
