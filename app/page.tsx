"use client"

import { useState } from "react"
import { Header } from "@/components/dashboard/header"
import { SidebarNav } from "@/components/dashboard/sidebar-nav"
import { BottomNav } from "@/components/dashboard/bottom-nav"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { AnalyticsCharts } from "@/components/dashboard/analytics-charts"
import { TopVideos } from "@/components/dashboard/top-videos"
import { VideoManagement } from "@/components/dashboard/video-management"
import { UploadPanel } from "@/components/dashboard/upload-panel"
import { LiveControl } from "@/components/dashboard/live-control"
import { ScheduleLive } from "@/components/dashboard/schedule-live"
import { RecentComments } from "@/components/dashboard/recent-comments"
import { FloatingActionButton } from "@/components/dashboard/floating-action-button"
import { VideoPerformance } from "@/components/dashboard/video-performance"
import { SettingsPanel } from "@/components/dashboard/settings-panel"

export default function CreatorDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isLive, setIsLive] = useState(false)

  const handleFabAction = (action: string) => {
    setActiveTab(action)
  }

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Dashboard</h2>
              <p className="text-sm text-muted-foreground">Welcome back! Here&apos;s how your channel is doing.</p>
            </div>
            <StatsCards isLive={isLive} />
            <AnalyticsCharts />
            <div className="grid gap-4 lg:grid-cols-2">
              <TopVideos />
              <VideoPerformance />
            </div>
            <RecentComments />
          </div>
        )

      case "videos":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Videos</h2>
              <p className="text-sm text-muted-foreground">Manage and organize your video content.</p>
            </div>
            <VideoManagement />
          </div>
        )

      case "upload":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Upload</h2>
              <p className="text-sm text-muted-foreground">Upload new videos to your channel.</p>
            </div>
            <UploadPanel />
          </div>
        )

      case "live":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Live Control</h2>
              <p className="text-sm text-muted-foreground">Manage your live streams in real-time.</p>
            </div>
            <LiveControl isLive={isLive} onToggleLive={setIsLive} />
          </div>
        )

      case "analytics":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Analytics</h2>
              <p className="text-sm text-muted-foreground">Deep dive into your channel performance.</p>
            </div>
            <StatsCards isLive={isLive} />
            <AnalyticsCharts />
            <div className="grid gap-4 lg:grid-cols-2">
              <TopVideos />
              <VideoPerformance />
            </div>
          </div>
        )

      case "schedule":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Schedule</h2>
              <p className="text-sm text-muted-foreground">Plan and schedule your upcoming live streams.</p>
            </div>
            <ScheduleLive />
          </div>
        )

      case "settings":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Settings</h2>
              <p className="text-sm text-muted-foreground">Configure your channel and preferences.</p>
            </div>
            <SettingsPanel />
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header onMenuClick={() => setSidebarOpen(true)} isLive={isLive} />
      
      <div className="flex flex-1">
        <SidebarNav
          activeTab={activeTab}
          onTabChange={setActiveTab}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        
        <main className="flex-1 overflow-auto pb-20 lg:pb-6">
          <div className="container mx-auto max-w-6xl px-4 py-6 lg:px-6">
            {renderContent()}
          </div>
        </main>
      </div>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      <FloatingActionButton onAction={handleFabAction} />
    </div>
  )
}
