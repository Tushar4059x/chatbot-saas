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
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { type Schedule, useStore } from "@/lib/store"
import { Calendar, Check, ChevronRight, Loader2, Users, MessageSquare, Package } from "lucide-react"
import { cn } from "@/lib/utils"
import Image from "next/image"

interface ScheduleModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  schedule?: Schedule | null
}

const steps = [
  { id: 1, name: "Select Product", icon: Package },
  { id: 2, name: "Message", icon: MessageSquare },
  { id: 3, name: "Audience", icon: Users },
  { id: 4, name: "Confirm", icon: Check },
]

export function ScheduleModal({ open, onOpenChange, schedule }: ScheduleModalProps) {
  const { products, addSchedule, updateSchedule } = useStore()
  const [step, setStep] = React.useState(1)
  const [loading, setLoading] = React.useState(false)

  const [formData, setFormData] = React.useState({
    productId: schedule?.productId || "",
    message: schedule?.message || "",
    sendDate: schedule?.sendDate ? new Date(schedule.sendDate).toISOString().slice(0, 16) : "",
    audience: schedule?.audience || "all",
  })

  React.useEffect(() => {
    if (schedule) {
      setFormData({
        productId: schedule.productId,
        message: schedule.message,
        sendDate: new Date(schedule.sendDate).toISOString().slice(0, 16),
        audience: schedule.audience,
      })
    } else {
      setFormData({
        productId: "",
        message: "",
        sendDate: "",
        audience: "all",
      })
    }
    setStep(1)
  }, [schedule, open])

  const selectedProduct = products.find((p) => p.id === formData.productId)

  const getPreviewMessage = () => {
    if (!selectedProduct) return formData.message
    return formData.message
      .replace("{product_name}", selectedProduct.name)
      .replace("{price}", selectedProduct.price.toFixed(2))
  }

  const handleSubmit = async () => {
    if (!selectedProduct) return
    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 500))

    const scheduleData: Schedule = {
      id: schedule?.id || crypto.randomUUID(),
      productId: formData.productId,
      product: selectedProduct,
      message: formData.message,
      sendDate: new Date(formData.sendDate),
      audience: formData.audience as "all" | "recent",
      status: schedule?.status || "pending",
      createdAt: schedule?.createdAt || new Date(),
    }

    if (schedule) {
      updateSchedule(schedule.id, scheduleData)
    } else {
      addSchedule(scheduleData)
    }

    setLoading(false)
    onOpenChange(false)
  }

  const canProceed = () => {
    switch (step) {
      case 1:
        return !!formData.productId
      case 2:
        return !!formData.message && !!formData.sendDate
      case 3:
        return true
      default:
        return false
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] glass border-border/50">
        <DialogHeader>
          <DialogTitle>{schedule ? "Edit Schedule" : "Schedule New Broadcast"}</DialogTitle>
          <DialogDescription>Create a scheduled DM broadcast to your followers.</DialogDescription>
        </DialogHeader>

        <div className="mb-6">
          <nav aria-label="Progress">
            <ol className="flex items-center justify-between">
              {steps.map((s, idx) => (
                <li key={s.id} className="relative flex items-center">
                  <button
                    onClick={() => s.id < step && setStep(s.id)}
                    className={cn(
                      "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      step === s.id
                        ? "bg-primary/20 text-primary"
                        : step > s.id
                          ? "text-primary cursor-pointer hover:bg-primary/10"
                          : "text-muted-foreground",
                    )}
                  >
                    <s.icon className="h-4 w-4" />
                    <span className="hidden sm:inline">{s.name}</span>
                  </button>
                  {idx < steps.length - 1 && <ChevronRight className="mx-2 h-4 w-4 text-muted-foreground" />}
                </li>
              ))}
            </ol>
          </nav>
        </div>

        <div className="min-h-[300px]">
          {step === 1 && (
            <div className="space-y-4">
              <Label>Select a product to promote</Label>
              <div className="grid gap-3 max-h-[250px] overflow-y-auto pr-2">
                {products
                  .filter((p) => p.status === "active")
                  .map((product) => (
                    <button
                      key={product.id}
                      onClick={() => setFormData({ ...formData, productId: product.id })}
                      className={cn(
                        "flex items-center gap-4 rounded-lg border p-4 text-left transition-all",
                        formData.productId === product.id
                          ? "border-primary bg-primary/10"
                          : "border-border/50 hover:border-primary/50",
                      )}
                    >
                      <div className="relative h-12 w-12 overflow-hidden rounded-lg bg-secondary">
                        <Image
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-primary">${product.price.toFixed(2)}</p>
                      </div>
                      {formData.productId === product.id && <Check className="h-5 w-5 text-primary" />}
                    </button>
                  ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="message">Message Template</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Hey! Check out our {product_name} for just ${price}!"
                  rows={4}
                  className="bg-secondary/50 border-border/50 resize-none"
                />
                <p className="text-xs text-muted-foreground">
                  Use {"{product_name}"} and {"{price}"} as variables
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="sendDate">Schedule Date & Time</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="sendDate"
                    type="datetime-local"
                    value={formData.sendDate}
                    onChange={(e) => setFormData({ ...formData, sendDate: e.target.value })}
                    className="flex h-10 w-full rounded-md border border-border/50 bg-secondary/50 px-3 py-2 pl-10 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <Label>Select Target Audience</Label>
              <RadioGroup
                value={formData.audience}
                onValueChange={(value) => setFormData({ ...formData, audience: value })}
                className="space-y-3"
              >
                <label
                  className={cn(
                    "flex items-center gap-4 rounded-lg border p-4 cursor-pointer transition-all",
                    formData.audience === "all"
                      ? "border-primary bg-primary/10"
                      : "border-border/50 hover:border-primary/50",
                  )}
                >
                  <RadioGroupItem value="all" />
                  <div>
                    <p className="font-medium">All Followers</p>
                    <p className="text-sm text-muted-foreground">Send to all your Facebook page followers</p>
                  </div>
                </label>
                <label
                  className={cn(
                    "flex items-center gap-4 rounded-lg border p-4 cursor-pointer transition-all",
                    formData.audience === "recent"
                      ? "border-primary bg-primary/10"
                      : "border-border/50 hover:border-primary/50",
                  )}
                >
                  <RadioGroupItem value="recent" />
                  <div>
                    <p className="font-medium">Recent Engagers</p>
                    <p className="text-sm text-muted-foreground">Send only to users who engaged in the last 30 days</p>
                  </div>
                </label>
              </RadioGroup>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div className="rounded-lg border border-border/50 bg-secondary/30 p-4 space-y-4">
                <h4 className="font-semibold">Review Your Broadcast</h4>

                {selectedProduct && (
                  <div className="flex items-center gap-3">
                    <div className="relative h-10 w-10 overflow-hidden rounded-lg bg-secondary">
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
                )}

                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">Message Preview</p>
                  <p className="rounded-lg bg-background/50 p-3 text-sm">{getPreviewMessage()}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Scheduled For</p>
                    <p className="font-medium">
                      {formData.sendDate ? new Date(formData.sendDate).toLocaleString() : "Not set"}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Audience</p>
                    <p className="font-medium capitalize">
                      {formData.audience === "all" ? "All Followers" : "Recent Engagers"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          {step > 1 && (
            <Button type="button" variant="outline" onClick={() => setStep(step - 1)} className="border-border/50">
              Back
            </Button>
          )}
          {step < 4 ? (
            <Button onClick={() => setStep(step + 1)} disabled={!canProceed()} className="gradient-primary">
              Continue
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={loading} className="gradient-primary">
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Schedule Broadcast
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
