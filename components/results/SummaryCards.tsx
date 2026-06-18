"use client";

import { ProcessingResult } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import {
  FileText,
  CheckCircle2,
  XCircle,
  Copy,
  Timer,
} from "lucide-react";

interface SummaryCardsProps {
  result: ProcessingResult;
}

export default function SummaryCards({ result }: SummaryCardsProps) {
  const stats = [
    {
      label: "Total Rows",
      value: result.totalRows.toLocaleString(),
      icon: FileText,
      color: "blue",
      bg: "bg-blue-500/10",
      iconColor: "text-blue-400",
      border: "border-blue-500/20",
    },
    {
      label: "Valid Rows",
      value: result.validRows.toLocaleString(),
      icon: CheckCircle2,
      color: "emerald",
      bg: "bg-emerald-500/10",
      iconColor: "text-emerald-400",
      border: "border-emerald-500/20",
      pct: result.totalRows > 0 ? ((result.validRows / result.totalRows) * 100).toFixed(1) : "0",
    },
    {
      label: "Invalid Rows",
      value: result.invalidRows.toLocaleString(),
      icon: XCircle,
      color: "red",
      bg: "bg-red-500/10",
      iconColor: "text-red-400",
      border: "border-red-500/20",
      pct: result.totalRows > 0 ? ((result.invalidRows / result.totalRows) * 100).toFixed(1) : "0",
    },
    {
      label: "Duplicate Records",
      value: result.duplicateRecords.toLocaleString(),
      icon: Copy,
      color: "amber",
      bg: "bg-amber-500/10",
      iconColor: "text-amber-400",
      border: "border-amber-500/20",
    },
    {
      label: "Processing Time",
      value: result.processingTimeMs < 1000
        ? `${result.processingTimeMs}ms`
        : `${(result.processingTimeMs / 1000).toFixed(2)}s`,
      icon: Timer,
      color: "purple",
      bg: "bg-purple-500/10",
      iconColor: "text-purple-400",
      border: "border-purple-500/20",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {stats.map((stat, i) => (
        <Card
          key={stat.label}
          className={`border ${stat.border} bg-slate-900/50 hover:bg-slate-900 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg`}
          style={{ animationDelay: `${i * 80}ms` }}
        >
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div className={`h-10 w-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                <stat.icon className={`h-5 w-5 ${stat.iconColor}`} />
              </div>
              {"pct" in stat && (
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${stat.bg} ${stat.iconColor} border ${stat.border}`}>
                  {stat.pct}%
                </span>
              )}
            </div>
            <div>
              <p className="text-2xl font-bold text-white tracking-tight">{stat.value}</p>
              <p className="text-xs text-slate-400 mt-0.5 font-medium">{stat.label}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
