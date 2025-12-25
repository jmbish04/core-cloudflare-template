import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import { cn } from "@/lib/utils"

export interface StatCardProps {
  label: string
  value: string | number
  change?: number
  changeLabel?: string
  icon?: React.ReactNode
  trend?: "up" | "down" | "neutral"
}

export interface StatsProps {
  stats?: StatCardProps[]
}

const defaultStats: StatCardProps[] = [
  { label: "Sales", value: "$12,543", change: 12.5, trend: "up" },
  { label: "Orders", value: "342", change: -3.2, trend: "down" },
  { label: "Customers", value: "1,205", change: 0, trend: "neutral" },
]

export function StatCard({
  label,
  value,
  change,
  changeLabel,
  icon,
  trend,
}: StatCardProps) {
  const getTrendIcon = (trend?: "up" | "down" | "neutral") => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-3.5 w-3.5" />
      case "down":
        return <TrendingDown className="h-3.5 w-3.5" />
      default:
        return <Minus className="h-3.5 w-3.5" />
    }
  }

  const getTrendColor = (trend?: "up" | "down" | "neutral") => {
    switch (trend) {
      case "up":
        return "text-green-600"
      case "down":
        return "text-red-600"
      default:
        return "text-muted-foreground"
    }
  }

  return (
    <div className="rounded-md sm:rounded-lg border bg-card p-2 sm:p-3 space-y-0.5 sm:space-y-1">
      <div className="flex items-center justify-between">
        <span className="text-[10px] sm:text-xs text-muted-foreground">{label}</span>
        {icon}
      </div>
      <div className="flex flex-wrap items-baseline gap-1 sm:gap-2">
        <span className="text-base sm:text-xl font-bold">{value}</span>
        {change !== undefined && (
          <span
            className={cn(
              "flex items-center gap-0.5 text-[10px] sm:text-xs font-medium shrink-0",
              getTrendColor(trend)
            )}
          >
            {getTrendIcon(trend)}
            {Math.abs(change)}%
          </span>
        )}
      </div>
      {changeLabel && (
        <span className="text-[10px] sm:text-xs text-muted-foreground">
          {changeLabel}
        </span>
      )}
    </div>
  )
}

export function Stats({ stats = defaultStats }: StatsProps) {
  return (
    <div className="w-full">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-4">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>
    </div>
  )
}
