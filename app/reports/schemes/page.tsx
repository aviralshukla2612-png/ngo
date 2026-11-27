'use client';

import React from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/utils';

export default function SchemeReportsPage() {
  const { schemes, applications } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Welfare Schemes Utilization Report"
        subtitle="Performance, applications received and grant fulfillment across all 10 welfare schemes"
        breadcrumbs={[
          { label: 'Documents & Reports', href: '/documents/bonds' },
          { label: 'Scheme Reports' },
        ]}
      />

      <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Scheme Name</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Max Benefit</th>
                <th className="py-3 px-4 text-center">Applications Received</th>
                <th className="py-3 px-4 text-center">Approved Grants</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {schemes.map((s) => {
                const count = applications.filter((a) => a.schemeSlug === s.slug).length;
                return (
                  <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4 font-bold text-slate-900">{s.name}</td>
                    <td className="py-3 px-4">{s.category}</td>
                    <td className="py-3 px-4 font-semibold text-[#C6973F]">{s.maxBenefit}</td>
                    <td className="py-3 px-4 text-center font-bold">{count}</td>
                    <td className="py-3 px-4 text-center font-bold text-emerald-700">{count > 0 ? count - 1 : 0}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
