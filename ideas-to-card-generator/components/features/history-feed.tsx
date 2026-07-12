"use client"

import { useState } from "react"
import { motion, AnimatePresence, type Variants } from "framer-motion"
import { Trash2, History, ArrowRight, Activity } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { SavedSession } from "@/lib/storage"

interface HistoryFeedProps {
  sessions: SavedSession[]
  onLoadSession: (session: SavedSession) => void
  onDeleteSession: (id: string) => void
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1
    }
  }
}

const easeInOutQuad = [0.455, 0.03, 0.515, 0.955] as const

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 260, damping: 20 }
  },
  exit: {
    opacity: 0,
    y: -16,
    scale: 0.95,
    transition: { duration: 0.3, ease: easeInOutQuad }
  }
}

export function HistoryFeed({ sessions, onLoadSession, onDeleteSession }: HistoryFeedProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [loadingId, setLoadingId] = useState<string | null>(null)

  if (sessions.length === 0) return null

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation()
    setDeletingId(id)
    // Allow exit animation to play before actual deletion
    await new Promise(resolve => setTimeout(resolve, 350))
    onDeleteSession(id)
    setDeletingId(null)
  }

  const handleLoad = (session: SavedSession) => {
    setLoadingId(session.id)
    // Smooth transition before loading
    setTimeout(() => {
      onLoadSession(session)
      setLoadingId(null)
    }, 200)
  }

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp)
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }).format(date)
  }

  return (
    <div className="w-full max-w-6xl mx-auto mt-20 pt-20">
      {/* Editorial header with generous whitespace */}
      <div className="mb-16 space-y-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-primary/10 flex items-center justify-center">
            <History className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-3xl font-black tracking-tight">
              Your Previous Generations
            </h2>
          </div>
        </div>
        <p className="text-muted-foreground text-base leading-relaxed max-w-xl pl-13">
          All your generated startup ideas are saved locally. Click any session to revisit or refine it.
        </p>
      </div>

      {/* Editorial grid with generous spacing */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        <AnimatePresence mode="popLayout">
          {sessions.map((session) => (
            <motion.div
              key={session.id}
              variants={cardVariants}
              initial="hidden"
              animate={deletingId === session.id ? "exit" : loadingId === session.id ? { scale: 0.97, opacity: 0.8 } : "show"}
              exit="exit"
              layout
              className="group cursor-pointer"
              onClick={() => handleLoad(session)}
            >
              <div className="h-full flex flex-col rounded-3xl bg-linear-to-br from-background via-muted/30 to-background backdrop-blur-sm border border-foreground/5 hover:border-primary/20 transition-all duration-500 overflow-hidden relative">
                {/* Subtle top gradient accent */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-primary/20 via-primary/40 to-primary/20 rounded-t-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="flex-1 p-8 pb-6">
                  {/* Category and status badges */}
                  <div className="flex justify-between items-start mb-6 gap-3">
                    <Badge 
                      variant="secondary" 
                      className="text-[9px] font-black uppercase tracking-widest bg-primary/10 text-primary border-0 rounded-xl px-3 py-1"
                    >
                      {session.cardData.category}
                    </Badge>
                    <span className="text-[10px] font-bold text-muted-foreground tracking-wide">
                      {formatDate(session.timestamp)}
                    </span>
                  </div>
                  
                  {/* Typography-first content */}
                  <h3 className="text-2xl font-black leading-tight line-clamp-2 group-hover:text-primary transition-colors duration-300 tracking-tight">
                    {session.cardData.name}
                  </h3>
                  <p className="text-base font-medium text-foreground/60 line-clamp-2 mt-2 leading-relaxed">
                    {session.cardData.tagline}
                  </p>
                  
                  {/* Original idea preview with elegant styling */}
                  <div className="mt-6 pt-6 border-t border-foreground/5">
                    <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                      <span className="font-semibold text-foreground/70">Original idea:</span> {session.originalIdea}
                    </p>
                  </div>
                </div>
                
                {/* Footer with stats and actions */}
                <div className="p-6 pt-4 flex justify-between items-center border-t border-foreground/5 bg-foreground/2">
                  <div className="flex items-center gap-2">
                    <Activity className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="text-xs font-bold text-muted-foreground">
                      Vibe <span className="text-primary text-sm font-black">{session.cardData.founder_vibe_score}%</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all duration-300"
                      onClick={(e) => handleDelete(e, session.id)}
                      title="Delete from history"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                    <div className="flex items-center gap-1 text-xs font-bold text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                      Load <ArrowRight className="h-3 w-3" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}