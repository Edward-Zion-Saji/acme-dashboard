"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

const patients = [
  {
    name: "Sophia Clark",
    lastVisit: "2 weeks ago",
    aiUpdates: "Stable, no new concerns",
    missedRefills: "None",
    intervention: "Continue current treatment",
  },
  {
    name: "Ethan Bennett",
    lastVisit: "1 month ago",
    aiUpdates: "Reports occasional headaches",
    missedRefills: "Medication A",
    intervention: "Consider adjusting dosage",
  },
  {
    name: "Olivia Carter",
    lastVisit: "3 weeks ago",
    aiUpdates: "Improved sleep patterns",
    missedRefills: "None",
    intervention: "Schedule follow-up in 2 months",
  },
  {
    name: "Liam Davis",
    lastVisit: "2 months ago",
    aiUpdates: "Complains of joint pain",
    missedRefills: "Medication B",
    intervention: "Refer to specialist",
  },
  {
    name: "Ava Evans",
    lastVisit: "1 week ago",
    aiUpdates: "No significant changes",
    missedRefills: "None",
    intervention: "Maintain current plan",
  },
]

const prescriptionHistory = [
  {
    medication: "Medication A",
    dosage: "50mg",
    frequency: "Once daily",
    startDate: "01/15/2023",
    endDate: "07/15/2023",
  },
  {
    medication: "Medication B",
    dosage: "100mg",
    frequency: "Twice daily",
    startDate: "08/01/2023",
    endDate: "02/01/2024",
  },
  {
    medication: "Medication C",
    dosage: "25mg",
    frequency: "Once daily",
    startDate: "02/15/2024",
    endDate: "Ongoing",
  },
]

export function PatientManagement() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Patients</h1>
        <Button>Add Patient</Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <Input placeholder="Search patients..." className="pl-10 bg-gray-50" />
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Last Visit</TableHead>
                <TableHead>AI Health Updates</TableHead>
                <TableHead>Missed Refills</TableHead>
                <TableHead>Suggested Intervention</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {patients.map((patient, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{patient.name}</TableCell>
                  <TableCell>{patient.lastVisit}</TableCell>
                  <TableCell className="text-blue-600">{patient.aiUpdates}</TableCell>
                  <TableCell>
                    {patient.missedRefills === "None" ? (
                      <span>None</span>
                    ) : (
                      <Badge variant="outline" className="text-blue-600">
                        {patient.missedRefills}
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-blue-600">{patient.intervention}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Patient Profile Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-24 h-24 bg-gradient-to-br from-orange-200 to-orange-300 rounded-lg flex items-center justify-center">
                <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-300 to-orange-400 rounded-full"></div>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold">Sophia Clark</h3>
                <p className="text-sm text-gray-600">DOB: 05/12/1985 | Gender: Female | ID: 1234567</p>
                <p className="text-sm text-gray-600">Patient Profile</p>
              </div>
              <Button>View Profile</Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Prescription History */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Prescription History</h2>
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Medication</TableHead>
                  <TableHead>Dosage</TableHead>
                  <TableHead>Frequency</TableHead>
                  <TableHead>Start Date</TableHead>
                  <TableHead>End Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {prescriptionHistory.map((prescription, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{prescription.medication}</TableCell>
                    <TableCell>{prescription.dosage}</TableCell>
                    <TableCell>{prescription.frequency}</TableCell>
                    <TableCell>{prescription.startDate}</TableCell>
                    <TableCell>{prescription.endDate}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* AI Collected Responses */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">AI Collected Responses</h2>
        <Card>
          <CardContent className="pt-6">
            <p className="text-gray-700 mb-4">
              Patient reports feeling well with no new symptoms. Compliant with medication regimen. No concerns raised
              during the last check-in.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Compliance Score */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Compliance Score</h2>
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-medium">Medication Adherence</span>
                <span className="text-2xl font-bold">95%</span>
              </div>
              <Progress value={95} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end">
        <Button className="bg-blue-600 hover:bg-blue-700">Message Patient via AI Agent</Button>
      </div>
    </div>
  )
}
