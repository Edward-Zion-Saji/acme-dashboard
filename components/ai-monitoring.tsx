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
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const conversations = [
  {
    patient: "Azeem Panwani",
    date: "2025-08-10",
    summary: "Discussed treatment options and follow-up care.",
    sentiment: "Positive",
    engagement: 75,
  },
  {
    patient: "Ethan Bennett",
    date: "2024-07-25",
    summary: "Inquired about prescription refill and dosage.",
    sentiment: "Neutral",
    engagement: 60,
  },
  {
    patient: "Olivia Carter",
    date: "2024-07-24",
    summary: "Reported persistent symptoms and requested immediate assistance.",
    sentiment: "Negative",
    engagement: 40,
  },
  {
    patient: "Liam Davis",
    date: "2024-07-23",
    summary:
      "Confirmed appointment details and inquired about pre-visit instructions.",
    sentiment: "Positive",
    engagement: 80,
  },
  {
    patient: "Ava Evans",
    date: "2024-07-22",
    summary: "Discussed post-operative care and pain management.",
    sentiment: "Neutral",
    engagement: 65,
  },
];

export function AIMonitoring() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          AI Agent Monitoring
        </h1>
        <p className="text-gray-600 mb-6">
          Monitor AI conversations with patients, analyze sentiment, and manage
          escalations.
        </p>

        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search by patient name or date..."
            className="pl-10 bg-gray-50"
          />
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          AI Conversations
        </h2>
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient Name</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Summary</TableHead>
                  <TableHead>Sentiment</TableHead>
                  <TableHead>Engagement Level</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {conversations.map((conversation, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">
                      {conversation.patient}
                    </TableCell>
                    <TableCell>{conversation.date}</TableCell>
                    <TableCell className="max-w-xs">
                      <p className="text-sm text-blue-600 truncate">
                        {conversation.summary}
                      </p>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          conversation.sentiment === "Positive"
                            ? "default"
                            : conversation.sentiment === "Neutral"
                            ? "secondary"
                            : "destructive"
                        }
                      >
                        {conversation.sentiment}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Progress
                          value={conversation.engagement}
                          className="w-16 h-2"
                        />
                        <span className="text-sm font-medium">
                          {conversation.engagement}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-blue-600 bg-transparent"
                      >
                        Escalate to Human
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end">
        <Button variant="outline">Export Weekly Compliance Report</Button>
      </div>
    </div>
  );
}
