"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useStore, type Schedule } from "@/lib/store"
import { Calendar, Eye, Send, Check } from "lucide-react"
import Image from "next/image"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

export default function SchedulePage() {
  const { products, addSchedule } = useStore()
  const [previewOpen, setPreviewOpen] = useState(false)
  const activeProducts = products.filter((p) => p.status === "active")

  const [formData, setFormData] = useState({
    productId: "",
    message: "",
    sendDate: "",
    audience: "all",
  })

  const selectedProduct = products.find((p) => p.id === formData.productId)

  const getPreviewMessage = () => {
    if (!selectedProduct) return formData.message
    return formData.message
      .replace("{product_name}", selectedProduct.name)
      .replace("{price}", selectedProduct.price.toFixed(2))
  }

  const handleSubmit = () => {
    if (!selectedProduct || !formData.message || !formData.sendDate) {
      toast.error("Please fill in all required fields")
      return
    }

    const schedule: Schedule = {
      id: crypto.randomUUID(),
      productId: formData.productId,
      product: selectedProduct,
      message: formData.message,
      sendDate: new Date(formData.sendDate),
      audience: formData.audience as "all" | "recent",
      status: "pending",
      createdAt: new Date(),
    }

    addSchedule(schedule)
    toast.success("Broadcast scheduled successfully!")

    setFormData({
      productId: "",
      message: "",
      sendDate: "",
      audience: "all",
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Schedule Broadcast</h1>
        <p className="text-muted-foreground">Create a new scheduled DM campaign for your followers</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="glass border-border/50">
          <CardHeader>
            <CardTitle>Campaign Details</CardTitle>
            <CardDescription>Configure your broadcast settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Product Selector */}
            <div className="space-y-2">
              <Label>Select Product</Label>
              <Select
                value={formData.productId}
                onValueChange={(value) => setFormData({ ...formData, productId: value })}
              >
                <SelectTrigger className="bg-secondary/50 border-border/50">
                  <SelectValue placeholder="Choose a product to promote" />
                </SelectTrigger>
                <SelectContent>
                  {activeProducts.map((product) => (
                    <SelectItem key={product.id} value={product.id}>
                      <div className="flex items-center gap-2">
                        <span>{product.name}</span>
                        <span className="text-muted-foreground">- ${product.price.toFixed(2)}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Message Editor */}
            <div className="space-y-2">
              <Label>Message Template</Label>
              <Textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Hey! Check out our {product_name} for just ${price}! Limited time offer 🔥"
                rows={5}
                className="bg-secondary/50 border-border/50 resize-none"
              />
              <p className="text-xs text-muted-foreground">
                Available variables: {"{product_name}"}, {"{price}"}
              </p>
            </div>

            {/* Date/Time Picker */}
            <div className="space-y-2">
              <Label>Schedule Date & Time</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="datetime-local"
                  value={formData.sendDate}
                  onChange={(e) => setFormData({ ...formData, sendDate: e.target.value })}
                  className="flex h-10 w-full rounded-md border border-border/50 bg-secondary/50 px-3 py-2 pl-10 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                />
              </div>
            </div>

            {/* Audience Selector */}
            <div className="space-y-3">
              <Label>Target Audience</Label>
              <RadioGroup
                value={formData.audience}
                onValueChange={(value) => setFormData({ ...formData, audience: value })}
                className="space-y-2"
              >
                <label
                  className={cn(
                    "flex items-center gap-3 rounded-lg border p-3 cursor-pointer transition-all",
                    formData.audience === "all"
                      ? "border-primary bg-primary/10"
                      : "border-border/50 hover:border-primary/50",
                  )}
                >
                  <RadioGroupItem value="all" />
                  <div>
                    <p className="font-medium">All Followers</p>
                    <p className="text-xs text-muted-foreground">Send to everyone following your page</p>
                  </div>
                </label>
                <label
                  className={cn(
                    "flex items-center gap-3 rounded-lg border p-3 cursor-pointer transition-all",
                    formData.audience === "recent"
                      ? "border-primary bg-primary/10"
                      : "border-border/50 hover:border-primary/50",
                  )}
                >
                  <RadioGroupItem value="recent" />
                  <div>
                    <p className="font-medium">Recent Engagers</p>
                    <p className="text-xs text-muted-foreground">Only users active in the last 30 days</p>
                  </div>
                </label>
              </RadioGroup>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                variant="outline"
                onClick={() => setPreviewOpen(true)}
                disabled={!formData.message}
                className="flex-1 border-border/50"
              >
                <Eye className="mr-2 h-4 w-4" />
                Preview Message
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={!formData.productId || !formData.message || !formData.sendDate}
                className="flex-1 gradient-primary"
              >
                <Send className="mr-2 h-4 w-4" />
                Schedule Broadcast
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Preview Card */}
        <Card className="glass border-border/50">
          <CardHeader>
            <CardTitle>Live Preview</CardTitle>
            <CardDescription>See how your message will appear</CardDescription>
          </CardHeader>
          <CardContent>
            {selectedProduct ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3 rounded-lg border border-border/50 bg-secondary/30 p-3">
                  <div className="relative h-12 w-12 overflow-hidden rounded-lg bg-secondary">
                    <Image
                      src={selectedProduct.image || "/placeholder.svg"}
                      alt={selectedProduct.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-medium">{selectedProduct.name}</p>
                    <p className="text-sm text-primary">${selectedProduct.price.toFixed(2)}</p>
                  </div>
                </div>

                <div className="rounded-lg border border-border/50 bg-background/50 p-4">
                  <p className="text-sm leading-relaxed">
                    {getPreviewMessage() || (
                      <span className="text-muted-foreground italic">Your message preview will appear here...</span>
                    )}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="rounded-lg border border-border/50 bg-secondary/30 p-3">
                    <p className="text-muted-foreground">Scheduled For</p>
                    <p className="font-medium">
                      {formData.sendDate ? new Date(formData.sendDate).toLocaleString() : "Not set"}
                    </p>
                  </div>
                  <div className="rounded-lg border border-border/50 bg-secondary/30 p-3">
                    <p className="text-muted-foreground">Audience</p>
                    <p className="font-medium capitalize">
                      {formData.audience === "all" ? "All Followers" : "Recent Engagers"}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex h-[300px] items-center justify-center rounded-lg border border-dashed border-border/50">
                <p className="text-muted-foreground">Select a product to see preview</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Preview Dialog */}
      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="glass border-border/50">
          <DialogHeader>
            <DialogTitle>Message Preview</DialogTitle>
            <DialogDescription>This is how your message will look to recipients</DialogDescription>
          </DialogHeader>
          <div className="rounded-lg bg-secondary/50 p-4">
            <div className="mb-3 flex items-center gap-2">
              <div className="h-8 w-8 rounded-full gradient-primary flex items-center justify-center">
                <span className="text-xs font-bold text-primary-foreground">M</span>
              </div>
              <span className="font-medium">MetaAI Messenger</span>
            </div>
            <p className="text-sm leading-relaxed">{getPreviewMessage()}</p>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Check className="h-4 w-4 text-emerald-500" />
            Ready to send
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
