"use client";

import { Progress } from "@/components/ui/progress";
import { FileText, Loader2 } from "lucide-react";

interface UploadProgressProps {
  progress: number;
  stage: string;
  fileName: string;
}

export default function UploadProgress({ progress, stage, fileName }: UploadProgressProps) {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-10 flex flex-col items-center gap-6">
        {/* Spinner */}
        <div className="relative">
          <div className="h-20 w-20 rounded-2xl bg-blue-500/10 flex items-center justify-center">
            <FileText className="h-8 w-8 text-blue-400" />
          </div>
          <div className="absolute -top-1 -right-1 h-6 w-6 rounded-full bg-blue-600 flex items-center justify-center">
            <Loader2 className="h-3.5 w-3.5 text-white animate-spin" />
          </div>
        </div>

        {/* File name */}
        <div className="text-center">
          <p className="text-base font-semibold text-white truncate max-w-xs">{fileName}</p>
          <p className="text-sm text-slate-400 mt-1">{stage}</p>
        </div>

        {/* Progress bar */}
        <div className="w-full space-y-2">
          <Progress value={progress} className="h-2.5" />
          <div className="flex justify-between text-xs text-slate-500">
            <span>Processing…</span>
            <span className="font-medium text-blue-400">{progress}%</span>
          </div>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-2 gap-2 w-full text-xs text-slate-500">
          {[
            { label: "Parse CSV", done: progress > 15 },
            { label: "Schema Validation", done: progress > 30 },
            { label: "Phone Validation", done: progress > 50 },
            { label: "Date & Time Checks", done: progress > 65 },
            { label: "Data Quality", done: progress > 80 },
            { label: "Generate Report", done: progress >= 100 },
          ].map(({ label, done }) => (
            <div key={label} className={`flex items-center gap-1.5 transition-colors ${done ? "text-emerald-400" : "text-slate-600"}`}>
              <div className={`h-1.5 w-1.5 rounded-full ${done ? "bg-emerald-400" : "bg-slate-700"}`} />
              {label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
