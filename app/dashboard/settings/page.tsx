"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { FacebookButton } from "@/components/facebook-button"
import { useStore } from "@/lib/store"
import { Check, ImagePlus } from "lucide-react"
import Image from "next/image"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

const aiTones = [
  {
    id: "friendly",
    name: "Friendly",
    description: "Casual and approachable tone",
    example: "Hey! 👋 Just wanted to share this awesome deal with you!",
  },
  {
    id: "professional",
    name: "Professional",
    description: "Formal and business-like tone",
    example: "Good day. We're pleased to present our latest offering to you.",
  },
  {
    id: "sales",
    name: "Sales",
    description: "Persuasive and action-oriented tone",
    example: "Don't miss out! This exclusive offer ends soon - grab yours now!",
  },
]

const plans = [
  { name: "Free", price: "$0/mo", current: false },
  { name: "Pro", price: "$49/mo", current: true },
  { name: "Enterprise", price: "$199/mo", current: false },
]

export default function SettingsPage() {
  const { user } = useStore()
  const [loading, setLoading] = useState(false)
  const [aiTone, setAiTone] = useState("friendly")
  const [businessInfo, setBusinessInfo] = useState({
    name: "My Business",
    logo: "",
  })

  const handleReconnect = async () => {
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setLoading(false)
    toast.success("Facebook account reconnected successfully")
  }

  const handleSaveSettings = () => {
    toast.success("Settings saved successfully")
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your account and preferences</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Facebook Connection */}
        <Card className="glass border-border/50">
          <CardHeader>
            <CardTitle>Facebook Connection</CardTitle>
            <CardDescription>Manage your connected Facebook account</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border border-border/50 bg-secondary/30 p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1877f2]">
                  <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium">{user?.name}</p>
                  <p className="text-sm text-muted-foreground">{user?.email}</p>
                </div>
              </div>
              <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                <Check className="mr-1 h-3 w-3" />
                Connected
              </Badge>
            </div>
            <FacebookButton loading={loading} onClick={handleReconnect} size="default" className="w-full">
              Reconnect Account
            </FacebookButton>
          </CardContent>
        </Card>

        {/* AI Tone Selector */}
        <Card className="glass border-border/50">
          <CardHeader>
            <CardTitle>AI Response Tone</CardTitle>
            <CardDescription>Choose how AI responds to your customers</CardDescription>
          </CardHeader>
          <CardContent>
            <RadioGroup value={aiTone} onValueChange={setAiTone} className="space-y-3">
              {aiTones.map((tone) => (
                <label
                  key={tone.id}
                  className={cn(
                    "flex cursor-pointer flex-col gap-2 rounded-lg border p-4 transition-all",
                    aiTone === tone.id ? "border-primary bg-primary/10" : "border-border/50 hover:border-primary/50",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <RadioGroupItem value={tone.id} />
                    <div>
                      <p className="font-medium">{tone.name}</p>
                      <p className="text-xs text-muted-foreground">{tone.description}</p>
                    </div>
                  </div>
                  <p className="ml-7 rounded bg-secondary/50 p-2 text-xs italic text-muted-foreground">
                    "{tone.example}"
                  </p>
                </label>
              ))}
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Business Info */}
        <Card className="glass border-border/50">
          <CardHeader>
            <CardTitle>Business Information</CardTitle>
            <CardDescription>Update your business details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Business Logo</Label>
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 overflow-hidden rounded-lg border-2 border-dashed border-border/50 bg-secondary/50">
                  {businessInfo.logo ? (
                    <Image src={businessInfo.logo || "/placeholder.svg"} alt="Logo" fill className="object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <ImagePlus className="h-6 w-6 text-muted-foreground" />
                    </div>
                  )}
                </div>
                <Input
                  type="file"
                  accept="image/*"
                  className="flex-1 cursor-pointer bg-secondary/50 border-border/50"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) {
                      const reader = new FileReader()
                      reader.onloadend = () => {
                        setBusinessInfo({
                          ...businessInfo,
                          logo: reader.result as string,
                        })
                      }
                      reader.readAsDataURL(file)
                    }
                  }}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="businessName">Business Name</Label>
              <Input
                id="businessName"
                value={businessInfo.name}
                onChange={(e) => setBusinessInfo({ ...businessInfo, name: e.target.value })}
                placeholder="Enter your business name"
                className="bg-secondary/50 border-border/50"
              />
            </div>

            <Button onClick={handleSaveSettings} className="w-full gradient-primary">
              Save Changes
            </Button>
          </CardContent>
        </Card>

        {/* Billing */}
        <Card className="glass border-border/50">
          <CardHeader>
            <CardTitle>Billing & Plan</CardTitle>
            <CardDescription>Manage your subscription and usage</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {plans.map((plan) => (
                <div
                  key={plan.name}
                  className={cn(
                    "flex items-center justify-between rounded-lg border p-4",
                    plan.current ? "border-primary bg-primary/10" : "border-border/50",
                  )}
                >
                  <div>
                    <p className="font-medium">{plan.name}</p>
                    <p className="text-sm text-muted-foreground">{plan.price}</p>
                  </div>
                  {plan.current ? (
                    <Badge className="bg-primary/20 text-primary border-primary/30">Current Plan</Badge>
                  ) : (
                    <Button variant="outline" size="sm" className="border-border/50 bg-transparent">
                      {plan.name === "Free" ? "Downgrade" : "Upgrade"}
                    </Button>
                  )}
                </div>
              ))}
            </div>

            <div className="rounded-lg border border-border/50 bg-secondary/30 p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Messages Used</span>
                <span className="text-sm font-medium">2,847 / 5,000</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-secondary">
                <div className="h-full gradient-primary transition-all" style={{ width: "57%" }} />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">Resets on March 1, 2024</p>
            </div>

            <Button variant="outline" className="w-full border-border/50 bg-transparent">
              Manage Billing
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
