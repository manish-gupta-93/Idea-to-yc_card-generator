"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Flame, TrendingUp, HelpCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

interface RoastSectionProps {
  idea: string
}

type ReactionType = "roast" | "investor" | "yc"

export function RoastSection({ idea }: RoastSectionProps) {
  const [isLoading, setIsLoading] = useState<ReactionType | null>(null)
  const [reaction, setReaction] = useState<{ type: ReactionType; text: string } | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleReaction = async (type: ReactionType) => {
    setIsLoading(type)
    setError(null)
    
    try {
      const response = await fetch("/api/roast", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ idea, type }),
      })

      if (!response.ok) {
        throw new Error("Failed to generate reaction")
      }

      const data = await response.json()
      setReaction({ type, text: data.reaction })
    } catch (err) {
      console.error("Error generating reaction:", err)
      setError("Failed to get reaction. The VC is busy playing golf.")
    } finally {
      setIsLoading(null)
    }
  }

  return (
    <div className="w-full max-w-3xl mx-auto mt-16 space-y-8">
      <div className="flex flex-col items-center space-y-4">
        <h3 className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">Reality Check</h3>
        <div className="flex flex-wrap justify-center gap-4">
          <Button
            variant="outline"
            onClick={() => handleReaction("roast")}
            disabled={isLoading !== null}
            className="group relative px-6 py-6 rounded-2xl border-orange-500/20 bg-orange-500/5 hover:bg-orange-500/10 hover:border-orange-500/40 transition-all duration-300"
          >
            <Flame className="h-5 w-5 text-orange-500 group-hover:animate-bounce" />
            <span className="font-bold text-orange-600 dark:text-orange-400">
              {isLoading === "roast" ? "Roasting..." : "Roast Me"}
            </span>
          </Button>
          <Button
            variant="outline"
            onClick={() => handleReaction("investor")}
            disabled={isLoading !== null}
            className="group relative px-6 py-6 rounded-2xl border-blue-500/20 bg-blue-500/5 hover:bg-blue-500/10 hover:border-blue-500/40 transition-all duration-300"
          >
            <TrendingUp className="h-5 w-5 text-blue-500 group-hover:scale-110 transition-transform" />
            <span className="font-bold text-blue-600 dark:text-blue-400">
              {isLoading === "investor" ? "Pitching..." : "VC Vibe"}
            </span>
          </Button>
          <Button
            variant="outline"
            onClick={() => handleReaction("yc")}
            disabled={isLoading !== null}
            className="group relative px-6 py-6 rounded-2xl border-orange-600/20 bg-orange-600/5 hover:bg-orange-600/10 hover:border-orange-600/40 transition-all duration-300"
          >
            <HelpCircle className="h-5 w-5 text-orange-600 group-hover:rotate-12 transition-transform" />
            <span className="font-bold text-orange-700 dark:text-orange-500">
              {isLoading === "yc" ? "YC Interview..." : "YC Verdict"}
            </span>
          </Button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="text-center p-4 rounded-xl bg-destructive/10 text-destructive text-sm font-bold"
          >
            {error}
          </motion.div>
        )}

        {reaction && !error && (
          <motion.div
            key={reaction.type}
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="relative"
          >
            <div className={`absolute -inset-1 rounded-[2.5rem] blur opacity-20 ${
              reaction.type === "roast" ? "bg-orange-500" :
              reaction.type === "investor" ? "bg-blue-500" :
              "bg-orange-600"
            }`}></div>
            <Card className={`relative overflow-hidden border-2 rounded-[2rem] ${
              reaction.type === "roast" ? "border-orange-500/30 bg-orange-500/3" :
              reaction.type === "investor" ? "border-blue-500/30 bg-blue-500/3" :
              "border-orange-600/30 bg-orange-600/3"
            } backdrop-blur-md`}>
              <CardContent className="p-10">
                <p className="text-xl md:text-2xl font-bold italic text-center leading-relaxed text-foreground/90">
                  <span className="text-4xl text-primary/20 mr-2">&ldquo;</span>
                  {reaction.text}
                  <span className="text-4xl text-primary/20 ml-2">&rdquo;</span>
                </p>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}