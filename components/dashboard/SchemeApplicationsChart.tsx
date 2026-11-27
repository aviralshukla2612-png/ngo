'use client';

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
  { name: 'Marriage (General)', value: 1240, color: '#3B82F6' },
  { name: 'Marriage Congratulations', value: 820, color: '#F59E0B' },
  { name: 'Sewing Machine', value: 460, color: '#EC4899' },
  { name: 'Mayra (General)', value: 710, color: '#8B5CF6' },
  { name: 'Mayra Congratulations', value: 620, color: '#EF4444' },
  { name: 'Insurance (Bima)', value: 780, color: '#10B981' },
  { name: 'Other Schemes', value: 690, color: '#6366F1' },
];

export const SchemeApplicationsChart: React.FC = () => {
  const total = data.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-card flex flex-col justify-between h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-[#17243B]">Scheme-wise Applications</h3>
        <span className="text-xs font-semibold text-slate-500">All Time</span>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        {/* Donut Chart with Center Total */}
        <div className="relative w-44 h-44 flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={74}
                paddingAngle={3}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(val: number) => [`${val.toLocaleString('en-IN')} Applications`, '']}
                contentStyle={{ fontSize: '11px', borderRadius: '8px' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-base font-black text-[#17243B]">{total.toLocaleString('en-IN')}</span>
            <span className="text-[10px] text-slate-400 font-semibold uppercase">Total</span>
          </div>
        </div>

        {/* Legend List */}
        <div className="grid grid-cols-1 gap-1.5 flex-1 w-full text-xs">
          {data.map((item) => (
            <div key={item.name} className="flex items-center justify-between py-0.5">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-slate-600 truncate max-w-[130px] font-medium">{item.name}</span>
              </div>
              <span className="font-bold text-slate-800">{item.value.toLocaleString('en-IN')}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
