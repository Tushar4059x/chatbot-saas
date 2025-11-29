"use client"

import { useState } from "react"
import { DataTable } from "@/components/data-table"
import { ScheduleModal } from "@/components/schedule-modal"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useStore, type Schedule } from "@/lib/store"
import { Edit, Pause, Play, Trash2, Plus } from "lucide-react"
import Image from "next/image"
import { toast } from "sonner"

export default function SchedulesPage() {
  const { schedules, updateSchedule, deleteSchedule } = useStore()
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedSchedule, setSelectedSchedule] = useState<Schedule | null>(null)

  const handleEdit = (schedule: Schedule) => {
    setSelectedSchedule(schedule)
    setModalOpen(true)
  }

  const handleTogglePause = (schedule: Schedule) => {
    const newStatus = schedule.status === "paused" ? "pending" : "paused"
    updateSchedule(schedule.id, { status: newStatus })
    toast.success(`Schedule ${newStatus === "paused" ? "paused" : "resumed"}`)
  }

  const handleDelete = (schedule: Schedule) => {
    deleteSchedule(schedule.id)
    toast.success("Schedule deleted")
  }

  const handleNewSchedule = () => {
    setSelectedSchedule(null)
    setModalOpen(true)
  }

  const statusColors = {
    pending: "bg-amber-500/20 text-amber-400 border-amber-500/30",
    sent: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    paused: "bg-muted text-muted-foreground",
    failed: "bg-destructive/20 text-destructive border-destructive/30",
  }

  const columns = [
    {
      key: "product",
      header: "Product",
      cell: (schedule: Schedule) => (
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-lg bg-secondary">
            <Image
              src={schedule.product.image || "/placeholder.svg"}
              alt={schedule.product.name}
              fill
              className="object-cover"
            />
          </div>
          <span className="font-medium">{schedule.product.name}</span>
        </div>
      ),
    },
    {
      key: "message",
      header: "Message",
      cell: (schedule: Schedule) => (
        <p className="max-w-[200px] truncate text-sm text-muted-foreground">{schedule.message}</p>
      ),
    },
    {
      key: "sendDate",
      header: "Send Date",
      cell: (schedule: Schedule) => <span className="text-sm">{new Date(schedule.sendDate).toLocaleString()}</span>,
      sortable: true,
    },
    {
      key: "status",
      header: "Status",
      cell: (schedule: Schedule) => (
        <Badge className={statusColors[schedule.status]}>
          {schedule.status.charAt(0).toUpperCase() + schedule.status.slice(1)}
        </Badge>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      cell: (schedule: Schedule) => (
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e.stopPropagation()
              handleEdit(schedule)
            }}
            disabled={schedule.status === "sent"}
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e.stopPropagation()
              handleTogglePause(schedule)
            }}
            disabled={schedule.status === "sent"}
          >
            {schedule.status === "paused" ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-destructive hover:text-destructive"
            onClick={(e) => {
              e.stopPropagation()
              handleDelete(schedule)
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
          <h1 className="text-3xl font-bold tracking-tight">Schedules</h1>
          <p className="text-muted-foreground">View and manage your scheduled broadcasts</p>
        </div>
        <Button onClick={handleNewSchedule} className="gradient-primary">
          <Plus className="mr-2 h-4 w-4" />
          New Schedule
        </Button>
      </div>

      <DataTable
        data={schedules}
        columns={columns}
        selectable
        onSelectionChange={(selected) => {
          // Handle bulk selection
          console.log("Selected:", selected.length)
        }}
        filterKey="status"
        filterOptions={[
          { value: "pending", label: "Pending" },
          { value: "sent", label: "Sent" },
          { value: "paused", label: "Paused" },
          { value: "failed", label: "Failed" },
        ]}
        filterPlaceholder="Filter by status"
        pageSize={10}
      />

      <ScheduleModal open={modalOpen} onOpenChange={setModalOpen} schedule={selectedSchedule} />
    </div>
  )
}
