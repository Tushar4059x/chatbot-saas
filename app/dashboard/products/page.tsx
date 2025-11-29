"use client"

import { useState } from "react"
import { DataTable } from "@/components/data-table"
import { ProductModal } from "@/components/product-modal"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useStore, type Product } from "@/lib/store"
import { Plus, Edit, Trash2 } from "lucide-react"
import Image from "next/image"
import { toast } from "sonner"

export default function ProductsPage() {
  const { products, deleteProduct } = useStore()
  const [productModalOpen, setProductModalOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const handleEdit = (product: Product) => {
    setSelectedProduct(product)
    setProductModalOpen(true)
  }

  const handleDelete = (product: Product) => {
    deleteProduct(product.id)
    toast.success(`${product.name} has been deleted`)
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

  const columns = [
    {
      key: "id",
      header: "ID",
      cell: (product: Product) => (
        <span className="font-mono text-xs text-muted-foreground">#{product.id.slice(0, 4)}</span>
      ),
    },
    {
      key: "image",
      header: "Image",
      cell: (product: Product) => (
        <div className="relative h-12 w-12 overflow-hidden rounded-lg bg-secondary">
          <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
        </div>
      ),
    },
    {
      key: "name",
      header: "Name",
      cell: (product: Product) => (
        <div>
          <p className="font-medium">{product.name}</p>
          <p className="text-xs text-muted-foreground line-clamp-1">{product.description}</p>
        </div>
      ),
      sortable: true,
    },
    {
      key: "price",
      header: "Price",
      cell: (product: Product) => <span className="font-semibold text-primary">${product.price.toFixed(2)}</span>,
      sortable: true,
    },
    {
      key: "status",
      header: "Status",
      cell: (product: Product) => (
        <Badge className={statusColors[product.status]}>
          {product.status.charAt(0).toUpperCase() + product.status.slice(1)}
        </Badge>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      cell: (product: Product) => (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e.stopPropagation()
              handleEdit(product)
            }}
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-destructive hover:text-destructive"
            onClick={(e) => {
              e.stopPropagation()
              handleDelete(product)
            }}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Products</h1>
          <p className="text-muted-foreground">Manage your product listings for DM campaigns</p>
        </div>
      </div>

      <DataTable
        data={products}
        columns={columns}
        searchable
        searchPlaceholder="Search products..."
        searchKey="name"
        filterKey="status"
        filterOptions={[
          { value: "draft", label: "Draft" },
          { value: "active", label: "Active" },
          { value: "scheduled", label: "Scheduled" },
        ]}
        filterPlaceholder="Filter by status"
        pageSize={10}
      />

      {/* FAB for mobile */}
      <Button
        onClick={handleNewProduct}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full gradient-primary shadow-lg hover:shadow-xl sm:hidden"
        size="icon"
      >
        <Plus className="h-6 w-6" />
      </Button>

      {/* Desktop button */}
      <Button onClick={handleNewProduct} className="hidden gradient-primary sm:inline-flex">
        <Plus className="mr-2 h-4 w-4" />
        Add New Product
      </Button>

      <ProductModal open={productModalOpen} onOpenChange={setProductModalOpen} product={selectedProduct} />
    </div>
  )
}
