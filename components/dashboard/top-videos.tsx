"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Eye, ThumbsUp, Clock } from "lucide-react"

const topVideos = [
  {
    id: 1,
    title: "Building a Full-Stack App in 2024 - Complete Guide",
    thumbnail: "/placeholder.svg?height=90&width=160",
    views: "1.2M",
    engagement: "8.2%",
    duration: "32:15",
  },
  {
    id: 2,
    title: "React 19 New Features You Need to Know",
    thumbnail: "/placeholder.svg?height=90&width=160",
    views: "856K",
    engagement: "9.1%",
    duration: "18:42",
  },
  {
    id: 3,
    title: "AI Tools That Will Change Your Workflow",
    thumbnail: "/placeholder.svg?height=90&width=160",
    views: "654K",
    engagement: "7.8%",
    duration: "24:30",
  },
]

export function TopVideos() {
  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="text-base font-medium text-card-foreground">Top Performing Videos</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {topVideos.map((video) => (
          <div
            key={video.id}
            className="flex gap-3 rounded-lg p-2 transition-colors hover:bg-secondary/50"
          >
            <div className="relative h-[56px] w-[100px] flex-shrink-0 overflow-hidden rounded-md bg-secondary sm:h-[72px] sm:w-[128px]">
              <div className="absolute inset-0 flex items-center justify-center bg-secondary">
                <span className="text-xs text-muted-foreground">Thumbnail</span>
              </div>
              <div className="absolute bottom-1 right-1 rounded bg-background/90 px-1 py-0.5 text-[10px] font-medium text-foreground">
                {video.duration}
              </div>
            </div>
            <div className="flex min-w-0 flex-1 flex-col justify-center">
              <h4 className="line-clamp-2 text-sm font-medium text-card-foreground">
                {video.title}
              </h4>
              <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Eye className="h-3 w-3" />
                  {video.views}
                </span>
                <span className="flex items-center gap-1">
                  <ThumbsUp className="h-3 w-3" />
                  {video.engagement}
                </span>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
