'use client';

import React, { useState } from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { formatDate } from '@/lib/utils';
import { Search, FileBadge, Download, Printer } from 'lucide-react';
import { generateMembershipBondPDF, downloadPdf } from '@/lib/pdf-generator';

export default function MembershipBondsPage() {
  const { members, settings, openModal } = useApp();
  const [search, setSearch] = useState('');

  const filtered = members.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.id.toLowerCase().includes(search.toLowerCase()) ||
    m.bonds?.[0]?.bondNo?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Membership Bonds Registry"
        subtitle="Download, print and inspect official generated membership & scheme bonds"
        breadcrumbs={[
          { label: 'Member Management', href: '/members' },
          { label: 'Membership Bonds' },
        ]}
      />

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-card flex items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Bond No, Member Name or ID..."
            className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Bond Number</th>
                <th className="py-3 px-4">Member ID</th>
                <th className="py-3 px-4">Member Name</th>
                <th className="py-3 px-4">Issue Date</th>
                <th className="py-3 px-4">Enrolled Schemes</th>
                <th className="py-3 px-4">Bond Type</th>
                <th className="py-3 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((m) => {
                const bondNo = m.bonds?.[0]?.bondNo || `BOND-2024-${m.id}`;
                return (
                  <tr key={m.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-[#17243B] flex items-center gap-1.5">
                      <FileBadge className="w-4 h-4 text-[#C6973F]" />
                      <span>{bondNo}</span>
                    </td>
                    <td className="py-3 px-4 font-mono">{m.id}</td>
                    <td className="py-3 px-4 font-bold text-slate-900">{m.name}</td>
                    <td className="py-3 px-4 text-slate-600">{formatDate(m.enrollmentDate)}</td>
                    <td className="py-3 px-4 text-slate-600 truncate max-w-xs">
                      {m.membership.selectedSchemes?.join(', ') || 'General Welfare'}
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-900 border border-amber-200">
                        Official Covenanted Bond
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => openModal('view-bond', { memberId: m.id })}
                          className="px-2 py-1 text-[11px] bg-slate-100 hover:bg-slate-200 font-bold text-slate-700 rounded"
                        >
                          Preview
                        </button>
                        <button
                          onClick={() => {
                            const doc = generateMembershipBondPDF(m, settings);
                            downloadPdf(doc, `Bond_${m.id}.pdf`);
                          }}
                          className="px-2 py-1 text-[11px] bg-[#17243B] hover:bg-[#263B59] font-bold text-white rounded flex items-center gap-1"
                        >
                          <Download className="w-3 h-3 text-[#C6973F]" />
                          PDF
                        </button>
                      </div>
                    </td>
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
