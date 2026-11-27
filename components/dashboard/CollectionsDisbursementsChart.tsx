'use client';

import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const data = [
  { month: 'May', collections: 450000, disbursements: 320000 },
  { month: 'Jun', collections: 680000, disbursements: 410000 },
  { month: 'Jul', collections: 720000, disbursements: 490000 },
  { month: 'Aug', collections: 940000, disbursements: 620000 },
  { month: 'Sep', collections: 1180000, disbursements: 810000 },
  { month: 'Oct', collections: 1350000, disbursements: 950000 },
  { month: 'Nov', collections: 1680000, disbursements: 1120000 },
];

export const CollectionsDisbursementsChart: React.FC = () => {
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-card flex flex-col justify-between h-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-bold text-[#17243B]">Collections vs Disbursements</h3>
          <span className="text-[11px] text-slate-400">Monthly Financial Velocity</span>
        </div>
        <div className="flex items-center gap-3 text-xs font-semibold">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-600" />
            <span className="text-slate-600">Collections</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span className="text-slate-600">Disbursements</span>
          </div>
        </div>
      </div>

      <div className="h-52 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
            <defs>
              <linearGradient id="colorCollections" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="colorDisbursements" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#F59E0B" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748B' }} />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `${(v / 100000).toFixed(0)}L`}
              tick={{ fontSize: 11, fill: '#64748B' }}
            />
            <Tooltip
              formatter={(val: number) => [`₹${val.toLocaleString('en-IN')}`, '']}
              contentStyle={{ fontSize: '11px', borderRadius: '8px' }}
            />
            <Area
              type="monotone"
              dataKey="collections"
              stroke="#8B5CF6"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#colorCollections)"
            />
            <Area
              type="monotone"
              dataKey="disbursements"
              stroke="#F59E0B"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#colorDisbursements)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
