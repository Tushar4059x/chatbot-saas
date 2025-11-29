"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface FacebookButtonProps {
  loading?: boolean
  onClick?: () => void
  children?: React.ReactNode
  className?: string
  size?: "default" | "sm" | "lg"
}

export function FacebookButton({
  loading,
  onClick,
  children = "Connect Facebook Account",
  className,
  size = "lg",
}: FacebookButtonProps) {
  return (
    <Button
      onClick={onClick}
      disabled={loading}
      size={size}
      className={cn(
        "gradient-facebook text-white font-semibold shadow-lg hover:shadow-xl transition-all hover:opacity-90",
        className,
      )}
    >
      {loading ? (
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
      ) : (
        <svg className="mr-2 h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      )}
      {loading ? "Connecting..." : children}
    </Button>
  )
}
