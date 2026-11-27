'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import { UsersRound, ShieldCheck } from 'lucide-react';

export default function InsuranceMembersPage() {
  const { insurancePolicies } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Insured Members Directory"
        subtitle="All registered foundation members with active or claimed group community insurance coverage"
        breadcrumbs={[
          { label: 'Insurance Management', href: '/insurance/plans' },
          { label: 'Insurance Members' },
        ]}
      />

      <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Policy #</th>
                <th className="py-3 px-4">Member Name</th>
                <th className="py-3 px-4">Plan Name</th>
                <th className="py-3 px-4 text-right">Coverage Amount</th>
                <th className="py-3 px-4 text-right">Monthly Premium</th>
                <th className="py-3 px-4">Valid Until</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {insurancePolicies.map((pol) => (
                <tr key={pol.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-[#17243B]">{pol.policyNumber}</td>
                  <td className="py-3 px-4 font-bold text-slate-900">{pol.memberName} ({pol.memberId})</td>
                  <td className="py-3 px-4 font-semibold text-indigo-700">{pol.planName}</td>
                  <td className="py-3 px-4 text-right font-black text-slate-800">{formatCurrency(pol.coverageAmount)}</td>
                  <td className="py-3 px-4 text-right font-bold text-emerald-700">{formatCurrency(pol.premiumAmount)}</td>
                  <td className="py-3 px-4 text-slate-600">{formatDate(pol.expiryDate)}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {pol.status}
                    </span>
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
