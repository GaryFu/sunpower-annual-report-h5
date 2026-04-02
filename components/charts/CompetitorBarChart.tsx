"use client"

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend
} from "recharts"

const data = [
  {
    name: "阳光电源",
    revenue: 891.84,
    profit: 134.61
  },
  {
    name: "德业股份",
    revenue: 111.95,
    profit: 29.52
  },
  {
    name: "锦浪科技 (半年度)",
    revenue: 37.94,
    profit: 6.02
  }
]

export function CompetitorBarChart() {
  return (
    <div className="h-[400px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
          <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dy={10} />
          <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: '#0f172a', fontWeight: 500 }} width={120} />
          <Tooltip 
            contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            cursor={{ fill: '#f8fafc' }}
            formatter={(value: any) => [`${value} 亿元`]}
          />
          <Legend wrapperStyle={{ paddingTop: '20px' }} />
          <Bar dataKey="revenue" name="总营收 (亿元)" fill="#0284c7" radius={[0, 4, 4, 0]} maxBarSize={40} />
          <Bar dataKey="profit" name="净利润 (亿元)" fill="#10b981" radius={[0, 4, 4, 0]} maxBarSize={40} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
