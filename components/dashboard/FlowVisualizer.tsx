'use client';

import React, { useState } from 'react';
import {
  UserCheck,
  UserPlus,
  Layers,
  Coins,
  Receipt,
  FileBadge,
  BarChart3,
  Search,
  FileEdit,
  UploadCloud,
  HandCoins,
  LineChart,
  Landmark,
  FileCheck2,
  ArrowRight,
} from 'lucide-react';

export const FlowVisualizer: React.FC = () => {
  const [activeFlow, setActiveFlow] = useState<'admin' | 'assistance'>('admin');

  const adminFlowSteps = [
    { num: 1, title: 'Login', desc: '(Admin Only)', icon: UserCheck },
    { num: 2, title: 'Register Member', desc: '(Fill Details & Upload Docs)', icon: UserPlus },
    { num: 3, title: 'Select Scheme(s)', desc: '(Marriage / Mayra / Insurance / Loan / Etc.)', icon: Layers },
    { num: 4, title: 'Collect Payment', desc: '(Subscription / Scheme / Insurance / EMI)', icon: Coins },
    { num: 5, title: 'Generate Receipt', desc: '(Payment Acknowledgement)', icon: Receipt },
    { num: 6, title: 'Generate PDF Bond', desc: '(Membership & Scheme Confirmation)', icon: FileBadge },
    { num: 7, title: 'Record & Manage', desc: '(All Applications, Payments, Disbursements & Reports)', icon: BarChart3 },
  ];

  const assistanceFlowSteps = [
    { num: 1, title: 'Select Member', desc: '(Registered in System)', icon: Search },
    { num: 2, title: 'Add Request', desc: '(Select Scheme & Amount)', icon: FileEdit },
    { num: 3, title: 'Upload Documents', desc: '(Proof, Estimate, etc.)', icon: UploadCloud },
    { num: 4, title: 'Collect Contributions', desc: '(From Members & Pools)', icon: HandCoins },
    { num: 5, title: 'Track Progress', desc: '(Collected vs Required)', icon: LineChart },
    { num: 6, title: 'Disburse Money', desc: "(Admin transfers to Member's Bank A/c)", icon: Landmark },
    { num: 7, title: 'Generate Receipts & Records', desc: '(Collection, Disbursement & Final Closure)', icon: FileCheck2 },
  ];

  const currentSteps = activeFlow === 'admin' ? adminFlowSteps : assistanceFlowSteps;

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-card p-4 overflow-hidden">
      {/* Title & Tab Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#C6973F]" />
          <h3 className="text-xs sm:text-sm font-bold text-[#17243B] uppercase tracking-wider">
            {activeFlow === 'admin'
              ? 'Complete System Flow (Single Admin)'
              : 'Assistance Request Flow (Admin Driven)'}
          </h3>
        </div>

        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg text-xs font-semibold">
          <button
            onClick={() => setActiveFlow('admin')}
            className={`px-3 py-1 rounded-md transition-all ${
              activeFlow === 'admin'
                ? 'bg-[#17243B] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Admin Enrollment Flow
          </button>
          <button
            onClick={() => setActiveFlow('assistance')}
            className={`px-3 py-1 rounded-md transition-all ${
              activeFlow === 'assistance'
                ? 'bg-[#17243B] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Assistance Request Flow
          </button>
        </div>
      </div>

      {/* Step Nodes Flow Banner */}
      <div className="overflow-x-auto pb-2">
        <div className="flex items-center justify-between min-w-[850px] gap-2">
          {currentSteps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <React.Fragment key={step.num}>
                <div className="flex-1 flex flex-col items-center text-center p-2 rounded-lg hover:bg-slate-50 transition-colors">
                  {/* Number pill */}
                  <div className="w-5 h-5 rounded-full bg-[#17243B] text-amber-300 text-[10px] font-black flex items-center justify-center mb-1.5 shadow-xs">
                    {step.num}
                  </div>

                  {/* Icon */}
                  <div className="w-9 h-9 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-[#17243B] mb-1.5 shadow-2xs">
                    <Icon className="w-4 h-4 text-[#C6973F]" />
                  </div>

                  {/* Title & Desc */}
                  <div className="text-[11px] font-bold text-slate-800 leading-tight">
                    {step.title}
                  </div>
                  <div className="text-[9px] text-slate-500 mt-0.5 leading-tight max-w-[110px]">
                    {step.desc}
                  </div>
                </div>

                {idx < currentSteps.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-slate-300 flex-shrink-0 -mt-4" />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};
