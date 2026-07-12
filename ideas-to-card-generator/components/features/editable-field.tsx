"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Pencil, Check, X, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

interface EditableFieldProps {
  value: string | number
  fieldName: string
  originalIdea: string
  onSave: (newValue: string | number) => void
  multiline?: boolean
  className?: string
  textClassName?: string
}

export function EditableField({
  value,
  fieldName,
  originalIdea,
  onSave,
  multiline = false,
  className,
  textClassName,
}: EditableFieldProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [currentValue, setCurrentValue] = useState<string | number>(value)
  const [isRegenerating, setIsRegenerating] = useState(false)

  const handleSave = () => {
    onSave(currentValue)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setCurrentValue(value)
    setIsEditing(false)
  }

  const handleRegenerate = async () => {
    setIsRegenerating(true)
    try {
      const response = await fetch("/api/regenerate-field", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ idea: originalIdea, field: fieldName }),
      })

      if (!response.ok) {
        throw new Error("Failed to regenerate")
      }

      const data = await response.json()
      if (data.value !== undefined) {
        setCurrentValue(data.value)
        onSave(data.value)
      }
    } catch (error) {
      console.error("Error regenerating field:", error)
      // Revert on error
      setCurrentValue(value)
    } finally {
      setIsRegenerating(false)
    }
  }

  return (
    <AnimatePresence mode="wait">
      {isEditing ? (
        <motion.div
          key="editing"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className={cn("relative w-full", className)}
        >
          {multiline ? (
            <Textarea
              value={currentValue}
              onChange={(e) => setCurrentValue(e.target.value)}
              className={cn(
                "min-h-25 w-full resize-none bg-linear-to-br from-primary/5 to-transparent backdrop-blur-sm border border-primary/20 focus-visible:ring-1 focus-visible:ring-primary/40 focus-visible:border-primary/40 transition-all duration-200 rounded-2xl text-base",
                textClassName
              )}
              autoFocus
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleSave()
                if (e.key === "Escape") handleCancel()
              }}
            />
          ) : (
            <Input
              type={typeof value === "number" ? "number" : "text"}
              value={currentValue}
              onChange={(e) =>
                setCurrentValue(
                  typeof value === "number" ? Number(e.target.value) : e.target.value
                )
              }
              className={cn(
                "h-auto py-3 px-4 w-full text-base bg-linear-to-br from-primary/5 to-transparent backdrop-blur-sm border border-primary/20 focus-visible:ring-1 focus-visible:ring-primary/40 focus-visible:border-primary/40 transition-all duration-200 rounded-xl",
                textClassName
              )}
              autoFocus
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSave()
                if (e.key === "Escape") handleCancel()
              }}
            />
          )}
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.2, delay: 0.1 }}
            className="absolute -bottom-12 right-0 flex gap-2 bg-background/95 backdrop-blur-md p-2 rounded-xl border border-primary/10 shadow-lg z-50"
          >
            <Button
              size="icon"
              variant="ghost"
              onClick={handleCancel}
              className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors duration-200 rounded-lg"
            >
              <X className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={handleSave}
              className="h-8 w-8 text-primary hover:bg-primary/10 transition-colors duration-200 rounded-lg"
            >
              <Check className="h-4 w-4" />
            </Button>
          </motion.div>
        </motion.div>
      ) : (
        <motion.div
          key="static"
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 4 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className={cn("relative group w-full", className)}
        >
          <motion.div
            className={cn(
              "transition-colors duration-300 rounded-xl group-hover:bg-primary/5 cursor-pointer px-2 -mx-2 py-1 -my-1",
              textClassName
            )}
            onClick={() => setIsEditing(true)}
            whileHover={{ backgroundColor: "var(--primary-hover-bg)" }}
          >
            {value}
          </motion.div>

          {/* Underline animation on hover */}
          <motion.div
            className="absolute -bottom-1 left-0 h-0.5 bg-linear-to-r from-primary/40 to-primary/0 rounded-full"
            initial={{ width: 0 }}
            whileHover={{ width: "100%" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          />

          {/* Action buttons - edit and regenerate */}
          <motion.div
            className="absolute -top-4 -right-2 flex gap-1.5 bg-background/90 backdrop-blur-md border border-primary/10 rounded-full p-1.5 shadow-lg z-10"
            initial={{ opacity: 0, scale: 0.9, y: -4 }}
            whileHover={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="icon"
                variant="ghost"
                className="h-7 w-7 rounded-full hover:bg-primary/10 hover:text-primary transition-colors duration-200"
                onClick={(e) => {
                  e.stopPropagation()
                  setIsEditing(true)
                }}
                title="Edit"
              >
                <Pencil className="h-3.5 w-3.5" />
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="icon"
                variant="ghost"
                className="h-7 w-7 rounded-full hover:bg-primary/10 hover:text-primary transition-colors duration-200"
                onClick={(e) => {
                  e.stopPropagation()
                  handleRegenerate()
                }}
                disabled={isRegenerating}
                title="Regenerate"
              >
                <motion.div
                  animate={isRegenerating ? { rotate: 360 } : { rotate: 0 }}
                  transition={
                    isRegenerating
                      ? { duration: 1, repeat: Infinity, ease: "linear" }
                      : { duration: 0.3 }
                  }
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                </motion.div>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}