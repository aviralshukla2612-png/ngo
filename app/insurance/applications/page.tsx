'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate } from '@/lib/utils';
import { ShieldCheck, FileCheck2 } from 'lucide-react';

export default function InsuranceApplicationsPage() {
  const { applications } = useApp();
  const insuranceApps = applications.filter((a) => a.schemeSlug.includes('insurance'));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Insurance Bima Applications"
        subtitle="Review, approve and verify protective insurance membership applications"
        breadcrumbs={[
          { label: 'Insurance Management', href: '/insurance/plans' },
          { label: 'Applications' },
        ]}
      />

      <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Application ID</th>
                <th className="py-3 px-4">Member Name</th>
                <th className="py-3 px-4">Nominee Details</th>
                <th className="py-3 px-4 text-right">Sum Insured</th>
                <th className="py-3 px-4">Application Date</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {insuranceApps.map((a) => (
                <tr key={a.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-[#17243B]">{a.id}</td>
                  <td className="py-3 px-4 font-bold text-slate-900">{a.memberName} ({a.memberId})</td>
                  <td className="py-3 px-4">{a.details?.nomineeName || 'Spouse'} ({a.details?.nomineeRelationship || 'Nominee'})</td>
                  <td className="py-3 px-4 text-right font-black text-indigo-700">{formatCurrency(a.requestedAmount)}</td>
                  <td className="py-3 px-4 text-slate-600">{formatDate(a.applicationDate)}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {a.status}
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
