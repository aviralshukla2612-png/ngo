'use client';

import React, { useState, useEffect } from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import {
  FileCheck2,
  ShieldCheck,
  Eye,
  Search,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  FolderOpen,
} from 'lucide-react';

export default function MemberDocumentsPage() {
  const { members, openModal } = useApp();
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);

  // Filter members
  const filteredMembers = members.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.id.toLowerCase().includes(search.toLowerCase()) ||
      m.address.city.toLowerCase().includes(search.toLowerCase())
  );

  // Reset to page 1 whenever search query or page size changes
  useEffect(() => {
    setCurrentPage(1);
  }, [search, pageSize]);

  // Pagination math
  const totalItems = filteredMembers.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const startIndex = (safeCurrentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentMembers = filteredMembers.slice(startIndex, endIndex);

  // Generate page numbers window
  const getPageNumbers = () => {
    const pages: number[] = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      let start = Math.max(1, safeCurrentPage - 2);
      let end = Math.min(totalPages, start + maxVisiblePages - 1);

      if (end - start + 1 < maxVisiblePages) {
        start = Math.max(1, end - maxVisiblePages + 1);
      }

      for (let i = start; i <= end; i++) pages.push(i);
    }
    return pages;
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Member Documents Repository"
        subtitle="Centralized verification repository of Aadhaar cards, photographs, ration cards and income certificates"
        breadcrumbs={[
          { label: 'Member Management', href: '/members' },
          { label: 'Member Documents' },
        ]}
      />

      {/* Filter / Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-card flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative flex-1 w-full max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search member by name, ID, or city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:ring-1 focus:ring-[#C6973F] text-slate-800"
          />
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-500 font-semibold self-start sm:self-auto">
          <div className="flex items-center gap-1.5 text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
            <ShieldCheck className="w-4 h-4" />
            <span>{totalItems} Total Records</span>
          </div>
          <span className="text-slate-400 hidden sm:inline">•</span>
          <span className="text-slate-600">Page {safeCurrentPage} of {totalPages}</span>
        </div>
      </div>

      {/* Member Cards Grid */}
      {currentMembers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {currentMembers.map((m) => (
            <div
              key={m.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-card p-5 space-y-3.5 flex flex-col justify-between hover:border-slate-300 transition-all"
            >
              {/* Member Info Header */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={m.photoUrl}
                    alt={m.name}
                    className="w-11 h-11 rounded-xl object-cover border-2 border-slate-200 shadow-xs cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => openModal('view-document', { memberId: m.id, docType: 'photo' })}
                    title="Click to view full photo"
                  />
                  <div>
                    <h3 className="font-bold text-slate-900 text-xs hover:text-[#C6973F] transition-colors">
                      {m.name}
                    </h3>
                    <span className="text-[10px] text-slate-400 font-mono block">
                      ID: {m.id} • {m.address.city}
                    </span>
                  </div>
                </div>

                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  KYC Done
                </span>
              </div>

              {/* Document Verification Rows */}
              <div className="space-y-1.5 text-xs pt-2 border-t border-slate-100 flex-1">
                {/* Identity Document */}
                <div className="flex items-center justify-between py-1.5 bg-slate-50 px-2.5 rounded-lg border border-slate-100">
                  <span className="text-slate-600 font-medium">Identity Document:</span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-emerald-700 flex items-center gap-1 text-[11px]">
                      <FileCheck2 className="w-3.5 h-3.5 text-emerald-600" /> Verified
                    </span>
                    <button
                      onClick={() => openModal('view-document', { memberId: m.id, docType: 'identity' })}
                      className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#17243B] hover:bg-slate-800 text-white flex items-center gap-1 transition-all shadow-xs"
                      title="View Aadhaar / ID Card"
                    >
                      <Eye className="w-3 h-3 text-[#C6973F]" />
                      <span>View</span>
                    </button>
                  </div>
                </div>

                {/* Address Proof */}
                <div className="flex items-center justify-between py-1.5 bg-slate-50 px-2.5 rounded-lg border border-slate-100">
                  <span className="text-slate-600 font-medium">Address Proof:</span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-emerald-700 flex items-center gap-1 text-[11px]">
                      <FileCheck2 className="w-3.5 h-3.5 text-emerald-600" /> Verified
                    </span>
                    <button
                      onClick={() => openModal('view-document', { memberId: m.id, docType: 'address' })}
                      className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#17243B] hover:bg-slate-800 text-white flex items-center gap-1 transition-all shadow-xs"
                      title="View Address / Utility Proof"
                    >
                      <Eye className="w-3 h-3 text-[#C6973F]" />
                      <span>View</span>
                    </button>
                  </div>
                </div>

                {/* Other Records */}
                <div className="flex items-center justify-between py-1.5 bg-slate-50 px-2.5 rounded-lg border border-slate-100">
                  <span className="text-slate-600 font-medium">Other Records:</span>
                  <div className="flex items-center gap-2">
                    <span
                      className="font-semibold text-slate-700 truncate max-w-[110px] text-[11px]"
                      title={m.documents?.other || 'Aadhaar Verified'}
                    >
                      {m.documents?.other || 'Aadhaar Verified'}
                    </span>
                    <button
                      onClick={() => openModal('view-document', { memberId: m.id, docType: 'other' })}
                      className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#17243B] hover:bg-slate-800 text-white flex items-center gap-1 transition-all shadow-xs"
                      title="View Certificate / Record"
                    >
                      <Eye className="w-3 h-3 text-[#C6973F]" />
                      <span>View</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* View Full Document Dossier Button */}
              <button
                onClick={() => openModal('view-document', { memberId: m.id, docType: 'identity' })}
                className="w-full mt-2 py-2 px-3 bg-gradient-to-r from-[#17243B] to-slate-800 hover:from-slate-800 hover:to-slate-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all"
              >
                <Eye className="w-3.5 h-3.5 text-[#C6973F]" />
                <span>View Full Document Dossier</span>
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-12 bg-white rounded-2xl border border-slate-200 text-center space-y-3 shadow-card">
          <FolderOpen className="w-12 h-12 text-slate-300 mx-auto" />
          <h4 className="font-bold text-slate-800 text-sm">No member documents found</h4>
          <p className="text-xs text-slate-500">Try adjusting your search query or clear the filter.</p>
          <button
            onClick={() => setSearch('')}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition-colors"
          >
            Clear Search Filter
          </button>
        </div>
      )}

      {/* Pagination Footer Controls */}
      {totalItems > 0 && (
        <div className="bg-white px-5 py-4 rounded-2xl border border-slate-200 shadow-card flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Info Summary & Page Size Select */}
          <div className="flex items-center gap-3 text-xs text-slate-600">
            <span>
              Showing <strong className="text-slate-900 font-bold">{startIndex + 1}</strong> to{' '}
              <strong className="text-slate-900 font-bold">{Math.min(endIndex, totalItems)}</strong> of{' '}
              <strong className="text-slate-900 font-bold">{totalItems}</strong> entries
            </span>

            <div className="h-4 w-px bg-slate-200 hidden sm:block"></div>

            <div className="flex items-center gap-1.5">
              <span className="text-slate-400">Cards per page:</span>
              <select
                value={pageSize}
                onChange={(e) => setPageSize(Number(e.target.value))}
                className="px-2 py-1 text-xs font-bold text-slate-800 bg-slate-50 border border-slate-300 rounded-lg focus:ring-1 focus:ring-[#C6973F] focus:outline-none cursor-pointer"
              >
                <option value={6}>6</option>
                <option value={9}>9</option>
                <option value={12}>12</option>
                <option value={18}>18</option>
              </select>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center gap-1.5">
            {/* First Page */}
            <button
              onClick={() => setCurrentPage(1)}
              disabled={safeCurrentPage <= 1}
              className="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              title="First Page"
            >
              <ChevronsLeft className="w-4 h-4" />
            </button>

            {/* Previous Page */}
            <button
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={safeCurrentPage <= 1}
              className="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              title="Previous Page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Numbered Page Buttons */}
            {getPageNumbers().map((pageNum) => (
              <button
                key={pageNum}
                onClick={() => setCurrentPage(pageNum)}
                className={`min-w-8 h-8 px-2.5 rounded-lg text-xs font-bold transition-all ${
                  pageNum === safeCurrentPage
                    ? 'bg-[#17243B] text-white shadow-sm ring-1 ring-[#C6973F]'
                    : 'bg-white border border-slate-200 hover:bg-slate-100 text-slate-700'
                }`}
              >
                {pageNum}
              </button>
            ))}

            {/* Next Page */}
            <button
              onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
              disabled={safeCurrentPage >= totalPages}
              className="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              title="Next Page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Last Page */}
            <button
              onClick={() => setCurrentPage(totalPages)}
              disabled={safeCurrentPage >= totalPages}
              className="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              title="Last Page"
            >
              <ChevronsRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}
    </div>
  );
}
