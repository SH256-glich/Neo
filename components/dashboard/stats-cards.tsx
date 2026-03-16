"use client"

import { Users, Eye, Video, Radio } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface StatsCardsProps {
  isLive?: boolean
}

export function StatsCards({ isLive = false }: StatsCardsProps) {
  const stats = [
    {
      label: "Subscribers",
      value: "2.4M",
      change: "+12.5K this week",
      icon: Users,
      trend: "up",
    },
    {
      label: "Total Views",
      value: "156M",
      change: "+2.3M this month",
      icon: Eye,
      trend: "up",
    },
    {
      label: "Total Videos",
      value: "342",
      change: "12 this month",
      icon: Video,
      trend: "neutral",
    },
    {
      label: "Live Status",
      value: isLive ? "LIVE" : "OFFLINE",
      change: isLive ? "1.2K watching" : "Ready to stream",
      icon: Radio,
      trend: isLive ? "live" : "neutral",
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="border-border bg-card">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                <stat.icon className={`h-5 w-5 ${stat.trend === 'live' ? 'text-primary animate-pulse' : 'text-muted-foreground'}`} />
              </div>
              {stat.trend === "up" && (
                <span className="text-xs font-medium text-success">+12.5%</span>
              )}
              {stat.trend === "live" && (
                <span className="flex h-3 w-3">
                  <span className="absolute inline-flex h-3 w-3 animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-primary" />
                </span>
              )}
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-card-foreground sm:text-3xl">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
              <p className="mt-1 text-xs text-muted-foreground">{stat.change}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
