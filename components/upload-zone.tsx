"use client"

import { useState, useCallback } from "react"
import { Upload, FileImage, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Card } from "@/components/ui/card"

interface UploadZoneProps {
  onFileSelect: (file: File) => void
}

export function UploadZone({ onFileSelect }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const validateFile = (file: File): boolean => {
    if (!file.type.startsWith("image/")) {
      setError("Please upload an image file.")
      return false
    }
    if (file.size > 1024 * 1024) { // 1MB
      setError("File size must be less than 1MB.")
      return false
    }
    setError(null)
    return true
  }

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    
    const file = e.dataTransfer.files[0]
    if (file && validateFile(file)) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
      onFileSelect(file)
    }
  }, [onFileSelect])

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && validateFile(file)) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
      onFileSelect(file)
    }
  }, [onFileSelect])

  const clearFile = () => {
    setPreview(null)
    setError(null)
  }

  return (
    <Card
      className={cn(
        "relative flex flex-col items-center justify-center w-full max-w-xl p-12 border-2 border-dashed transition-colors duration-200 ease-in-out cursor-pointer",
        isDragging ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-primary/50",
        preview ? "border-solid border-border p-4" : ""
      )}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => !preview && document.getElementById("file-upload")?.click()}
    >
      <input
        id="file-upload"
        type="file"
        className="hidden"
        accept="image/*"
        onChange={handleFileInput}
      />

      {preview ? (
        <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-muted">
          <img src={preview} alt="Preview" className="w-full h-full object-contain" />
          <button
            onClick={(e) => {
              e.stopPropagation()
              clearFile()
            }}
            className="absolute top-2 right-2 p-1 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="p-4 rounded-full bg-primary/10 text-primary">
            <Upload className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold text-lg">Upload your design</h3>
            <p className="text-sm text-muted-foreground">
              Drag & drop or click to browse
            </p>
            <p className="text-xs text-muted-foreground">
              Max file size: 1MB
            </p>
          </div>
          {error && (
            <p className="text-sm text-destructive font-medium mt-2 animate-in fade-in slide-in-from-top-1">
              {error}
            </p>
          )}
        </div>
      )}
    </Card>
  )
}
