"use client"

import { useState } from "react"
import { UploadZone } from "@/components/upload-zone"
import { RoastDisplay } from "@/components/roast-display"
import { CodePreview } from "@/components/code-preview"
import { Button } from "@/components/ui/button"
import { Flame, Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function Home() {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [isRoasting, setIsRoasting] = useState(false)
  const [roastData, setRoastData] = useState<string | null>(null)
  
  const [isFixing, setIsFixing] = useState(false)
  const [fixedCode, setFixedCode] = useState<string | null>(null)
  const [isUnlocked, setIsUnlocked] = useState(false)

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile)
    const reader = new FileReader()
    reader.onloadend = () => {
      setPreview(reader.result as string)
    }
    reader.readAsDataURL(selectedFile)
  }

  const handleRoast = async () => {
    if (!file) return
    setIsRoasting(true)
    
    try {
      const formData = new FormData()
      formData.append("image", file)

      const response = await fetch("/api/roast", {
        method: "POST",
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to roast")
      }

      setRoastData(data.roast)
    } catch (error) {
      console.error(error)
      alert(error instanceof Error ? error.message : "Something went wrong")
    } finally {
      setIsRoasting(false)
    }
  }

  const handleShare = async () => {
    if (!file) return

    const shareUrl = encodeURIComponent("https://roast.codevaly.com")
    const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`
    
    // Open LinkedIn in a new tab
    window.open(linkedinUrl, "_blank")

    // Optimistic unlock (MVP style)
    // In a real app, we might wait for a callback or use a more robust verification
    setIsUnlocked(true)
    setIsFixing(true)

    try {
      const formData = new FormData()
      formData.append("image", file)

      const response = await fetch("/api/fix", {
        method: "POST",
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate fix")
      }

      setFixedCode(data.code)
    } catch (error) {
      console.error(error)
      alert(error instanceof Error ? error.message : "Something went wrong")
      setIsUnlocked(false) // Re-lock on error
    } finally {
      setIsFixing(false)
    }
  }

  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center p-4 md:p-24 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-destructive/10 blur-[120px]" />
      </div>

      <div className="z-10 w-full max-w-6xl flex flex-col items-center gap-12 text-center">
        {/* Header - Only show if not roasted yet to save space */}
        {!roastData && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted border border-border text-sm font-medium text-muted-foreground">
              <Flame className="w-4 h-4 text-orange-500" />
              <span>AI-Powered Design Critique</span>
            </div>
            
            <h1 className="text-4xl md:text-7xl font-bold tracking-tight text-foreground">
              Your Design <span className="text-destructive">Sucks</span>.
              <br />
              Let AI <span className="text-primary">Fix It</span>.
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Upload a screenshot of your website. Our AI will brutally roast your design choices 
              and generate clean, modern React code to fix them.
            </p>
          </div>
        )}

        {/* Main Content Area */}
        <div className="w-full flex flex-col items-center gap-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
          
          {!roastData ? (
            <>
              <UploadZone onFileSelect={handleFileSelect} />
              
              {file && (
                <div className="flex gap-4 animate-in fade-in zoom-in duration-300">
                  <Button 
                    size="lg" 
                    variant="destructive" 
                    className="text-lg px-8 py-6 h-auto gap-2 shadow-lg shadow-destructive/20 hover:shadow-destructive/40 transition-all"
                    onClick={handleRoast}
                    disabled={isRoasting}
                  >
                    {isRoasting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Roasting...
                      </>
                    ) : (
                      <>
                        <Flame className="w-5 h-5" />
                        Roast My Design
                      </>
                    )}
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="w-full space-y-12">
              <RoastDisplay 
                imageSrc={preview!} 
                roast={roastData} 
                onShare={handleShare} 
              />
              
              {isUnlocked && (
                <div id="fix-section" className="scroll-mt-8">
                  {isFixing ? (
                    <div className="w-full h-64 flex flex-col items-center justify-center gap-4 border rounded-xl bg-muted/20 animate-pulse">
                      <Loader2 className="w-8 h-8 animate-spin text-primary" />
                      <p className="text-muted-foreground font-medium">Generating the fix... (This might take a moment)</p>
                    </div>
                  ) : fixedCode ? (
                    <CodePreview code={fixedCode} />
                  ) : null}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
