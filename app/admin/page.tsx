"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Upload, Trash2, Eye, Music, Video, DollarSign, Download, LogOut, Settings } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

// Mock Firebase config (in real app, this would be in a separate config file)
const firebaseConfig = {
  apiKey: "AIzaSyB9hgV5BCLAXQC4-MhcEfadzJCRVcwp8CQ",
  authDomain: "render-27de6.firebaseapp.com",
  databaseURL: "https://render-27de6-default-rtdb.firebaseio.com",
  projectId: "render-27de6",
  storageBucket: "render-27de6.firebasestorage.app",
  messagingSenderId: "401163347854",
  appId: "1:401163347854:web:d95d1a655d256c731766df",
  measurementId: "G-M87PVBCQJN",
}

// Mock data for admin dashboard
const mockContent = [
  {
    id: 1,
    title: "Bollywood Mashup 2024",
    type: "video",
    price: 299,
    duration: "45:30",
    description: "Latest Bollywood hits mixed with stunning visuals",
    downloads: 1250,
    revenue: 373750,
    uploadDate: "2024-01-15",
    status: "active",
  },
  {
    id: 2,
    title: "Club Bangers Vol. 3",
    type: "audio",
    price: 199,
    duration: "32:15",
    description: "High-energy club tracks for the ultimate party experience",
    downloads: 890,
    revenue: 177110,
    uploadDate: "2024-01-10",
    status: "active",
  },
  {
    id: 3,
    title: "Wedding Special Mix",
    type: "video",
    price: 399,
    duration: "60:00",
    description: "Perfect blend for wedding celebrations with visual effects",
    downloads: 567,
    revenue: 226233,
    uploadDate: "2024-01-05",
    status: "active",
  },
]

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loginForm, setLoginForm] = useState({ email: "", password: "" })
  const [content, setContent] = useState(mockContent)
  const [newContent, setNewContent] = useState({
    title: "",
    type: "audio",
    price: "",
    duration: "",
    description: "",
    file: null as File | null,
  })
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)

  // Mock authentication
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()

    // Mock authentication check
    if (loginForm.email === "admin@vdjshaan.com" && loginForm.password === "admin123") {
      setIsAuthenticated(true)
    } else {
      alert("Invalid credentials. Use admin@vdjshaan.com / admin123 for demo")
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setLoginForm({ email: "", password: "" })
  }

  // Mock file upload
  const handleFileUpload = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!newContent.file) {
      alert("Please select a file to upload")
      return
    }

    setIsUploading(true)
    setUploadProgress(0)

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 10
      })
    }, 200)

    // Simulate upload completion
    setTimeout(() => {
      const newItem = {
        id: content.length + 1,
        title: newContent.title,
        type: newContent.type,
        price: Number.parseInt(newContent.price),
        duration: newContent.duration,
        description: newContent.description,
        downloads: 0,
        revenue: 0,
        uploadDate: new Date().toISOString().split("T")[0],
        status: "active",
      }

      setContent((prev) => [...prev, newItem])
      setNewContent({
        title: "",
        type: "audio",
        price: "",
        duration: "",
        description: "",
        file: null,
      })
      setIsUploading(false)
      setUploadProgress(0)
      alert("Content uploaded successfully!")
    }, 2000)
  }

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this content?")) {
      setContent((prev) => prev.filter((item) => item.id !== id))
    }
  }

  // Calculate totals
  const totalRevenue = content.reduce((sum, item) => sum + item.revenue, 0)
  const totalDownloads = content.reduce((sum, item) => sum + item.downloads, 0)

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Music className="w-8 h-8 text-primary-foreground" />
            </div>
            <CardTitle className="text-2xl font-serif font-black">VDJ Shaan Admin</CardTitle>
            <CardDescription>Sign in to manage your content</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="admin@vdjshaan.com"
                  required
                />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm((prev) => ({ ...prev, password: e.target.value }))}
                  placeholder="Enter password"
                  required
                />
              </div>
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                Sign In
              </Button>
            </form>
            <Alert className="mt-4">
              <AlertDescription>Demo credentials: admin@vdjshaan.com / admin123</AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <Music className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-serif font-black">VDJ Shaan Admin</h1>
                <p className="text-sm text-muted-foreground">Content Management Dashboard</p>
              </div>
            </div>
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Revenue</p>
                  <p className="text-2xl font-serif font-black text-primary">₹{totalRevenue.toLocaleString()}</p>
                </div>
                <DollarSign className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Downloads</p>
                  <p className="text-2xl font-serif font-black text-primary">{totalDownloads.toLocaleString()}</p>
                </div>
                <Download className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Content</p>
                  <p className="text-2xl font-serif font-black text-primary">{content.length}</p>
                </div>
                <Music className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg. Price</p>
                  <p className="text-2xl font-serif font-black text-primary">
                    ₹{Math.round(content.reduce((sum, item) => sum + item.price, 0) / content.length)}
                  </p>
                </div>
                <Settings className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="content" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="content">Manage Content</TabsTrigger>
            <TabsTrigger value="upload">Upload New</TabsTrigger>
          </TabsList>

          <TabsContent value="content" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-serif font-bold">Content Library</CardTitle>
                <CardDescription>Manage your music and video content</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {content.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Badge variant={item.type === "video" ? "default" : "secondary"}>
                            {item.type === "video" ? (
                              <Video className="w-3 h-3 mr-1" />
                            ) : (
                              <Music className="w-3 h-3 mr-1" />
                            )}
                            {item.type.toUpperCase()}
                          </Badge>
                          <h3 className="font-serif font-bold">{item.title}</h3>
                          <Badge variant="outline" className="text-primary">
                            ₹{item.price}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>Duration: {item.duration}</span>
                          <span>Downloads: {item.downloads}</span>
                          <span>Revenue: ₹{item.revenue.toLocaleString()}</span>
                          <span>Uploaded: {item.uploadDate}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="destructive" size="sm" onClick={() => handleDelete(item.id)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="upload" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-serif font-bold">Upload New Content</CardTitle>
                <CardDescription>Add new music or video content to your library</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleFileUpload} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="title">Title</Label>
                      <Input
                        id="title"
                        value={newContent.title}
                        onChange={(e) => setNewContent((prev) => ({ ...prev, title: e.target.value }))}
                        placeholder="Enter content title"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="type">Type</Label>
                      <Select
                        value={newContent.type}
                        onValueChange={(value) => setNewContent((prev) => ({ ...prev, type: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="audio">Audio</SelectItem>
                          <SelectItem value="video">Video</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="price">Price (₹)</Label>
                      <Input
                        id="price"
                        type="number"
                        value={newContent.price}
                        onChange={(e) => setNewContent((prev) => ({ ...prev, price: e.target.value }))}
                        placeholder="299"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="duration">Duration</Label>
                      <Input
                        id="duration"
                        value={newContent.duration}
                        onChange={(e) => setNewContent((prev) => ({ ...prev, duration: e.target.value }))}
                        placeholder="45:30"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={newContent.description}
                      onChange={(e) => setNewContent((prev) => ({ ...prev, description: e.target.value }))}
                      placeholder="Enter content description"
                      rows={3}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="file">File Upload</Label>
                    <Input
                      id="file"
                      type="file"
                      accept={newContent.type === "video" ? "video/*" : "audio/*"}
                      onChange={(e) => setNewContent((prev) => ({ ...prev, file: e.target.files?.[0] || null }))}
                      required
                    />
                    <p className="text-sm text-muted-foreground mt-1">
                      {newContent.type === "video" ? "Upload MP4, MOV, or AVI files" : "Upload MP3, WAV, or FLAC files"}
                    </p>
                  </div>

                  {isUploading && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Uploading...</span>
                        <span>{uploadProgress}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full transition-all duration-300"
                          style={{ width: `${uploadProgress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={isUploading}>
                    {isUploading ? (
                      "Uploading..."
                    ) : (
                      <>
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Content
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
