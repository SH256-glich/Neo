"use client"

import { Bell, Radio, Search, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface HeaderProps {
  onMenuClick: () => void
  isLive?: boolean
}

export function Header({ onMenuClick, isLive = false }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-between gap-4 border-b border-border bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60 lg:px-6">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={onMenuClick}
        >
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle menu</span>
        </Button>
        
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9 ring-2 ring-primary/20">
            <AvatarImage src="/placeholder.svg?height=36&width=36" alt="Channel" />
            <AvatarFallback className="bg-primary text-primary-foreground text-sm font-semibold">TC</AvatarFallback>
          </Avatar>
          <div className="hidden sm:block">
            <h1 className="text-sm font-semibold text-foreground">TechCreator</h1>
            <p className="text-xs text-muted-foreground">2.4M subscribers</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="hidden sm:flex">
          <Search className="h-5 w-5" />
          <span className="sr-only">Search</span>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                3
              </span>
              <span className="sr-only">Notifications</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="flex flex-col items-start gap-1">
              <span className="font-medium">New milestone reached!</span>
              <span className="text-xs text-muted-foreground">Your video hit 100K views</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="flex flex-col items-start gap-1">
              <span className="font-medium">Comment activity</span>
              <span className="text-xs text-muted-foreground">15 new comments on your latest video</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="flex flex-col items-start gap-1">
              <span className="font-medium">Subscriber milestone</span>
              <span className="text-xs text-muted-foreground">You just hit 2.4M subscribers!</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button 
          className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
          size="sm"
        >
          <Radio className={`h-4 w-4 ${isLive ? 'animate-pulse' : ''}`} />
          <span className="hidden sm:inline">Go Live</span>
        </Button>

        {isLive && (
          <Badge variant="destructive" className="animate-pulse gap-1.5 bg-primary text-primary-foreground">
            <span className="h-2 w-2 rounded-full bg-primary-foreground animate-ping" />
            LIVE
          </Badge>
        )}
      </div>
    </header>
  )
}
