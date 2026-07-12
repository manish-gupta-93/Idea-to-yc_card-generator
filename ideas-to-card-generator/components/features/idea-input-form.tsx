"use client"

import * as React from "react"
import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, Dices } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const RANDOM_IDEAS = [
  "A dating app for people who hate the same things.",
  "Uber for renting cute dogs for an afternoon.",
  "A smart toaster that prints the daily news on your bread.",
  "Tinder but for finding co-founders.",
  "An AI that argues with you on Twitter so you don't have to.",
  "A subscription box for slightly used mystery items.",
  "Airbnb for napping in other people's empty cars.",
  "A fitness app that donates your money to a charity you hate if you miss a workout.",
]

const EXPANDED_THRESHOLD = 60
const MAX_CHARS = 200

interface IdeaInputFormProps {
  onSubmit: (idea: string) => void
  isLoading?: boolean
}

export function IdeaInputForm({ onSubmit, isLoading = false }: IdeaInputFormProps) {
  const [idea, setIdea] = useState("")
  const [error, setError] = useState("")
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const isExpanded = idea.length > EXPANDED_THRESHOLD || idea.includes("\n")

  const handleSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault()
    
    if (!idea.trim()) {
      setError("Please enter a startup idea.")
      return
    }
    
    if (idea.length > MAX_CHARS) {
      setError(`Keep it concise! Maximum ${MAX_CHARS} characters.`)
      return
    }

    setError("")
    onSubmit(idea)
  }

  const handleRandomIdea = () => {
    const randomIndex = Math.floor(Math.random() * RANDOM_IDEAS.length)
    setIdea(RANDOM_IDEAS[randomIndex])
    setError("")
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-2xl mx-auto mt-16 relative z-20"
    >
      <form onSubmit={handleSubmit} className="relative">
        <AnimatePresence mode="wait">
          {!isExpanded ? (
            <motion.div
              key="compact"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col sm:flex-row gap-4 bg-muted/30 backdrop-blur-md rounded-3xl p-2 transition-all duration-300 hover:bg-muted/50 focus-within:bg-muted/50 focus-within:ring-2 focus-within:ring-primary/20"
            >
              <div className="relative flex-1 flex items-center">
                <Input
                  type="text"
                  placeholder="What's your vision? (e.g., Uber for dogs)"
                  className="w-full border-0 focus-visible:ring-0 focus-visible:ring-offset-0 px-6 text-lg md:text-xl bg-transparent h-16 font-medium placeholder:text-muted-foreground/60"
                  value={idea}
                  onChange={(e) => {
                    setIdea(e.target.value)
                    if (error) setError("")
                  }}
                  maxLength={MAX_CHARS}
                  disabled={isLoading}
                />
              </div>
              <div className="flex gap-2">
                <Button 
                  type="button" 
                  variant="ghost" 
                  size="icon"
                  className="h-16 w-16 shrink-0 rounded-2xl text-muted-foreground hover:text-foreground transition-colors"
                  onClick={handleRandomIdea}
                  disabled={isLoading}
                  title="Random Idea"
                >
                  <Dices className="h-6 w-6" />
                </Button>
                <Button 
                  type="submit" 
                  size="lg" 
                  className="h-16 rounded-2xl px-8 shrink-0 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base transition-transform active:scale-95"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <motion.div
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                      className="flex items-center gap-2"
                    >
                      <span>Curating...</span>
                    </motion.div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span>Generate</span>
                      <ArrowRight className="h-5 w-5" />
                    </div>
                  )}
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="expanded"
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative bg-muted/30 backdrop-blur-md rounded-3xl p-4 transition-all duration-300 hover:bg-muted/50 focus-within:bg-muted/50 focus-within:ring-2 focus-within:ring-primary/20 flex flex-col"
              style={{ minHeight: "360px" }}
            >
              {/* Scrollable text area container - ChatGPT style */}
              <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-muted scrollbar-track-transparent pr-2 mb-4">
                <textarea
                  ref={textareaRef}
                  placeholder="What's your vision? (e.g., Uber for dogs)"
                  className="w-full border-0 focus-visible:ring-0 focus-visible:ring-offset-0 px-4 py-3 text-sm md:text-base bg-transparent font-medium placeholder:text-muted-foreground/60 resize-none outline-none text-foreground leading-relaxed"
                  value={idea}
                  onChange={(e) => {
                    setIdea(e.target.value)
                    if (error) setError("")
                  }}
                  maxLength={MAX_CHARS}
                  disabled={isLoading}
                  rows={1}
                  style={{ minHeight: "auto" }}
                />
              </div>

              {/* Fixed bottom controls - sticky footer */}
              <div className="flex items-center justify-between mt-auto pt-3 border-t border-border/30">
                <div className="flex items-center gap-3">
                  <Button 
                    type="button" 
                    variant="ghost" 
                    size="icon"
                    className="h-10 w-10 rounded-xl text-muted-foreground hover:text-foreground transition-colors"
                    onClick={handleRandomIdea}
                    disabled={isLoading}
                    title="Random Idea"
                  >
                    <Dices className="h-5 w-5" />
                  </Button>
                  <p className="text-xs text-muted-foreground/60 font-medium">
                    {idea.length}/{MAX_CHARS}
                  </p>
                </div>
                <Button 
                  type="submit" 
                  size="lg" 
                  className="h-12 rounded-2xl px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base transition-transform active:scale-95"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <motion.div
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                      className="flex items-center gap-2"
                    >
                      <span>Curating...</span>
                    </motion.div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span>Generate</span>
                      <ArrowRight className="h-5 w-5" />
                    </div>
                  )}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
      
      <div className="h-8 mt-4 text-center">
        {error && (
          <motion.p 
            initial={{ opacity: 0, y: -10 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="text-sm text-destructive font-medium"
          >
            {error}
          </motion.p>
        )}
      </div>
    </motion.div>
  )
}