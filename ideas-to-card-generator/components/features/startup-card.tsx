"use client"

import { useState } from "react"
import { motion, type Variants } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { EditableField } from "@/components/features/editable-field"
import { ExportControls } from "@/components/features/export-controls"

export interface StartupCardData {
  name: string
  tagline: string
  problem: string
  solution: string
  target_audience: string
  category: string
  tam_joke: string
  competitor_count: number
  founder_vibe_score: number
  launch_status: string
  one_liner: string
}

interface StartupCardProps {
  initialData: StartupCardData
  originalIdea: string
  onUpdate?: (updatedData: StartupCardData) => void
}

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
}

export function StartupCard({ initialData, originalIdea, onUpdate }: StartupCardProps) {
  const [data, setData] = useState<StartupCardData>(initialData)
  const [isExporting, setIsExporting] = useState(false)

  const handleUpdate = (field: keyof StartupCardData, value: string | number) => {
    setData((prev) => {
      const updated = { ...prev, [field]: value }
      if (onUpdate) {
        onUpdate(updated)
      }
      return updated
    })
  }

  return (
    <div className="w-full flex flex-col items-center">
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="w-full max-w-3xl mx-auto mt-12 relative"
      id="startup-card-export"
    >
      <Card className="overflow-hidden rounded-3xl border-0 bg-card/80 backdrop-blur-2xl shadow-xl ring-1 ring-border/50 relative group transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
        {/* Decorative Background Elements - Softened */}
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none transition-colors duration-700"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-secondary/10 rounded-full blur-3xl pointer-events-none transition-colors duration-700"></div>
        
        <CardHeader className="text-center space-y-8 pb-10 pt-16 px-8 md:px-16">
          <motion.div variants={item} className="flex justify-center gap-4 flex-wrap">
            <Badge variant="secondary" className="px-5 py-2 h-auto text-xs font-semibold uppercase tracking-widest bg-primary/10 text-primary border-0 rounded-full">
              <EditableField
                value={data.category}
                fieldName="category"
                originalIdea={originalIdea}
                onSave={(val) => handleUpdate("category", val)}
                className="w-auto min-w-15"
              />
            </Badge>
            <Badge variant="outline" className="px-5 py-2 h-auto text-xs font-semibold uppercase tracking-widest text-muted-foreground border-border rounded-full">
              <EditableField
                value={data.launch_status}
                fieldName="launch_status"
                originalIdea={originalIdea}
                onSave={(val) => handleUpdate("launch_status", val)}
                className="w-auto min-w-20"
              />
            </Badge>
          </motion.div>
          
          <motion.div variants={item} className="space-y-6">
            <CardTitle className="text-5xl md:text-7xl font-bold tracking-tight text-foreground flex justify-center">
              <div className="w-full max-w-3xl leading-[1.1]">
                <EditableField
                  value={data.name}
                  fieldName="name"
                  originalIdea={originalIdea}
                  onSave={(val) => handleUpdate("name", val)}
                  className="text-center"
                />
              </div>
            </CardTitle>
            <div className="max-w-2xl mx-auto">
              <CardDescription className="text-xl md:text-2xl font-medium text-muted-foreground leading-relaxed">
                <EditableField
                  value={data.tagline}
                  fieldName="tagline"
                  originalIdea={originalIdea}
                  onSave={(val) => handleUpdate("tagline", val)}
                  multiline
                />
              </CardDescription>
            </div>
          </motion.div>
        </CardHeader>

        <Separator className="opacity-30 mx-12 w-auto" />

        <CardContent className="grid md:grid-cols-2 gap-12 pt-12 pb-12 px-8 md:px-16">
          <motion.div variants={item} className="space-y-5">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-widest flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-destructive/60"></span>
              The Problem
            </h3>
            <div className="text-lg font-medium leading-relaxed text-foreground/90">
              <EditableField
                value={data.problem}
                fieldName="problem"
                originalIdea={originalIdea}
                onSave={(val) => handleUpdate("problem", val)}
                multiline
              />
            </div>
          </motion.div>

          <motion.div variants={item} className="space-y-5">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-widest flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-primary/60"></span>
              The Solution
            </h3>
            <div className="text-lg font-medium leading-relaxed text-foreground/90">
              <EditableField
                value={data.solution}
                fieldName="solution"
                originalIdea={originalIdea}
                onSave={(val) => handleUpdate("solution", val)}
                multiline
              />
            </div>
          </motion.div>

          <motion.div variants={item} className="space-y-3">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Target Audience</h3>
            <div className="text-base font-medium text-foreground/80">
              <EditableField
                value={data.target_audience}
                fieldName="target_audience"
                originalIdea={originalIdea}
                onSave={(val) => handleUpdate("target_audience", val)}
                multiline
              />
            </div>
          </motion.div>

          <motion.div variants={item} className="space-y-3">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Market Sentiment</h3>
            <div className="text-base font-medium text-primary/90">
              <EditableField
                value={data.tam_joke}
                fieldName="tam_joke"
                originalIdea={originalIdea}
                onSave={(val) => handleUpdate("tam_joke", val)}
                multiline
              />
            </div>
          </motion.div>
        </CardContent>

        <Separator className="opacity-30 mx-12 w-auto" />

        <CardFooter className="bg-muted/10 grid grid-cols-2 md:grid-cols-4 gap-8 p-10 md:p-12 text-center rounded-b-3xl">
          <motion.div variants={item} className="space-y-3">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Competitors</p>
            <div className="text-4xl font-bold text-foreground">
              <EditableField
                value={data.competitor_count}
                fieldName="competitor_count"
                originalIdea={originalIdea}
                onSave={(val) => handleUpdate("competitor_count", val)}
              />
            </div>
          </motion.div>
          
          <motion.div variants={item} className="space-y-3">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Founder Vibe</p>
            <div className="text-4xl font-bold flex items-center justify-center text-primary">
              <EditableField
                value={data.founder_vibe_score}
                fieldName="founder_vibe_score"
                originalIdea={originalIdea}
                onSave={(val) => handleUpdate("founder_vibe_score", val)}
              />
              <span className="text-2xl opacity-60 ml-1">%</span>
            </div>
          </motion.div>
          
          <motion.div variants={item} className="col-span-2 md:col-span-2 space-y-4 flex flex-col justify-center px-6">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Shareable One-Liner</p>
            <div className="text-lg font-medium italic relative text-foreground/80 leading-relaxed">
              <span className="text-primary/30 text-3xl absolute -left-6 -top-2">&ldquo;</span>
              <EditableField
                value={data.one_liner}
                fieldName="one_liner"
                originalIdea={originalIdea}
                onSave={(val) => handleUpdate("one_liner", val)}
                multiline
              />
              <span className="text-primary/30 text-3xl absolute -right-6 -bottom-4">&rdquo;</span>
            </div>
          </motion.div>
        </CardFooter>

        {isExporting && (
          <div className="absolute bottom-4 right-6 text-sm font-medium text-muted-foreground/50 z-10">
            StartupCard.io
          </div>
        )}
      </Card>
    </motion.div>
    
    <ExportControls 
      targetId="startup-card-export" 
      data={data} 
      originalIdea={originalIdea}
      onExportStart={() => setIsExporting(true)}
      onExportEnd={() => setIsExporting(false)}
    />
    </div>
  )
}