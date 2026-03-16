"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { 
  Radio, 
  Square, 
  Copy, 
  Eye, 
  EyeOff, 
  Signal, 
  Users, 
  MessageSquare,
  Wifi,
  WifiOff
} from "lucide-react"

interface LiveControlProps {
  isLive: boolean
  onToggleLive: (live: boolean) => void
}

export function LiveControl({ isLive, onToggleLive }: LiveControlProps) {
  const [showStreamKey, setShowStreamKey] = useState(false)
  const streamKey = "rtmp-xxxx-xxxx-xxxx-xxxx"

  const liveChat = [
    { user: "TechFan42", message: "Great stream! Learning so much!" },
    { user: "DevMaster", message: "Can you explain that part again?" },
    { user: "CodeNewbie", message: "This is exactly what I needed!" },
  ]

  return (
    <div className="space-y-4">
      {/* Live Status Card */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-medium text-card-foreground">Live Stream Control</CardTitle>
            <Badge 
              variant="outline" 
              className={isLive 
                ? "animate-pulse border-primary bg-primary/20 text-primary" 
                : "border-muted-foreground bg-secondary text-muted-foreground"
              }
            >
              {isLive ? "LIVE" : "OFFLINE"}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Control Buttons */}
          <div className="flex gap-3">
            <Button
              onClick={() => onToggleLive(true)}
              disabled={isLive}
              className="flex-1 gap-2 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
              size="lg"
            >
              <Radio className="h-5 w-5" />
              Start Live
            </Button>
            <Button
              onClick={() => onToggleLive(false)}
              disabled={!isLive}
              variant="destructive"
              className="flex-1 gap-2"
              size="lg"
            >
              <Square className="h-5 w-5" />
              Stop Live
            </Button>
          </div>

          {/* Live Preview */}
          <div className="space-y-2">
            <Label className="text-sm text-card-foreground">Live Preview</Label>
            <div className="relative aspect-video overflow-hidden rounded-lg bg-secondary">
              <div className="absolute inset-0 flex items-center justify-center">
                {isLive ? (
                  <div className="flex flex-col items-center gap-2">
                    <div className="h-16 w-16 animate-pulse rounded-full bg-primary/20" />
                    <span className="text-sm text-muted-foreground">Live Preview Active</span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <WifiOff className="h-12 w-12" />
                    <span className="text-sm">Stream Offline</span>
                  </div>
                )}
              </div>
              {isLive && (
                <div className="absolute left-3 top-3 flex items-center gap-2">
                  <Badge className="bg-primary text-primary-foreground animate-pulse">LIVE</Badge>
                  <Badge variant="outline" className="border-border bg-background/80 text-foreground">
                    <Users className="mr-1 h-3 w-3" />
                    1,247
                  </Badge>
                </div>
              )}
            </div>
          </div>

          {/* Stream Health */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg bg-secondary/50 p-3">
              <div className="flex items-center gap-2">
                <Signal className={`h-4 w-4 ${isLive ? 'text-success' : 'text-muted-foreground'}`} />
                <span className="text-xs text-muted-foreground">Health</span>
              </div>
              <p className="mt-1 text-sm font-medium text-card-foreground">
                {isLive ? 'Excellent' : 'N/A'}
              </p>
            </div>
            <div className="rounded-lg bg-secondary/50 p-3">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Viewers</span>
              </div>
              <p className="mt-1 text-sm font-medium text-card-foreground">
                {isLive ? '1,247' : '0'}
              </p>
            </div>
            <div className="rounded-lg bg-secondary/50 p-3">
              <div className="flex items-center gap-2">
                <Wifi className={`h-4 w-4 ${isLive ? 'text-success' : 'text-muted-foreground'}`} />
                <span className="text-xs text-muted-foreground">Bitrate</span>
              </div>
              <p className="mt-1 text-sm font-medium text-card-foreground">
                {isLive ? '6000 kbps' : 'N/A'}
              </p>
            </div>
          </div>

          {/* Stream Key */}
          <div className="space-y-2">
            <Label className="text-sm text-card-foreground">Stream Key</Label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Input
                  type={showStreamKey ? "text" : "password"}
                  value={streamKey}
                  readOnly
                  className="bg-secondary/50 border-border pr-10"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0 h-full px-3"
                  onClick={() => setShowStreamKey(!showStreamKey)}
                >
                  {showStreamKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
              <Button variant="outline" size="icon" className="border-border">
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Live Chat Preview */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
            <CardTitle className="text-base font-medium text-card-foreground">Live Chat</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {isLive ? (
              liveChat.map((chat, i) => (
                <div key={i} className="flex gap-2 rounded-lg bg-secondary/30 p-2">
                  <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary/20">
                    <span className="text-[10px] font-bold text-primary">
                      {chat.user.charAt(0)}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-medium text-primary">{chat.user}</span>
                    <p className="text-xs text-card-foreground">{chat.message}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                <MessageSquare className="h-8 w-8 mb-2" />
                <p className="text-sm">Chat will appear when you go live</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
