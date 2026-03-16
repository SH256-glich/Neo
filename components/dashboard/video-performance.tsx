"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Clock, ThumbsUp, Eye } from "lucide-react"

export function VideoPerformance() {
  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-primary" />
          <CardTitle className="text-base font-medium text-card-foreground">Top Video Today</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-3">
          <div className="relative h-[72px] w-[128px] flex-shrink-0 overflow-hidden rounded-lg bg-secondary">
            <div className="absolute inset-0 flex items-center justify-center bg-secondary">
              <span className="text-xs text-muted-foreground">Thumbnail</span>
            </div>
            <div className="absolute bottom-1 right-1 rounded bg-background/90 px-1.5 py-0.5 text-[10px] font-medium text-foreground">
              32:15
            </div>
          </div>
          <div className="flex flex-col justify-center">
            <h4 className="line-clamp-2 text-sm font-medium text-card-foreground">
              Building a Full-Stack App in 2024 - Complete Guide
            </h4>
            <p className="mt-1 text-xs text-muted-foreground">Published 3 days ago</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-lg bg-secondary/50 p-3 text-center">
            <Eye className="mx-auto h-4 w-4 text-muted-foreground" />
            <p className="mt-1 text-lg font-bold text-card-foreground">24.5K</p>
            <p className="text-[10px] text-muted-foreground">Views Today</p>
          </div>
          <div className="rounded-lg bg-secondary/50 p-3 text-center">
            <Clock className="mx-auto h-4 w-4 text-muted-foreground" />
            <p className="mt-1 text-lg font-bold text-card-foreground">18:42</p>
            <p className="text-[10px] text-muted-foreground">Avg. Watch</p>
          </div>
          <div className="rounded-lg bg-secondary/50 p-3 text-center">
            <ThumbsUp className="mx-auto h-4 w-4 text-muted-foreground" />
            <p className="mt-1 text-lg font-bold text-card-foreground">8.2%</p>
            <p className="text-[10px] text-muted-foreground">Engagement</p>
          </div>
        </div>

        <div className="rounded-lg border border-success/30 bg-success/10 p-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-success" />
            <span className="text-sm font-medium text-success">+156% above average</span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            This video is performing better than your usual content!
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
