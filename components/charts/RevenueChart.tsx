"use client"

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
  Line,
  ComposedChart
} from "recharts"

const data = [
  {
    year: "2024",
    revenue: 778.57,
    profit: 110.36
  },
  {
    year: "2025",
    revenue: 891.84,
    profit: 134.61
  },
  {
    year: "2026E",
    revenue: 1004.30,
    profit: 150.09
  }
]

export function RevenueChart() {
  return (
    <div className="h-[400px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dy={10} />
          <YAxis yAxisId="left" orientation="left" stroke="#0284c7" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dx={-10} />
          <YAxis yAxisId="right" orientation="right" stroke="#10b981" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dx={10} />
          <Tooltip 
            contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            cursor={{ fill: '#f8fafc' }}
          />
          <Legend wrapperStyle={{ paddingTop: '20px' }} />
          <Bar yAxisId="left" dataKey="revenue" name="总营收 (亿元)" fill="#0284c7" radius={[4, 4, 0, 0]} maxBarSize={60} />
          <Line yAxisId="right" type="monotone" dataKey="profit" name="归母净利润 (亿元)" stroke="#10b981" strokeWidth={3} dot={{ r: 6, fill: '#10b981', strokeWidth: 2, stroke: '#ffffff' }} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}
