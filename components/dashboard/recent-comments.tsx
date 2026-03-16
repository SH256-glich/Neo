"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MessageSquare, Reply } from "lucide-react"

const comments = [
  {
    id: 1,
    user: "Sarah Dev",
    avatar: "/placeholder.svg?height=32&width=32",
    comment: "This tutorial was exactly what I needed! Can you make one about authentication next?",
    video: "Building a Full-Stack App",
    time: "2 hours ago",
  },
  {
    id: 2,
    user: "CodeMaster",
    avatar: "/placeholder.svg?height=32&width=32",
    comment: "Great explanation of the concepts. Subscribed!",
    video: "React 19 Features",
    time: "4 hours ago",
  },
  {
    id: 3,
    user: "TechEnthusiast",
    avatar: "/placeholder.svg?height=32&width=32",
    comment: "Finally someone who explains things clearly. Keep up the amazing work!",
    video: "AI Tools Workflow",
    time: "6 hours ago",
  },
  {
    id: 4,
    user: "NewbieDev",
    avatar: "/placeholder.svg?height=32&width=32",
    comment: "I've been struggling with this for weeks. Your video saved me so much time!",
    video: "Full-Stack App Guide",
    time: "8 hours ago",
  },
]

export function RecentComments() {
  return (
    <Card className="border-border bg-card">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-4 w-4 text-muted-foreground" />
          <CardTitle className="text-base font-medium text-card-foreground">Recent Comments</CardTitle>
        </div>
        <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">
          View All
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {comments.map((comment) => (
            <div
              key={comment.id}
              className="flex gap-3 rounded-lg p-2 transition-colors hover:bg-secondary/50"
            >
              <Avatar className="h-8 w-8 flex-shrink-0">
                <AvatarImage src={comment.avatar} alt={comment.user} />
                <AvatarFallback className="bg-primary/20 text-primary text-xs">
                  {comment.user.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-card-foreground">{comment.user}</span>
                  <span className="text-[10px] text-muted-foreground flex-shrink-0">{comment.time}</span>
                </div>
                <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                  {comment.comment}
                </p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-[10px] text-primary">{comment.video}</span>
                  <Button variant="ghost" size="sm" className="h-6 gap-1 px-2 text-[10px]">
                    <Reply className="h-3 w-3" />
                    Reply
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
