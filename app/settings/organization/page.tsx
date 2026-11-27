'use client';

import React, { useState } from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { Building2, Save } from 'lucide-react';

export default function OrganizationProfilePage() {
  const { settings, updateSettings } = useApp();
  const [formData, setFormData] = useState({ ...settings });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(formData);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Organization Profile"
        subtitle="Configure official NGO registration, PAN, registered office address and authorized signatories"
        breadcrumbs={[
          { label: 'Settings', href: '/settings/organization' },
          { label: 'Organization Profile' },
        ]}
      />

      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 max-w-2xl mx-auto">
        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Organization Legal Name</label>
            <input
              type="text"
              value={formData.orgName}
              onChange={(e) => setFormData({ ...formData, orgName: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg focus:ring-1 focus:ring-[#C6973F] font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Motto / Tagline</label>
            <input
              type="text"
              value={formData.tagline}
              onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg focus:ring-1 focus:ring-[#C6973F]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Registration / Trust No.</label>
              <input
                type="text"
                value={formData.regNumber}
                onChange={(e) => setFormData({ ...formData, regNumber: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg focus:ring-1 focus:ring-[#C6973F]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">PAN Number</label>
              <input
                type="text"
                value={formData.panNumber}
                onChange={(e) => setFormData({ ...formData, panNumber: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg focus:ring-1 focus:ring-[#C6973F]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Registered Address</label>
            <textarea
              rows={2}
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg focus:ring-1 focus:ring-[#C6973F]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Authorized Signatory Name</label>
              <input
                type="text"
                value={formData.authorizedSignatory}
                onChange={(e) => setFormData({ ...formData, authorizedSignatory: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg focus:ring-1 focus:ring-[#C6973F]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Signatory Designation</label>
              <input
                type="text"
                value={formData.signatoryDesignation}
                onChange={(e) => setFormData({ ...formData, signatoryDesignation: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg focus:ring-1 focus:ring-[#C6973F]"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="flex items-center gap-1.5 px-6 py-2 bg-[#17243B] text-white rounded-lg font-bold hover:bg-[#263B59]"
            >
              <Save className="w-4 h-4 text-[#C6973F]" />
              <span>Save Organization Settings</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
