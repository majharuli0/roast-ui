"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Lock, Wand2 } from "lucide-react"

interface RoastDisplayProps {
  imageSrc: string
  roast: string
  onShare: () => void
}

export function RoastDisplay({ imageSrc, roast, onShare }: RoastDisplayProps) {
  return (
    <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
      {/* Original Image */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-muted-foreground">The Disaster</h2>
        <Card className="overflow-hidden border-destructive/20 shadow-lg shadow-destructive/10">
          <img 
            src={imageSrc} 
            alt="Uploaded Design" 
            className="w-full h-auto object-cover"
          />
        </Card>
      </div>

      {/* The Roast */}
      <div className="space-y-6 flex flex-col">
        <h2 className="text-2xl font-bold text-destructive">The Roast</h2>
        <Card className="p-6 bg-destructive/5 border-destructive/20 text-lg leading-relaxed relative flex-grow">
          <div className="absolute -top-3 -left-3 text-4xl">❝</div>
          <p className="whitespace-pre-wrap font-medium text-foreground/90">
            {roast}
          </p>
          <div className="absolute -bottom-3 -right-3 text-4xl rotate-180">❝</div>
        </Card>

        {/* Viral Lock */}
        <div className="relative mt-auto pt-8">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-10 flex flex-col items-center justify-center gap-4 backdrop-blur-[2px]">
            <p className="text-sm font-medium text-muted-foreground text-center max-w-xs">
              Want to see how to fix this mess? 
              <br />
              Share your humiliation to unlock the code.
            </p>
            <Button onClick={onShare} className="gap-2 shadow-lg bg-[#0077b5] hover:bg-[#0077b5]/90 text-white">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              Share on LinkedIn to Unlock
            </Button>
          </div>
          
          {/* Blurred Content Preview */}
          <div className="filter blur-sm opacity-50 pointer-events-none select-none">
            <div className="h-32 rounded-lg bg-muted border border-border p-4">
              <div className="flex items-center gap-2 mb-4">
                <Wand2 className="w-4 h-4 text-primary" />
                <span className="font-mono text-sm">Fixing layout...</span>
              </div>
              <div className="space-y-2">
                <div className="h-4 w-3/4 bg-primary/20 rounded" />
                <div className="h-4 w-1/2 bg-primary/20 rounded" />
                <div className="h-4 w-5/6 bg-primary/20 rounded" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
