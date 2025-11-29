"use client"

import { useState } from "react"
import { StatsCard } from "@/components/stats-card"
import { ProductModal } from "@/components/product-modal"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useStore, type Product } from "@/lib/store"
import { Package, CalendarClock, MessageSquare, TrendingUp, Plus, Edit, Trash2 } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function DashboardPage() {
  const { products, schedules } = useStore()
  const [productModalOpen, setProductModalOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const activeProducts = products.filter((p) => p.status === "active").length
  const scheduledCount = schedules.filter((s) => s.status === "pending").length
  const messagesToday = 89

  const handleEditProduct = (product: Product) => {
    setSelectedProduct(product)
    setProductModalOpen(true)
  }

  const handleNewProduct = () => {
    setSelectedProduct(null)
    setProductModalOpen(true)
  }

  const statusColors = {
    draft: "bg-muted text-muted-foreground",
    active: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    scheduled: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here&apos;s what&apos;s happening with your campaigns.</p>
        </div>
        <Button onClick={handleNewProduct} className="gradient-primary">
          <Plus className="mr-2 h-4 w-4" />
          New Product
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Products"
          value={products.length}
          change={12}
          changeLabel="from last month"
          icon={Package}
        />
        <StatsCard
          title="Scheduled"
          value={scheduledCount}
          change={5}
          changeLabel="from last week"
          icon={CalendarClock}
        />
        <StatsCard
          title="Messages Today"
          value={messagesToday}
          change={23}
          changeLabel="from yesterday"
          icon={MessageSquare}
        />
        <StatsCard title="Engagement Rate" value="4.2%" change={8} changeLabel="from last week" icon={TrendingUp} />
      </div>

      {/* Recent Products */}
      <Card className="glass border-border/50">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Products</CardTitle>
            <CardDescription>Your latest product listings</CardDescription>
          </div>
          <Button variant="outline" size="sm" asChild className="border-border/50 bg-transparent">
            <Link href="/dashboard/products">View All</Link>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/50 text-left text-sm text-muted-foreground">
                  <th className="pb-3 font-medium">Product</th>
                  <th className="pb-3 font-medium">Price</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.slice(0, 5).map((product) => (
                  <tr key={product.id} className="border-b border-border/50 last:border-0">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative h-10 w-10 overflow-hidden rounded-lg bg-secondary">
                          <Image
                            src={product.image || "/placeholder.svg"}
                            alt={product.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <span className="font-medium">{product.name}</span>
                      </div>
                    </td>
                    <td className="py-4 text-primary font-semibold">${product.price.toFixed(2)}</td>
                    <td className="py-4">
                      <Badge className={statusColors[product.status]}>
                        {product.status.charAt(0).toUpperCase() + product.status.slice(1)}
                      </Badge>
                    </td>
                    <td className="py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon" onClick={() => handleEditProduct(product)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card
          className="glass border-border/50 cursor-pointer transition-all hover:border-primary/50 hover:glow"
          asChild
        >
          <Link href="/dashboard/schedule">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-xl gradient-primary p-3">
                <CalendarClock className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold">Schedule Broadcast</h3>
                <p className="text-sm text-muted-foreground">Create a new scheduled message</p>
              </div>
            </CardContent>
          </Link>
        </Card>
        <Card
          className="glass border-border/50 cursor-pointer transition-all hover:border-primary/50 hover:glow"
          asChild
        >
          <Link href="/dashboard/analytics">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-xl gradient-primary p-3">
                <TrendingUp className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold">View Analytics</h3>
                <p className="text-sm text-muted-foreground">Check your campaign performance</p>
              </div>
            </CardContent>
          </Link>
        </Card>
        <Card
          className="glass border-border/50 cursor-pointer transition-all hover:border-primary/50 hover:glow"
          asChild
        >
          <Link href="/dashboard/settings">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-xl gradient-primary p-3">
                <MessageSquare className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold">AI Settings</h3>
                <p className="text-sm text-muted-foreground">Configure AI response tone</p>
              </div>
            </CardContent>
          </Link>
        </Card>
      </div>

      <ProductModal open={productModalOpen} onOpenChange={setProductModalOpen} product={selectedProduct} />
    </div>
  )
}
