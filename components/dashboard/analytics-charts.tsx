"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts"

const viewsData7Days = [
  { day: "Mon", views: 45000 },
  { day: "Tue", views: 52000 },
  { day: "Wed", views: 48000 },
  { day: "Thu", views: 61000 },
  { day: "Fri", views: 55000 },
  { day: "Sat", views: 72000 },
  { day: "Sun", views: 68000 },
]

const viewsData30Days = [
  { day: "Week 1", views: 320000 },
  { day: "Week 2", views: 380000 },
  { day: "Week 3", views: 420000 },
  { day: "Week 4", views: 510000 },
]

const subscriberData = [
  { day: "Mon", subs: 2100 },
  { day: "Tue", subs: 1800 },
  { day: "Wed", subs: 2400 },
  { day: "Thu", subs: 1950 },
  { day: "Fri", subs: 2800 },
  { day: "Sat", subs: 3200 },
  { day: "Sun", subs: 2600 },
]

export function AnalyticsCharts() {
  const [viewsPeriod, setViewsPeriod] = useState<"7d" | "30d">("7d")
  
  const viewsData = viewsPeriod === "7d" ? viewsData7Days : viewsData30Days

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {/* Views Chart */}
      <Card className="border-border bg-card">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-base font-medium text-card-foreground">Views</CardTitle>
          <div className="flex gap-1">
            <Button
              variant={viewsPeriod === "7d" ? "default" : "ghost"}
              size="sm"
              className="h-7 px-2 text-xs"
              onClick={() => setViewsPeriod("7d")}
            >
              7 Days
            </Button>
            <Button
              variant={viewsPeriod === "30d" ? "default" : "ghost"}
              size="sm"
              className="h-7 px-2 text-xs"
              onClick={() => setViewsPeriod("30d")}
            >
              30 Days
            </Button>
          </div>
        </CardHeader>
        <CardContent className="pb-4">
          <div className="h-[200px] sm:h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={viewsData}>
                <defs>
                  <linearGradient id="viewsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid 
                  strokeDasharray="3 3" 
                  stroke="hsl(var(--border))" 
                  vertical={false}
                />
                <XAxis 
                  dataKey="day" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${(value / 1000).toFixed(0)}K`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    color: "hsl(var(--popover-foreground))",
                  }}
                  formatter={(value: number) => [`${(value / 1000).toFixed(1)}K views`, "Views"]}
                />
                <Area
                  type="monotone"
                  dataKey="views"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  fill="url(#viewsGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Subscriber Growth Chart */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium text-card-foreground">Subscriber Growth</CardTitle>
        </CardHeader>
        <CardContent className="pb-4">
          <div className="h-[200px] sm:h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subscriberData}>
                <CartesianGrid 
                  strokeDasharray="3 3" 
                  stroke="hsl(var(--border))" 
                  vertical={false}
                />
                <XAxis 
                  dataKey="day" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${(value / 1000).toFixed(1)}K`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    color: "hsl(var(--popover-foreground))",
                  }}
                  formatter={(value: number) => [`+${value.toLocaleString()} subs`, "New Subscribers"]}
                />
                <Bar 
                  dataKey="subs" 
                  fill="hsl(var(--chart-2))" 
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
