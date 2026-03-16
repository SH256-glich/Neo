"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Plus, Upload, Radio, Calendar, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface FloatingActionButtonProps {
  onAction: (action: string) => void
}

export function FloatingActionButton({ onAction }: FloatingActionButtonProps) {
  const [isOpen, setIsOpen] = useState(false)

  const actions = [
    { id: "upload", icon: Upload, label: "Upload Video", color: "bg-chart-2" },
    { id: "live", icon: Radio, label: "Go Live", color: "bg-primary" },
    { id: "schedule", icon: Calendar, label: "Schedule", color: "bg-chart-4" },
  ]

  return (
    <div className="fixed bottom-20 right-4 z-50 flex flex-col items-end gap-2 lg:hidden">
      {/* Action Buttons */}
      {actions.map((action, index) => (
        <div
          key={action.id}
          className={cn(
            "flex items-center gap-2 transition-all duration-200",
            isOpen
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-4 opacity-0",
          )}
          style={{ transitionDelay: isOpen ? `${index * 50}ms` : "0ms" }}
        >
          <span className="rounded-lg bg-popover px-2 py-1 text-xs font-medium text-popover-foreground shadow-lg">
            {action.label}
          </span>
          <Button
            size="icon"
            className={cn("h-12 w-12 rounded-full shadow-lg", action.color, "text-primary-foreground hover:opacity-90")}
            onClick={() => {
              onAction(action.id)
              setIsOpen(false)
            }}
          >
            <action.icon className="h-5 w-5" />
          </Button>
        </div>
      ))}

      {/* Main FAB */}
      <Button
        size="icon"
        className={cn(
          "h-14 w-14 rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:bg-primary/90",
          isOpen && "rotate-45"
        )}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="h-6 w-6" /> : <Plus className="h-6 w-6" />}
      </Button>
    </div>
  )
}
