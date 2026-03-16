"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Image, Radio, Trash2 } from "lucide-react"

const scheduledStreams = [
  {
    id: 1,
    title: "Weekly Q&A Session",
    date: "Mar 20, 2026",
    time: "3:00 PM",
    thumbnail: null,
  },
  {
    id: 2,
    title: "Code Review Live",
    date: "Mar 22, 2026",
    time: "5:00 PM",
    thumbnail: null,
  },
  {
    id: 3,
    title: "Building a SaaS from Scratch",
    date: "Mar 25, 2026",
    time: "2:00 PM",
    thumbnail: null,
  },
]

export function ScheduleLive() {
  const [streams, setStreams] = useState(scheduledStreams)

  return (
    <div className="space-y-4">
      {/* Schedule Form */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-base font-medium text-card-foreground">Schedule New Live Stream</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="stream-title" className="text-sm text-card-foreground">Title</Label>
            <Input
              id="stream-title"
              placeholder="Enter stream title"
              className="bg-secondary/50 border-border"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="stream-description" className="text-sm text-card-foreground">Description</Label>
            <Textarea
              id="stream-description"
              placeholder="Describe your upcoming stream..."
              className="min-h-[80px] bg-secondary/50 border-border resize-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label className="text-sm text-card-foreground">Thumbnail</Label>
              <div className="flex h-20 cursor-pointer items-center justify-center rounded-lg border border-dashed border-border bg-secondary/30 transition-colors hover:bg-secondary/50">
                <div className="flex flex-col items-center gap-1">
                  <Image className="h-5 w-5 text-muted-foreground" />
                  <span className="text-[10px] text-muted-foreground">Add image</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-sm text-card-foreground">Date</Label>
              <div className="relative">
                <Input
                  type="date"
                  className="bg-secondary/50 border-border"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-sm text-card-foreground">Time</Label>
              <div className="relative">
                <Input
                  type="time"
                  className="bg-secondary/50 border-border"
                />
              </div>
            </div>
          </div>

          <Button className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90" size="lg">
            <Calendar className="h-4 w-4" />
            Schedule Live Stream
          </Button>
        </CardContent>
      </Card>

      {/* Upcoming Scheduled Streams */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-base font-medium text-card-foreground">Upcoming Scheduled Streams</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {streams.map((stream) => (
              <div
                key={stream.id}
                className="flex items-center gap-3 rounded-lg border border-border bg-secondary/30 p-3 transition-colors hover:bg-secondary/50"
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/20">
                  <Radio className="h-5 w-5 text-primary" />
                </div>
                
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <h4 className="line-clamp-1 text-sm font-medium text-card-foreground">
                    {stream.title}
                  </h4>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {stream.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {stream.time}
                    </span>
                  </div>
                </div>

                <Badge variant="outline" className="hidden border-warning bg-warning/20 text-warning sm:inline-flex text-[10px]">
                  Scheduled
                </Badge>

                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-8 w-8 flex-shrink-0 text-muted-foreground hover:text-destructive"
                  onClick={() => setStreams(streams.filter(s => s.id !== stream.id))}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}

            {streams.length === 0 && (
              <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                <Calendar className="h-8 w-8 mb-2" />
                <p className="text-sm">No scheduled streams</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
