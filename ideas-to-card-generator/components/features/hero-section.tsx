"use client"

import { motion } from "framer-motion"
import { IdeaInputForm } from "./idea-input-form"

interface HeroSectionProps {
  onGenerate: (idea: string) => void
  isGenerating?: boolean
}

export function HeroSection({ onGenerate, isGenerating = false }: HeroSectionProps) {
  return (
    <section className="relative w-full min-h-[calc(100dvh-6rem)] flex flex-col items-center justify-center text-center px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-3xl mx-auto space-y-8 relative z-10"
      >
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="inline-flex items-center text-sm font-medium tracking-wide text-muted-foreground"
        >
          StartupCard.io v2.0
        </motion.div>
        
        <div className="space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground leading-[1.1]">
            Turn your idea into a <br className="hidden sm:block" />
            <span className="text-primary">
              viral startup card.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto font-medium leading-relaxed">
            Instant AI-powered startup identities. Enter your idea, get a shareable card with a name, tagline, and founder vibe score.
          </p>
        </div>
      </motion.div>

      <IdeaInputForm onSubmit={onGenerate} isLoading={isGenerating} />
      
      {/* Decorative elements - Minimalist */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-[100px] -z-10 pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-secondary/10 rounded-full blur-[100px] -z-10 pointer-events-none"></div>
    </section>
  )
}