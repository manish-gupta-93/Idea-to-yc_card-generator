"use client"

import { useState } from "react"
import { toPng } from "html-to-image"
import { Download, Copy, Check, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  )
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}
import type { StartupCardData } from "./startup-card"

interface ExportControlsProps {
  targetId: string
  data: StartupCardData
  originalIdea: string
  onExportStart?: () => void
  onExportEnd?: () => void
}

export function ExportControls({ targetId, data, originalIdea, onExportStart, onExportEnd }: ExportControlsProps) {
  const [isExporting, setIsExporting] = useState(false)
  const [isCopied, setIsCopied] = useState(false)
  const [isPublishing, setIsPublishing] = useState(false)
  const [isPublished, setIsPublished] = useState(false)

  const handlePublish = async () => {
    try {
      setIsPublishing(true)
      const response = await fetch("/api/cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, original_idea: originalIdea })
      })
      if (response.ok) {
        setIsPublished(true)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setIsPublishing(false)
    }
  }

  const handleExport = async () => {
    try {
      setIsExporting(true)
      if (onExportStart) onExportStart()

      // Small delay to allow any state changes (like showing watermark) to render
      await new Promise((resolve) => setTimeout(resolve, 150))

      const element = document.getElementById(targetId)
      if (!element) throw new Error("Card element not found")

      // To prevent cropping on mobile and ensure high-quality, consistent exports,
      // we temporarily force the element to a fixed width of 768px (desktop width of max-w-3xl)
      // so that html-to-image captures the full desktop layout of the card.
      const originalStyleWidth = element.style.width
      const originalStyleMaxWidth = element.style.maxWidth
      
      element.style.width = "768px"
      element.style.maxWidth = "768px"

      // Wait a brief moment for the browser to recalculate the layout
      await new Promise((resolve) => setTimeout(resolve, 100))

      const width = element.offsetWidth || 768
      const height = element.offsetHeight

      const dataUrl = await toPng(element, {
        quality: 1,
        pixelRatio: 2,
        skipFonts: false,
        width: width,
        height: height,
        style: {
          transform: "scale(1)",
          transformOrigin: "top left",
          width: "768px",
          maxWidth: "768px",
          margin: "0",
          padding: "0",
        }
      })

      // Restore original styles
      element.style.width = originalStyleWidth
      element.style.maxWidth = originalStyleMaxWidth

      const link = document.createElement("a")
      link.download = `${data.name.replace(/\s+/g, "-").toLowerCase()}-startup-card.png`
      link.href = dataUrl
      link.click()
    } catch (err) {
      console.error("Failed to export image:", err)
    } finally {
      if (onExportEnd) onExportEnd()
      setIsExporting(false)
    }
  }

  const handleCopyText = async () => {
    const text = `🚀 ${data.name} - ${data.tagline}\n\n💡 Problem: ${data.problem}\n✨ Solution: ${data.solution}\n🎯 Target: ${data.target_audience}\n💰 TAM: ${data.tam_joke}\n\n"${data.one_liner}"\n\nGenerated via StartupCard.io`
    
    try {
      await navigator.clipboard.writeText(text)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy text:", err)
    }
  }

  const handleTwitterShare = () => {
    const text = encodeURIComponent(`"${data.one_liner}"\n\nJust generated my startup idea for ${data.name} 🚀\n\n`)
    const url = encodeURIComponent("https://startupcard.io")
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, "_blank")
  }

  const handleLinkedInShare = () => {
    const url = encodeURIComponent("https://startupcard.io")
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, "_blank")
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
      <Button 
        onClick={handleExport} 
        disabled={isExporting}
        className="gap-2"
      >
        <Download className="h-4 w-4" />
        {isExporting ? "Exporting..." : "Export Image"}
      </Button>
      
      <Button 
        variant="outline" 
        onClick={handleCopyText}
        className="gap-2"
      >
        {isCopied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
        {isCopied ? "Copied!" : "Copy Text"}
      </Button>

      <Button 
        variant="outline" 
        onClick={handleTwitterShare}
        className="gap-2 bg-[#000000] text-white hover:bg-[#000000]/80 hover:text-white dark:bg-white dark:text-black dark:hover:bg-white/80"
      >
        <TwitterIcon className="h-4 w-4" />
        Share
      </Button>

      <Button 
        variant="outline" 
        onClick={handleLinkedInShare}
        className="gap-2 bg-[#0A66C2] text-white hover:bg-[#0A66C2]/80 hover:text-white border-[#0A66C2]"
      >
        <LinkedinIcon className="h-4 w-4" />
        Share
      </Button>

      <Button 
        variant="outline" 
        onClick={handlePublish}
        disabled={isPublishing || isPublished}
        className="gap-2 border-primary/50 hover:bg-primary/10 text-primary"
      >
        {isPublished ? <Check className="h-4 w-4" /> : <Globe className="h-4 w-4" />}
        {isPublishing ? "Publishing..." : isPublished ? "Published to Gallery" : "Publish to Gallery"}
      </Button>
    </div>
  )
}