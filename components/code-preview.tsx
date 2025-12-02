"use client"

import { Sandpack } from "@codesandbox/sandpack-react";
import { Button } from "@/components/ui/button";
import { Briefcase, Check, Copy, Maximize2, Minimize2 } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface CodePreviewProps {
  code: string;
}

export function CodePreview({ code }: CodePreviewProps) {
  const [copied, setCopied] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={cn(
      "w-full space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700 transition-all",
      isFullscreen && "fixed inset-0 z-50 bg-background p-4 md:p-8 overflow-auto space-y-0 flex flex-col"
    )}>
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-4">
        <h2 className="text-2xl font-bold text-primary flex items-center gap-2">
          <span className="text-3xl">✨</span> The Fix
        </h2>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setIsFullscreen(!isFullscreen)}>
            {isFullscreen ? <Minimize2 className="w-4 h-4 mr-2" /> : <Maximize2 className="w-4 h-4 mr-2" />}
            {isFullscreen ? "Exit Full Screen" : "Full Screen"}
          </Button>
          <Button variant="outline" size="sm" onClick={handleCopy}>
            {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
            {copied ? "Copied!" : "Copy Code"}
          </Button>
          <Button 
            className="bg-[#0077b5] hover:bg-[#0077b5]/90 text-white gap-2"
            onClick={() => window.open("https://linkedin.com", "_blank")}
          >
            <Briefcase className="w-4 h-4" />
            Hire the Developer
          </Button>
        </div>
      </div>

      <div className={cn(
        "border border-border rounded-xl overflow-hidden shadow-2xl",
        isFullscreen && "flex-grow h-full"
      )}>
        <Sandpack
          template="react"
          theme="dark"
          files={{
            "/App.js": code,
          }}
          options={{
            showNavigator: true,
            showTabs: true,
            externalResources: ["https://cdn.tailwindcss.com"],
            activeFile: "/App.js",
            editorHeight: isFullscreen ? "100%" : "500px",
          }}
          customSetup={{
            dependencies: {
              "lucide-react": "latest",
            },
          }}
        />
      </div>
    </div>
  );
}
