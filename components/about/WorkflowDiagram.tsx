"use client";

import {
  Upload,
  FileSearch,
  ShieldCheck,
  Phone,
  Calendar,
  BarChart3,
  FileOutput,
  Scissors,
  Download,
  CheckCircle2,
} from "lucide-react";

const steps = [
  {
    icon: Upload,
    label: "CSV Upload",
    description: "Drag-and-drop or browse up to 50MB CSV files",
    color: "blue",
  },
  {
    icon: FileSearch,
    label: "Parse CSV",
    description: "PapaParse reads and normalises all columns",
    color: "indigo",
  },
  {
    icon: ShieldCheck,
    label: "Schema Validation",
    description: "Zod checks mandatory fields and types",
    color: "violet",
  },
  {
    icon: Phone,
    label: "Phone Validation",
    description: "Country-rule-driven digit and length checks",
    color: "purple",
  },
  {
    icon: Calendar,
    label: "Date & Time Validation",
    description: "Multi-format date and HH:mm time parsing",
    color: "fuchsia",
  },
  {
    icon: BarChart3,
    label: "Data Quality Checks",
    description: "Negative values, duplicate IDs, payment modes",
    color: "pink",
  },
  {
    icon: FileOutput,
    label: "Generate Reports",
    description: "Build per-row error list with column details",
    color: "rose",
  },
  {
    icon: CheckCircle2,
    label: "Clean Data",
    description: "Extract only fully valid rows",
    color: "emerald",
  },
  {
    icon: Scissors,
    label: "Chunk Files",
    description: "Split into 1000-row chunks if needed",
    color: "teal",
  },
  {
    icon: Download,
    label: "Download Outputs",
    description: "CSV exports and ZIP bundle ready",
    color: "cyan",
  },
];

const colorMap: Record<string, { bg: string; text: string; border: string; line: string }> = {
  blue:   { bg: "bg-blue-500/15",   text: "text-blue-400",   border: "border-blue-500/30",   line: "bg-blue-500/30" },
  indigo: { bg: "bg-indigo-500/15", text: "text-indigo-400", border: "border-indigo-500/30", line: "bg-indigo-500/30" },
  violet: { bg: "bg-violet-500/15", text: "text-violet-400", border: "border-violet-500/30", line: "bg-violet-500/30" },
  purple: { bg: "bg-purple-500/15", text: "text-purple-400", border: "border-purple-500/30", line: "bg-purple-500/30" },
  fuchsia:{ bg: "bg-fuchsia-500/15",text: "text-fuchsia-400",border: "border-fuchsia-500/30",line: "bg-fuchsia-500/30"},
  pink:   { bg: "bg-pink-500/15",   text: "text-pink-400",   border: "border-pink-500/30",   line: "bg-pink-500/30" },
  rose:   { bg: "bg-rose-500/15",   text: "text-rose-400",   border: "border-rose-500/30",   line: "bg-rose-500/30" },
  emerald:{ bg: "bg-emerald-500/15",text: "text-emerald-400",border: "border-emerald-500/30",line: "bg-emerald-500/30"},
  teal:   { bg: "bg-teal-500/15",   text: "text-teal-400",   border: "border-teal-500/30",   line: "bg-teal-500/30" },
  cyan:   { bg: "bg-cyan-500/15",   text: "text-cyan-400",   border: "border-cyan-500/30",   line: "bg-cyan-500/30" },
};

export default function WorkflowDiagram() {
  return (
    <div className="relative">
      {/* Desktop: two-column grid */}
      <div className="hidden md:grid grid-cols-2 gap-4">
        {steps.map((step, i) => {
          const c = colorMap[step.color];
          return (
            <div
              key={step.label}
              className={`flex items-start gap-4 rounded-xl border ${c.border} ${c.bg} p-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg`}
            >
              <div className={`flex-shrink-0 flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 border ${c.border}`}>
                <step.icon className={`h-5 w-5 ${c.text}`} />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs font-bold ${c.text} px-1.5 py-0.5 rounded ${c.bg} border ${c.border}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm font-semibold text-white">{step.label}</p>
                </div>
                <p className="text-xs text-slate-400">{step.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile: vertical list */}
      <div className="md:hidden space-y-3">
        {steps.map((step, i) => {
          const c = colorMap[step.color];
          return (
            <div key={step.label} className="relative flex gap-4">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className={`absolute left-5 top-11 bottom-0 w-0.5 ${c.line}`} />
              )}
              <div className={`flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-xl ${c.bg} border ${c.border} z-10`}>
                <step.icon className={`h-4 w-4 ${c.text}`} />
              </div>
              <div className="py-1.5">
                <p className="text-sm font-semibold text-white">{step.label}</p>
                <p className="text-xs text-slate-400 mt-0.5">{step.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
