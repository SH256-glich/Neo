"use client"

import { useState, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Upload, Image, X, CheckCircle2 } from "lucide-react"

export function UploadPanel() {
  const [isDragging, setIsDragging] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadComplete, setUploadComplete] = useState(false)
  const [selectedFile, setSelectedFile] = useState<string | null>(null)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    // Simulate file selection
    setSelectedFile("my-video.mp4")
  }, [])

  const simulateUpload = () => {
    setIsUploading(true)
    setUploadProgress(0)
    
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsUploading(false)
          setUploadComplete(true)
          return 100
        }
        return prev + 10
      })
    }, 300)
  }

  const resetUpload = () => {
    setSelectedFile(null)
    setUploadProgress(0)
    setIsUploading(false)
    setUploadComplete(false)
  }

  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="text-base font-medium text-card-foreground">Upload Video</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Upload Area */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`relative flex min-h-[180px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed transition-all ${
            isDragging
              ? "border-primary bg-primary/10"
              : selectedFile
              ? "border-success bg-success/10"
              : "border-border bg-secondary/30 hover:border-primary/50 hover:bg-secondary/50"
          }`}
        >
          {uploadComplete ? (
            <div className="flex flex-col items-center gap-2 text-center">
              <CheckCircle2 className="h-12 w-12 text-success" />
              <p className="text-sm font-medium text-card-foreground">Upload Complete!</p>
              <Button variant="ghost" size="sm" onClick={resetUpload}>
                Upload Another
              </Button>
            </div>
          ) : selectedFile ? (
            <div className="flex w-full flex-col items-center gap-4 px-4">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-card-foreground">{selectedFile}</span>
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={resetUpload}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
              {isUploading ? (
                <div className="w-full max-w-xs space-y-2">
                  <Progress value={uploadProgress} className="h-2" />
                  <p className="text-center text-xs text-muted-foreground">
                    Uploading... {uploadProgress}%
                  </p>
                </div>
              ) : (
                <Button onClick={simulateUpload} className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Start Upload
                </Button>
              )}
            </div>
          ) : (
            <>
              <Upload className="mb-4 h-12 w-12 text-muted-foreground" />
              <p className="text-sm font-medium text-card-foreground">
                Drag and drop your video here
              </p>
              <p className="mt-1 text-xs text-muted-foreground">or click to browse</p>
              <input
                type="file"
                accept="video/*"
                className="absolute inset-0 cursor-pointer opacity-0"
                onChange={(e) => {
                  if (e.target.files?.[0]) {
                    setSelectedFile(e.target.files[0].name)
                  }
                }}
              />
            </>
          )}
        </div>

        {/* Video Details Form */}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-sm text-card-foreground">Title</Label>
            <Input
              id="title"
              placeholder="Enter video title"
              className="bg-secondary/50 border-border"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm text-card-foreground">Description</Label>
            <Textarea
              id="description"
              placeholder="Describe your video..."
              className="min-h-[100px] bg-secondary/50 border-border resize-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label className="text-sm text-card-foreground">Thumbnail</Label>
              <div className="flex h-24 cursor-pointer items-center justify-center rounded-lg border border-dashed border-border bg-secondary/30 transition-colors hover:bg-secondary/50">
                <div className="flex flex-col items-center gap-1">
                  <Image className="h-6 w-6 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Add thumbnail</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-sm text-card-foreground">Visibility</Label>
              <Select defaultValue="public">
                <SelectTrigger className="bg-secondary/50 border-border">
                  <SelectValue placeholder="Select visibility" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="public">Public</SelectItem>
                  <SelectItem value="private">Private</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90" size="lg">
          <Upload className="mr-2 h-4 w-4" />
          Upload Video
        </Button>
      </CardContent>
    </Card>
  )
}
