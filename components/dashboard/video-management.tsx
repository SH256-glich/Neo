"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreVertical, Pencil, Trash2, BarChart3, Eye } from "lucide-react"

const videos = [
  {
    id: 1,
    title: "Building a Full-Stack App in 2024",
    thumbnail: "/placeholder.svg?height=90&width=160",
    views: "1.2M",
    uploadDate: "Mar 10, 2026",
    status: "Published" as const,
  },
  {
    id: 2,
    title: "React 19 New Features You Need to Know",
    thumbnail: "/placeholder.svg?height=90&width=160",
    views: "856K",
    uploadDate: "Mar 8, 2026",
    status: "Published" as const,
  },
  {
    id: 3,
    title: "Upcoming Video: Next.js 17 Deep Dive",
    thumbnail: "/placeholder.svg?height=90&width=160",
    views: "-",
    uploadDate: "Mar 20, 2026",
    status: "Scheduled" as const,
  },
  {
    id: 4,
    title: "Live Q&A Session",
    thumbnail: "/placeholder.svg?height=90&width=160",
    views: "45K",
    uploadDate: "Live",
    status: "Live" as const,
  },
  {
    id: 5,
    title: "AI Tools That Will Change Your Workflow",
    thumbnail: "/placeholder.svg?height=90&width=160",
    views: "654K",
    uploadDate: "Mar 5, 2026",
    status: "Published" as const,
  },
]

const statusStyles = {
  Published: "bg-success/20 text-success border-success/30",
  Scheduled: "bg-warning/20 text-warning border-warning/30",
  Live: "bg-primary/20 text-primary border-primary/30 animate-pulse",
}

export function VideoManagement() {
  return (
    <Card className="border-border bg-card">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-base font-medium text-card-foreground">Your Videos</CardTitle>
        <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">
          View All
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {videos.map((video) => (
            <div
              key={video.id}
              className="flex items-center gap-3 rounded-lg border border-border bg-secondary/30 p-3 transition-colors hover:bg-secondary/50"
            >
              <div className="relative h-[48px] w-[85px] flex-shrink-0 overflow-hidden rounded-md bg-secondary sm:h-[56px] sm:w-[100px]">
                <div className="absolute inset-0 flex items-center justify-center bg-secondary">
                  <span className="text-[10px] text-muted-foreground">Thumbnail</span>
                </div>
                {video.status === "Live" && (
                  <div className="absolute left-1 top-1 rounded bg-primary px-1.5 py-0.5 text-[10px] font-bold text-primary-foreground">
                    LIVE
                  </div>
                )}
              </div>
              
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <h4 className="line-clamp-1 text-sm font-medium text-card-foreground">
                  {video.title}
                </h4>
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Eye className="h-3 w-3" />
                    {video.views}
                  </span>
                  <span className="hidden sm:inline">•</span>
                  <span className="hidden sm:inline">{video.uploadDate}</span>
                </div>
              </div>

              <Badge 
                variant="outline" 
                className={`hidden flex-shrink-0 border text-[10px] sm:inline-flex ${statusStyles[video.status]}`}
              >
                {video.status}
              </Badge>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem className="gap-2">
                    <Pencil className="h-4 w-4" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem className="gap-2">
                    <BarChart3 className="h-4 w-4" />
                    Analytics
                  </DropdownMenuItem>
                  <DropdownMenuItem className="gap-2 text-destructive">
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
