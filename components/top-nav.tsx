"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Bell } from "lucide-react"

interface TopNavProps {
  title: string
  currentPage: string
  onPageChange: (page: string) => void
  variant?: "mediassist" | "default"
}

export function TopNav({ title, currentPage, onPageChange, variant = "default" }: TopNavProps) {
  if (variant === "mediassist") {
    const navItems = [
      { id: "dashboard", label: "Dashboard" },
      { id: "patients", label: "Patients" },
      { id: "visits", label: "Visits" },
      { id: "prescriptions", label: "Prescriptions" },
      { id: "follow-ups", label: "Follow-ups" },
    ]

    return (
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-black rounded flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-sm"></div>
            </div>
            <h1 className="text-xl font-semibold text-gray-900">{title}</h1>
          </div>

          <nav className="flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`text-sm ${
                  currentPage === item.id ? "text-gray-900 font-medium" : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {item.label}
              </button>
            ))}
            <Bell className="w-5 h-5 text-gray-600" />
            <Avatar className="h-8 w-8">
              <AvatarImage src="/placeholder.svg?height=32&width=32" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </nav>
        </div>
      </header>
    )
  }

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        <Avatar className="h-8 w-8">
          <AvatarImage src="/placeholder.svg?height=32&width=32" />
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}
