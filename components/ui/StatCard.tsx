import { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown } from "lucide-react"

interface StatCardProps {
  title: string
  value: string
  trend?: string
  isPositive?: boolean
  icon?: ReactNode
  className?: string
}

export function StatCard({ title, value, trend, isPositive, icon, className }: StatCardProps) {
  return (
    <div className={cn("bg-card text-card-foreground rounded-2xl p-6 shadow-sm border border-border flex flex-col justify-between", className)}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        {icon && <div className="text-primary">{icon}</div>}
      </div>
      <div>
        <p className="text-3xl font-bold tracking-tight mb-2">{value}</p>
        {trend && (
          <div className="flex items-center text-sm font-medium">
            {isPositive !== undefined && (
              <span className={cn("flex items-center mr-1.5", isPositive ? "text-success" : "text-danger")}>
                {isPositive ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
                {trend}
              </span>
            )}
            {isPositive === undefined && (
              <span className="text-muted-foreground">{trend}</span>
            )}
            {isPositive !== undefined && <span className="text-muted-foreground text-xs ml-1">vs 去年</span>}
          </div>
        )}
      </div>
    </div>
  )
}
