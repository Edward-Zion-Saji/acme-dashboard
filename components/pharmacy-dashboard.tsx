"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ChevronDown } from "lucide-react";

const prescriptions = [
  {
    id: "RX12345",
    patient: "Azeem Panwani",
    medication: "Lantus (insulin glargine)",
    quantity: 10,
    refills: 2,
    status: "Dispensed",
  },
  {
    id: "RX67890",
    patient: "Ethan Carter",
    medication: "Ibuprofen",
    quantity: 60,
    refills: 1,
    status: "In Stock",
  },
  {
    id: "RX11223",
    patient: "Olivia Bennett",
    medication: "Lisinopril",
    quantity: 90,
    refills: 0,
    status: "In Stock",
  },
  {
    id: "RX44556",
    patient: "Noah Foster",
    medication: "Metformin",
    quantity: 120,
    refills: 3,
    status: "In Stock",
  },
  {
    id: "RX77889",
    patient: "Ava Harper",
    medication: "Atorvastatin",
    quantity: 30,
    refills: 2,
    status: "In Stock",
  },
];

export function PharmacyDashboard() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Prescription Management: {prescriptions[0].patient}
        </h2>

        {/* <div className="flex space-x-4 mb-4">
          <Button
            variant="outline"
            className="flex items-center space-x-2 bg-transparent"
          >
            <span>Pending Delivery</span>
            <ChevronDown className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            className="flex items-center space-x-2 bg-transparent"
          >
            <span>Completed</span>
            <ChevronDown className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            className="flex items-center space-x-2 bg-transparent"
          >
            <span>Low Stock</span>
            <ChevronDown className="w-4 h-4" />
          </Button>
        </div> */}

        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Id</TableHead>
                  {/* <TableHead>Patient Name</TableHead> */}
                  <TableHead>Medication</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Refills</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {prescriptions.map((prescription) => (
                  <TableRow key={prescription.id}>
                    <TableCell className="font-medium">
                      {prescription.id}
                    </TableCell>
                    {/* <TableCell className="text-blue-600">
                      {prescription.patient}
                    </TableCell> */}
                    <TableCell className="text-blue-600">
                      {prescription.medication}
                    </TableCell>
                    <TableCell>{prescription.quantity}</TableCell>
                    <TableCell>{prescription.refills}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          prescription.status === "Dispensed"
                            ? "default"
                            : prescription.status === "Pending Delivery"
                            ? "secondary"
                            : prescription.status === "Low Stock"
                            ? "destructive"
                            : "default"
                        }
                      >
                        {prescription.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Discount Tracker
        </h2>
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Discounts Applied</span>
                <span className="text-2xl font-bold">75%</span>
              </div>
              <Progress value={75} className="h-2" />
              <p className="text-sm text-gray-600">15 of 20 discounts used</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Patient Outreach
        </h2>
        <Button className="bg-blue-600 hover:bg-blue-700">
          Inactive Patient Outreach
        </Button>
      </div>
    </div>
  );
}
