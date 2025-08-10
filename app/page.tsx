"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { TopNav } from "@/components/top-nav"
import { PharmacyDashboard } from "@/components/pharmacy-dashboard"
import { AIMonitoring } from "@/components/ai-monitoring"
import { PatientManagement } from "@/components/patient-management"

export default function HealthcareDashboard() {
  const [currentSystem, setCurrentSystem] = useState<"healthcare" | "mediassist" | "acme">("healthcare")
  const [currentPage, setCurrentPage] = useState("pharmacy")

  const renderContent = () => {
    if (currentSystem === "healthcare" && currentPage === "pharmacy") {
      return <PharmacyDashboard />
    }
    if (currentSystem === "mediassist") {
      return <AIMonitoring />
    }
    if (currentSystem === "acme" && currentPage === "patients") {
      return <PatientManagement />
    }

    return (
      <div className="p-6">
        <h2 className="text-2xl font-bold text-gray-900">
          {currentPage.charAt(0).toUpperCase() + currentPage.slice(1)} Dashboard
        </h2>
        <p className="text-gray-600 mt-2">This section is under development.</p>
      </div>
    )
  }

  const getTitle = () => {
    if (currentSystem === "mediassist") return "MediAssist"
    if (currentSystem === "acme") return "Acme Health"
    return "Healthcare System"
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* System Switcher */}
      <div className="fixed top-4 left-4 z-50">
        <select
          value={currentSystem}
          onChange={(e) => {
            setCurrentSystem(e.target.value as any)
            if (e.target.value === "healthcare") setCurrentPage("pharmacy")
            if (e.target.value === "mediassist") setCurrentPage("dashboard")
            if (e.target.value === "acme") setCurrentPage("patients")
          }}
          className="bg-white border border-gray-300 rounded-md px-3 py-1 text-sm"
        >
          <option value="healthcare">Healthcare System</option>
          <option value="mediassist">MediAssist</option>
          <option value="acme">Acme Health</option>
        </select>
      </div>

      {currentSystem === "mediassist" ? (
        <div className="flex-1 flex flex-col">
          <TopNav title={getTitle()} currentPage={currentPage} onPageChange={setCurrentPage} variant="mediassist" />
          <main className="flex-1 overflow-auto">{renderContent()}</main>
        </div>
      ) : (
        <>
          <Sidebar
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            variant={currentSystem === "acme" ? "acme" : "healthcare"}
          />
          <div className="flex-1 flex flex-col">
            <TopNav title={getTitle()} currentPage={currentPage} onPageChange={setCurrentPage} />
            <main className="flex-1 overflow-auto">{renderContent()}</main>
          </div>
        </>
      )}
    </div>
  )
}
