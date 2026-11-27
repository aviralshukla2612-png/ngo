'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Eye, Edit3, PlusCircle, Landmark, ArrowUpRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/utils';

export const RecentApplicationsTable: React.FC = () => {
  const { applications, requests, openModal } = useApp();
  const [activeTab, setActiveTab] = useState<'applications' | 'requests'>('requests');

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
      {/* Header with Switcher Tabs */}
      <div className="px-5 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('requests')}
            className={`text-xs sm:text-sm font-bold px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'requests'
                ? 'bg-[#17243B] text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Assistance Requests ({requests.length})
          </button>
          <button
            onClick={() => setActiveTab('applications')}
            className={`text-xs sm:text-sm font-bold px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'applications'
                ? 'bg-[#17243B] text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Recent Scheme Applications ({applications.length})
          </button>
        </div>

        <div className="flex items-center gap-2">
          {activeTab === 'requests' ? (
            <button
              onClick={() => openModal('add-request')}
              className="text-xs px-3 py-1.5 bg-[#C6973F] hover:bg-[#b58632] text-white font-bold rounded-lg shadow-xs flex items-center gap-1.5 transition-colors"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>+ Add Assistance Request</span>
            </button>
          ) : (
            <Link
              href="/schemes/general-marriage"
              className="text-xs text-[#C6973F] hover:text-[#996e23] font-bold flex items-center gap-1"
            >
              <span>View All Applications</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>

      {/* Table Body */}
      <div className="overflow-x-auto">
        {activeTab === 'requests' ? (
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">#</th>
                <th className="py-3 px-4">Member</th>
                <th className="py-3 px-4">Scheme / Need</th>
                <th className="py-3 px-4 text-right">Requested</th>
                <th className="py-3 px-4 text-right">Collected</th>
                <th className="py-3 px-4 min-w-[130px]">Progress</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {requests.slice(0, 6).map((req) => {
                const percent = Math.min(100, Math.round((req.collectedAmount / req.requestedAmount) * 100));

                return (
                  <tr key={req.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-slate-600">
                      {req.id}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={req.memberPhoto}
                          alt=""
                          className="w-7 h-7 rounded-full object-cover border border-slate-200"
                        />
                        <div>
                          <div className="font-bold text-slate-800">{req.memberName}</div>
                          <div className="text-[10px] text-slate-400 font-mono">({req.memberId})</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-semibold text-slate-800 max-w-[170px] truncate" title={req.purpose}>
                      <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200 text-[11px] font-medium">
                        {req.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-slate-800">
                      {formatCurrency(req.requestedAmount)}
                    </td>
                    <td className="py-3 px-4 text-right font-black text-emerald-700">
                      {formatCurrency(req.collectedAmount)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden border border-slate-200/60">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              percent >= 100
                                ? 'bg-emerald-500'
                                : percent >= 50
                                ? 'bg-emerald-500'
                                : 'bg-amber-500'
                            }`}
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                        <span className="font-bold text-[10px] text-slate-600 w-8 text-right">
                          {percent}%
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          req.status === 'Fund Complete'
                            ? 'bg-emerald-100 text-emerald-800'
                            : req.status === 'Disbursed'
                            ? 'bg-blue-100 text-blue-800'
                            : req.status === 'Collecting'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {req.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => openModal('view-assistance', { requestId: req.id })}
                          className="p-1 text-slate-500 hover:text-[#17243B] hover:bg-slate-100 rounded transition-colors"
                          title="View Assistance Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {req.status === 'Collecting' && (
                          <button
                            onClick={() => openModal('add-fund', { requestId: req.id })}
                            className="p-1 text-amber-600 hover:text-amber-800 hover:bg-amber-50 rounded transition-colors"
                            title="Add Fund / Contribution"
                          >
                            <PlusCircle className="w-4 h-4" />
                          </button>
                        )}
                        {(req.status === 'Fund Complete' || req.collectedAmount > req.disbursedAmount) && (
                          <button
                            onClick={() => openModal('disburse', { requestId: req.id })}
                            className="p-1 text-emerald-600 hover:text-emerald-800 hover:bg-emerald-50 rounded transition-colors"
                            title="Disburse Fund to Beneficiary"
                          >
                            <Landmark className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">#</th>
                <th className="py-3 px-4">Member</th>
                <th className="py-3 px-4">Scheme</th>
                <th className="py-3 px-4 text-right">Amount</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {applications.slice(0, 6).map((app) => (
                <tr key={app.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-slate-600">{app.id}</td>
                  <td className="py-3 px-4">
                    <div className="font-bold text-slate-800">{app.memberName}</div>
                    <div className="text-[10px] text-slate-400 font-mono">({app.memberId})</div>
                  </td>
                  <td className="py-3 px-4 font-medium text-slate-800">{app.schemeName}</td>
                  <td className="py-3 px-4 text-right font-bold text-slate-800">
                    {formatCurrency(app.requestedAmount)}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        app.status === 'Approved'
                          ? 'bg-emerald-100 text-emerald-800'
                          : app.status === 'Disbursed'
                          ? 'bg-blue-100 text-blue-800'
                          : app.status === 'Collecting'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {app.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => openModal('view-application', { applicationId: app.id })}
                      className="p-1 text-slate-500 hover:text-[#17243B] hover:bg-slate-100 rounded inline-block transition-colors"
                      title="View Application Details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};
