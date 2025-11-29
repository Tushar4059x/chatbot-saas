"use client"

import * as React from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { type Product, useStore } from "@/lib/store"
import { ImagePlus, Loader2 } from "lucide-react"
import Image from "next/image"

interface ProductModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  product?: Product | null
}

export function ProductModal({ open, onOpenChange, product }: ProductModalProps) {
  const { addProduct, updateProduct } = useStore()
  const [loading, setLoading] = React.useState(false)
  const [imagePreview, setImagePreview] = React.useState<string>(product?.image || "")

  const [formData, setFormData] = React.useState({
    name: product?.name || "",
    price: product?.price?.toString() || "",
    description: product?.description || "",
    productUrl: product?.productUrl || "",
    status: product?.status || "draft",
  })

  React.useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        price: product.price.toString(),
        description: product.description,
        productUrl: product.productUrl,
        status: product.status,
      })
      setImagePreview(product.image)
    } else {
      setFormData({
        name: "",
        price: "",
        description: "",
        productUrl: "",
        status: "draft",
      })
      setImagePreview("")
    }
  }, [product, open])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 500))

    const productData: Product = {
      id: product?.id || crypto.randomUUID(),
      name: formData.name,
      price: Number.parseFloat(formData.price),
      description: formData.description,
      image: imagePreview || `/placeholder.svg?height=100&width=100&query=${encodeURIComponent(formData.name)}`,
      productUrl: formData.productUrl,
      status: formData.status as Product["status"],
      createdAt: product?.createdAt || new Date(),
    }

    if (product) {
      updateProduct(product.id, productData)
    } else {
      addProduct(productData)
    }

    setLoading(false)
    onOpenChange(false)
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] glass border-border/50">
        <DialogHeader>
          <DialogTitle>{product ? "Edit Product" : "Add New Product"}</DialogTitle>
          <DialogDescription>
            {product ? "Update your product details below." : "Fill in the details for your new product."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>Product Image</Label>
            <div className="flex items-center gap-4">
              <div className="relative h-24 w-24 overflow-hidden rounded-lg border-2 border-dashed border-border/50 bg-secondary/50">
                {imagePreview ? (
                  <Image src={imagePreview || "/placeholder.svg"} alt="Preview" fill className="object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <ImagePlus className="h-8 w-8 text-muted-foreground" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="cursor-pointer bg-secondary/50 border-border/50"
                />
                <p className="mt-1 text-xs text-muted-foreground">PNG, JPG or GIF up to 5MB</p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Product Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter product name"
                required
                className="bg-secondary/50 border-border/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">Price ($)</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="0.00"
                required
                className="bg-secondary/50 border-border/50"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Enter product description"
              rows={3}
              className="bg-secondary/50 border-border/50 resize-none"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="productUrl">Product URL</Label>
            <Input
              id="productUrl"
              type="url"
              value={formData.productUrl}
              onChange={(e) => setFormData({ ...formData, productUrl: e.target.value })}
              placeholder="https://example.com/product"
              className="bg-secondary/50 border-border/50"
            />
          </div>

          <div className="flex items-center justify-between rounded-lg border border-border/50 bg-secondary/30 p-4">
            <div className="space-y-0.5">
              <Label htmlFor="status">Active Status</Label>
              <p className="text-sm text-muted-foreground">Make this product available for scheduling</p>
            </div>
            <Switch
              id="status"
              checked={formData.status === "active"}
              onCheckedChange={(checked) =>
                setFormData({
                  ...formData,
                  status: checked ? "active" : "draft",
                })
              }
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="border-border/50">
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="gradient-primary">
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {product ? "Update Product" : "Add Product"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
