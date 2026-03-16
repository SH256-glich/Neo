"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Camera, Bell, Shield, Palette, Download } from "lucide-react"

export function SettingsPanel() {
  return (
    <div className="space-y-4">
      {/* Channel Settings */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-base font-medium text-card-foreground">Channel Settings</CardTitle>
          <CardDescription className="text-sm text-muted-foreground">
            Manage your channel profile and branding
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Avatar className="h-20 w-20">
                <AvatarImage src="/placeholder.svg?height=80&width=80" alt="Channel" />
                <AvatarFallback className="bg-primary text-primary-foreground text-xl font-bold">TC</AvatarFallback>
              </Avatar>
              <Button
                size="icon"
                className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full bg-secondary text-foreground hover:bg-secondary/80"
              >
                <Camera className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-semibold text-card-foreground">TechCreator</h3>
              <p className="text-sm text-muted-foreground">2.4M subscribers</p>
              <Button variant="outline" size="sm" className="mt-2">
                Change Avatar
              </Button>
            </div>
          </div>

          <Separator className="bg-border" />

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="channel-name" className="text-sm text-card-foreground">Channel Name</Label>
              <Input
                id="channel-name"
                defaultValue="TechCreator"
                className="bg-secondary/50 border-border"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="channel-handle" className="text-sm text-card-foreground">Handle</Label>
              <Input
                id="channel-handle"
                defaultValue="@techcreator"
                className="bg-secondary/50 border-border"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="channel-description" className="text-sm text-card-foreground">Channel Description</Label>
              <Input
                id="channel-description"
                defaultValue="Teaching you to build amazing things with code"
                className="bg-secondary/50 border-border"
              />
            </div>
          </div>

          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            Save Changes
          </Button>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card className="border-border bg-card">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Bell className="h-4 w-4 text-muted-foreground" />
            <CardTitle className="text-base font-medium text-card-foreground">Notifications</CardTitle>
          </div>
          <CardDescription className="text-sm text-muted-foreground">
            Configure how you receive notifications
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-sm text-card-foreground">New Comments</Label>
              <p className="text-xs text-muted-foreground">Get notified when someone comments</p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator className="bg-border" />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-sm text-card-foreground">Subscriber Milestones</Label>
              <p className="text-xs text-muted-foreground">Celebrate subscriber milestones</p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator className="bg-border" />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-sm text-card-foreground">Video Performance</Label>
              <p className="text-xs text-muted-foreground">Daily performance summary</p>
            </div>
            <Switch />
          </div>
          <Separator className="bg-border" />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-sm text-card-foreground">Live Stream Alerts</Label>
              <p className="text-xs text-muted-foreground">Important stream notifications</p>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>

      {/* Privacy & Security */}
      <Card className="border-border bg-card">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-muted-foreground" />
            <CardTitle className="text-base font-medium text-card-foreground">Privacy & Security</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-sm text-card-foreground">Two-Factor Authentication</Label>
              <p className="text-xs text-muted-foreground">Add an extra layer of security</p>
            </div>
            <Button variant="outline" size="sm">Enable</Button>
          </div>
          <Separator className="bg-border" />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-sm text-card-foreground">Download Your Data</Label>
              <p className="text-xs text-muted-foreground">Export all your channel data</p>
            </div>
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
