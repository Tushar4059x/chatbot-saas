"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Product } from "@/lib/store"
import Image from "next/image"
import { cn } from "@/lib/utils"

interface ProductCardProps {
  product: Product
  onClick?: () => void
  className?: string
}

export function ProductCard({ product, onClick, className }: ProductCardProps) {
  const statusVariant = {
    draft: "secondary",
    active: "default",
    scheduled: "outline",
  } as const

  const statusColors = {
    draft: "bg-muted text-muted-foreground",
    active: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    scheduled: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  }

  return (
    <Card
      className={cn(
        "glass border-border/50 cursor-pointer transition-all hover:border-primary/50 hover:glow",
        className,
      )}
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-secondary">
            <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold truncate">{product.name}</h3>
            <p className="text-lg font-bold text-primary">${product.price.toFixed(2)}</p>
          </div>
          <Badge className={cn("shrink-0", statusColors[product.status])}>
            {product.status.charAt(0).toUpperCase() + product.status.slice(1)}
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}
