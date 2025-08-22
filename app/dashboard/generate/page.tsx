"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import {
  Code2,
  Eye,
  Download,
  Share,
  Settings,
  User,
  LogOut,
  BarChart3,
  Plus,
  Folder,
  FileText,
  Copy,
  RefreshCw,
  Sparkles,
  Wand2,
  Monitor,
  Smartphone,
  Tablet,
  Maximize2,
} from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/context/AuthContext"
import { useRouter } from "next/navigation"

import { saveProject } from "@/lib/firebase" // adjust the path where you placed firebase.ts

const frameworks = [
  { value: "nextjs", label: "Next.js" },
  { value: "react", label: "React" },
  { value: "vue", label: "Vue.js" },
  { value: "svelte", label: "Svelte" },
]

const templates = [
  { id: "landing", name: "Landing Page", description: "Modern landing page with hero section" },
  { id: "dashboard", name: "Dashboard", description: "Admin dashboard with charts and tables" },
  { id: "ecommerce", name: "E-commerce", description: "Online store with product catalog" },
  { id: "blog", name: "Blog", description: "Content management system" },
  { id: "portfolio", name: "Portfolio", description: "Personal portfolio website" },
  { id: "saas", name: "SaaS App", description: "Software as a Service application" },
]

export default function GeneratePage() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [projectName, setProjectName] = useState("")
  const [description, setDescription] = useState("")
  const [framework, setFramework] = useState("nextjs")
  const [selectedTemplate, setSelectedTemplate] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedCode, setGeneratedCode] = useState("")
  const [showPreview, setShowPreview] = useState(false)
  const [previewMode, setPreviewMode] = useState<"desktop" | "tablet" | "mobile">("desktop")
  const [activeTab, setActiveTab] = useState<"code" | "preview">("code")
  const [previewContent, setPreviewContent] = useState("")

  const handleLogout = async () => {
    try {
      await logout()
      router.push("/")
    } catch (error) {
      console.error("Logout error:", error)
    }
  }

  const handleGenerate = async () => {
    if (!description.trim()) return

    setIsGenerating(true)
    setShowPreview(true)

    try {
      const response = await fetch("/api/generate-code", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          projectName,
          description,
          framework,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to generate code")
      }

      const data = await response.json()
      setGeneratedCode(data.code)
      generatePreviewContent(projectName, description)
      if (user?.uid) {
        await saveProject(user.uid, {
          name: projectName,
          description,
          framework,
          code: data.code,
          template: selectedTemplate,
        })
        console.log("Project saved to Firestore")
      }
      
    } catch (error) {
      console.error("Error generating code:", error)
      // Fallback to mock code if API fails
      const mockCode = `// Error generating code with AI, showing fallback
import React from 'react'

export default function ${projectName.replace(/\s+/g, "") || "GeneratedApp"}() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-primary mb-4">
          ${projectName || "Your Generated App"}
        </h1>
        <p className="text-xl text-muted-foreground">
          ${description}
        </p>
      </div>
    </div>
  )
}`
      setGeneratedCode(mockCode)
      generatePreviewContent(projectName, description)
    } finally {
      setIsGenerating(false)
    }
  }

  const generatePreviewContent = (name: string, desc: string) => {
    const previewHTML = `
      <div style="min-height: 100vh; background: #ffffff; padding: 2rem; font-family: 'DM Sans', sans-serif;">
        <div style="max-width: 64rem; margin: 0 auto; display: flex; flex-direction: column; gap: 2rem;">
          <div style="text-align: center; display: flex; flex-direction: column; gap: 1rem;">
            <h1 style="font-size: 2.25rem; font-weight: bold; color: #164e63; margin: 0;">
              ${name || "Your Generated App"}
            </h1>
            <p style="font-size: 1.25rem; color: #64748b; max-width: 32rem; margin: 0 auto; line-height: 1.6;">
              ${desc}
            </p>
          </div>
          
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem;">
            <div style="background: #ecfeff; border: 1px solid #e2e8f0; border-radius: 0.75rem; padding: 1.5rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
              <h3 style="font-size: 1.125rem; font-weight: 600; color: #164e63; margin: 0 0 0.5rem 0;">Feature 1</h3>
              <p style="color: #64748b; margin: 0 0 1rem 0; font-size: 0.875rem;">
                This is a generated feature based on your description
              </p>
              <button style="width: 100%; background: #164e63; color: white; border: none; padding: 0.5rem 1rem; border-radius: 0.375rem; font-weight: 500; cursor: pointer;">
                Get Started
              </button>
            </div>
            
            <div style="background: #ecfeff; border: 1px solid #e2e8f0; border-radius: 0.75rem; padding: 1.5rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
              <h3 style="font-size: 1.125rem; font-weight: 600; color: #164e63; margin: 0 0 0.5rem 0;">Feature 2</h3>
              <p style="color: #64748b; margin: 0 0 1rem 0; font-size: 0.875rem;">
                Another feature tailored to your requirements
              </p>
              <button style="width: 100%; background: transparent; color: #164e63; border: 1px solid #164e63; padding: 0.5rem 1rem; border-radius: 0.375rem; font-weight: 500; cursor: pointer;">
                Learn More
              </button>
            </div>
            
            <div style="background: #ecfeff; border: 1px solid #e2e8f0; border-radius: 0.75rem; padding: 1.5rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
              <h3 style="font-size: 1.125rem; font-weight: 600; color: #164e63; margin: 0 0 0.5rem 0;">Feature 3</h3>
              <p style="color: #64748b; margin: 0 0 1rem 0; font-size: 0.875rem;">
                Advanced functionality for your application
              </p>
              <button style="width: 100%; background: #10b981; color: white; border: none; padding: 0.5rem 1rem; border-radius: 0.375rem; font-weight: 500; cursor: pointer;">
                Explore
              </button>
            </div>
          </div>
        </div>
      </div>
    `
    setPreviewContent(previewHTML)
  }

  useEffect(() => {
    if (generatedCode && (projectName || description)) {
      generatePreviewContent(projectName, description)
    }
  }, [projectName, description, generatedCode])

  const handleCopyCode = () => {
    navigator.clipboard.writeText(generatedCode)
  }

  const handleRefresh = () => {
    setGeneratedCode("")
    setShowPreview(false)
    setPreviewContent("")
  }

  const getPreviewContainerStyle = () => {
    switch (previewMode) {
      case "mobile":
        return "max-w-sm mx-auto"
      case "tablet":
        return "max-w-2xl mx-auto"
      default:
        return "w-full"
    }
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <Sidebar variant="inset">
          <SidebarHeader>
            <div className="flex items-center space-x-2 px-2">
              <Code2 className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold text-primary">CodeCraft AI</span>
            </div>
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Main</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link href="/dashboard">
                        <BarChart3 />
                        <span>Dashboard</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton isActive>
                      <Plus />
                      <span>New Project</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <Link href="/dashboard/projects">
                    <Folder />
                    <span>My Projects</span>
                    </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <FileText />
                      <span>Templates</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel>Account</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <User />
                      <span>Profile</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <Settings />
                      <span>Settings</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <div className="flex items-center space-x-2 px-2 py-1">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{user?.displayName || "User"}</p>
                    <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                  </div>
                </div>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={handleLogout}>
                  <LogOut />
                  <span>Sign Out</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset>
          <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <div className="flex items-center space-x-2">
              <Wand2 className="h-5 w-5 text-primary" />
              <h1 className="text-lg font-semibold">AI Code Generator</h1>
            </div>
            <div className="ml-auto flex items-center space-x-2">
              {showPreview && (
                <>
                  <Button variant="outline" size="sm" onClick={handleCopyCode}>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy Code
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                  <Button variant="outline" size="sm">
                    <Share className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                </>
              )}
            </div>
          </header>

          <div className="flex-1 flex">
            <div className={`${showPreview ? "w-1/2" : "w-full"} border-r bg-background transition-all duration-300`}>
              <div className="p-6 space-y-6">
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold">Describe Your App</h2>
                  <p className="text-muted-foreground">
                    Tell our AI what you want to build, and we'll generate the code for you.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="projectName">Project Name</Label>
                    <Input
                      id="projectName"
                      placeholder="My Awesome App"
                      value={projectName}
                      onChange={(e) => setProjectName(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="framework">Framework</Label>
                    <Select value={framework} onValueChange={setFramework}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select framework" />
                      </SelectTrigger>
                      <SelectContent>
                        {frameworks.map((fw) => (
                          <SelectItem key={fw.value} value={fw.value}>
                            {fw.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe your app in detail. For example: 'Create a modern e-commerce website with a product catalog, shopping cart, and user authentication. Include a clean design with a hero section, featured products, and a responsive layout.'"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="min-h-32"
                    />
                  </div>

                  <div className="space-y-3">
                    <Label>Quick Templates</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {templates.map((template) => (
                        <Card
                          key={template.id}
                          className={`cursor-pointer transition-colors hover:bg-accent ${
                            selectedTemplate === template.id ? "ring-2 ring-primary" : ""
                          }`}
                          onClick={() => {
                            setSelectedTemplate(template.id)
                            setDescription(template.description)
                            setProjectName(template.name)
                          }}
                        >
                          <CardHeader className="p-3">
                            <CardTitle className="text-sm">{template.name}</CardTitle>
                            <CardDescription className="text-xs">{template.description}</CardDescription>
                          </CardHeader>
                        </Card>
                      ))}
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Button onClick={handleGenerate} disabled={!description.trim() || isGenerating} className="flex-1">
                      {isGenerating ? (
                        <>
                          <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 mr-2" />
                          Generate Code
                        </>
                      )}
                    </Button>
                    {showPreview && (
                      <Button variant="outline" onClick={handleRefresh}>
                        <RefreshCw className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {showPreview && (
              <div className="w-1/2 flex flex-col">
                <div className="border-b p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <Badge variant="secondary">
                        <Code2 className="w-3 h-3 mr-1" />
                        {framework}
                      </Badge>
                      <Badge variant="outline">Generated</Badge>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center space-x-1 border rounded-md p-1">
                        <Button
                          variant={previewMode === "desktop" ? "default" : "ghost"}
                          size="sm"
                          className="h-7 w-7 p-0"
                          onClick={() => setPreviewMode("desktop")}
                        >
                          <Monitor className="w-3 h-3" />
                        </Button>
                        <Button
                          variant={previewMode === "tablet" ? "default" : "ghost"}
                          size="sm"
                          className="h-7 w-7 p-0"
                          onClick={() => setPreviewMode("tablet")}
                        >
                          <Tablet className="w-3 h-3" />
                        </Button>
                        <Button
                          variant={previewMode === "mobile" ? "default" : "ghost"}
                          size="sm"
                          className="h-7 w-7 p-0"
                          onClick={() => setPreviewMode("mobile")}
                        >
                          <Smartphone className="w-3 h-3" />
                        </Button>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Maximize2 className="w-4 h-4" />
                      </Button>
                    </div>

                    <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as "code" | "preview")}>
                      <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="code" className="flex items-center space-x-2">
                          <Code2 className="w-4 h-4" />
                          <span>Code</span>
                        </TabsTrigger>
                        <TabsTrigger value="preview" className="flex items-center space-x-2">
                          <Eye className="w-4 h-4" />
                          <span>Preview</span>
                        </TabsTrigger>
                      </TabsList>
                    </Tabs>
                  </div>

                  <div className="flex-1 flex flex-col">
                    {isGenerating ? (
                      <div className="flex-1 flex items-center justify-center bg-slate-950 text-slate-100">
                        <div className="text-center space-y-4">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                          <p className="text-sm">AI is generating your code...</p>
                          <div className="flex items-center space-x-2 text-xs text-slate-400">
                            <span>Analyzing requirements</span>
                            <span>•</span>
                            <span>Creating components</span>
                            <span>•</span>
                            <span>Optimizing code</span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <Tabs value={activeTab} className="flex-1 flex flex-col">
                        <TabsContent value="code" className="flex-1 m-0">
                          <div className="flex-1 bg-slate-950 text-slate-100 p-4 overflow-auto h-full">
                            <pre className="text-sm font-mono whitespace-pre-wrap">
                              <code>{generatedCode}</code>
                            </pre>
                          </div>
                        </TabsContent>

                        <TabsContent value="preview" className="flex-1 m-0">
                          <div className="flex-1 bg-gray-100 p-4 overflow-auto h-full">
                            <div className={`transition-all duration-300 ${getPreviewContainerStyle()}`}>
                              <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
                                {previewContent ? (
                                  <iframe
                                    srcDoc={previewContent}
                                    className="w-full h-96 border-0"
                                    title="Live Preview"
                                    sandbox="allow-scripts"
                                  />
                                ) : (
                                  <div className="flex items-center justify-center h-96 text-muted-foreground">
                                    <div className="text-center space-y-2">
                                      <Eye className="w-8 h-8 mx-auto opacity-50" />
                                      <p>Preview will appear here</p>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </TabsContent>
                      </Tabs>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
