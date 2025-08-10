"use client"

import { Home, Users, Pill, DollarSign, FileText, MessageSquare, Calendar, CreditCard } from "lucide-react"
import { cn } from "@/lib/utils"

interface SidebarProps {
  currentPage: string
  onPageChange: (page: string) => void
  variant?: "healthcare" | "mediassist" | "acme"
}

const sidebarConfigs = {
  healthcare: {
    title: "Healthcare System",
    items: [
      { id: "dashboard", label: "Dashboard", icon: Home },
      { id: "patients", label: "Patients", icon: Users },
      { id: "pharmacy", label: "Pharmacy", icon: Pill },
      { id: "billing", label: "Billing", icon: DollarSign },
      { id: "reports", label: "Reports", icon: FileText },
    ],
  },
  acme: {
    title: "Acme Health Medical Group",
    items: [
      { id: "dashboard", label: "Dashboard", icon: Home },
      { id: "patients", label: "Patients", icon: Users },
      { id: "messages", label: "Messages", icon: MessageSquare },
      { id: "schedule", label: "Schedule", icon: Calendar },
      { id: "billing", label: "Billing", icon: CreditCard },
    ],
  },
}

export function Sidebar({ currentPage, onPageChange, variant = "healthcare" }: SidebarProps) {
  const config = sidebarConfigs[variant]

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen">
      <div className="p-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center">
            <span className="text-white font-semibold text-sm">{variant === "acme" ? "A" : "H"}</span>
          </div>
          <div>
            <h1 className="font-semibold text-gray-900">{config.title}</h1>
            {variant === "acme" && <p className="text-sm text-gray-500">Medical Group</p>}
          </div>
        </div>
      </div>

      <nav className="px-4">
        {config.items.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={cn(
                "w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg mb-1 transition-colors",
                currentPage === item.id
                  ? "bg-gray-100 text-gray-900"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
              )}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}
