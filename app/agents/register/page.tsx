'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { PageHeader } from '@/components/shared/PageHeader';
import { useApp } from '@/context/AppContext';
import { UserPlus, Sparkles } from 'lucide-react';

export default function AgentRegistrationPage() {
  const router = useRouter();
  const { addAgent } = useApp();

  const [name, setName] = useState('Dinesh Kumar Choudhary');
  const [mobile, setMobile] = useState('98292 33445');
  const [address, setAddress] = useState('Plot 8, Shastri Nagar');
  const [district, setDistrict] = useState('Jaipur');
  const [assignedArea, setAssignedArea] = useState('Shastri Nagar & Bani Park Zone');
  const [commissionType, setCommissionType] = useState<'percentage' | 'fixed'>('percentage');
  const [commissionRate, setCommissionRate] = useState(10);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newAg = addAgent({
      name,
      photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      mobile,
      address,
      district,
      joiningDate: new Date().toISOString().split('T')[0],
      assignedArea,
      commissionType,
      commissionRate: Number(commissionRate),
      status: 'Active',
    });
    router.push('/agents');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Agent Registration"
        subtitle="Register new physical field agents who enroll members and collect documentation on the ground"
        breadcrumbs={[
          { label: 'Agents & Staff', href: '/agents' },
          { label: 'Agent Registration' },
        ]}
      />

      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 max-w-xl mx-auto">
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Agent Full Name *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:ring-1 focus:ring-[#C6973F]"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Number *</label>
              <input
                type="text"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:ring-1 focus:ring-[#C6973F]"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">District *</label>
              <input
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:ring-1 focus:ring-[#C6973F]"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Assigned Field Territory / Area *</label>
            <input
              type="text"
              value={assignedArea}
              onChange={(e) => setAssignedArea(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:ring-1 focus:ring-[#C6973F]"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Commission Type</label>
              <select
                value={commissionType}
                onChange={(e) => setCommissionType(e.target.value as any)}
                className="w-full px-3 py-2 border rounded-lg focus:ring-1 focus:ring-[#C6973F]"
              >
                <option value="percentage">Percentage on Collection (%)</option>
                <option value="fixed">Fixed INR per Enrollment</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Commission Rate</label>
              <input
                type="number"
                value={commissionRate}
                onChange={(e) => setCommissionRate(Number(e.target.value))}
                className="w-full px-3 py-2 border rounded-lg focus:ring-1 focus:ring-[#C6973F] font-bold"
                required
              />
            </div>
          </div>

          <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 text-amber-900 text-[11px]">
            Agents are ground operators only. They visit members, collect photos and fees. No separate agent portal or login exists.
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#17243B] hover:bg-[#263B59] text-white font-bold rounded-lg shadow-md"
            >
              Save Agent Record
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
