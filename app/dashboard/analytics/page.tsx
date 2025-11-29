"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { StatsCard } from "@/components/stats-card"
import { useStore } from "@/lib/store"
import { MessageSquare, TrendingUp, Users, Zap } from "lucide-react"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import Image from "next/image"

const messageData = [
  { name: "Mon", sent: 120, delivered: 115 },
  { name: "Tue", sent: 180, delivered: 172 },
  { name: "Wed", sent: 250, delivered: 240 },
  { name: "Thu", sent: 200, delivered: 195 },
  { name: "Fri", sent: 300, delivered: 290 },
  { name: "Sat", sent: 150, delivered: 145 },
  { name: "Sun", sent: 100, delivered: 98 },
]

const responseData = [
  { name: "Mon", rate: 45 },
  { name: "Tue", rate: 52 },
  { name: "Wed", rate: 48 },
  { name: "Thu", rate: 61 },
  { name: "Fri", rate: 55 },
  { name: "Sat", rate: 40 },
  { name: "Sun", rate: 35 },
]

const engagementData = [
  { name: "Opened", value: 65, color: "#8b5cf6" },
  { name: "Clicked", value: 25, color: "#a855f7" },
  { name: "Converted", value: 10, color: "#c084fc" },
]

const topProducts = [
  { id: "1", name: "Premium Headphones", messages: 450, revenue: 4500 },
  { id: "2", name: "Smart Watch Pro", messages: 380, revenue: 8200 },
  { id: "3", name: "Wireless Earbuds", messages: 290, revenue: 2900 },
  { id: "4", name: "Mechanical Keyboard", messages: 220, revenue: 1800 },
]

export default function AnalyticsPage() {
  const { products } = useStore()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground">Track your campaign performance and engagement metrics</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Messages Sent"
          value="12,847"
          change={18}
          changeLabel="from last month"
          icon={MessageSquare}
        />
        <StatsCard title="Response Rate" value="48.2%" change={5} changeLabel="from last month" icon={TrendingUp} />
        <StatsCard title="New Followers" value="1,284" change={12} changeLabel="this week" icon={Users} />
        <StatsCard title="Conversion Rate" value="3.8%" change={-2} changeLabel="from last month" icon={Zap} />
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Messages Sent Chart */}
        <Card className="glass border-border/50">
          <CardHeader>
            <CardTitle>Messages Sent</CardTitle>
            <CardDescription>Daily message delivery stats</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={messageData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Line type="monotone" dataKey="sent" stroke="#8b5cf6" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="delivered" stroke="#a855f7" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Response Rate Chart */}
        <Card className="glass border-border/50">
          <CardHeader>
            <CardTitle>Response Rate</CardTitle>
            <CardDescription>Daily response rate percentage</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={responseData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="rate" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Engagement Doughnut */}
        <Card className="glass border-border/50">
          <CardHeader>
            <CardTitle>Engagement Breakdown</CardTitle>
            <CardDescription>How users interact with your messages</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={engagementData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {engagementData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 flex justify-center gap-6">
              {engagementData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-muted-foreground">
                    {item.name} ({item.value}%)
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card className="glass border-border/50">
          <CardHeader>
            <CardTitle>Top Performing Products</CardTitle>
            <CardDescription>Products with highest engagement</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topProducts.map((product, index) => {
                const productData = products.find((p) => p.id === product.id)
                return (
                  <div
                    key={product.id}
                    className="flex items-center gap-4 rounded-lg border border-border/50 bg-secondary/30 p-3"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-sm font-bold text-primary">
                      {index + 1}
                    </span>
                    <div className="relative h-10 w-10 overflow-hidden rounded-lg bg-secondary">
                      <Image
                        src={
                          productData?.image ||
                          `/placeholder.svg?height=40&width=40&query=${product.name || "/placeholder.svg"}`
                        }
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{product.name}</p>
                      <p className="text-xs text-muted-foreground">{product.messages} messages sent</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-primary">${product.revenue.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">revenue</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
