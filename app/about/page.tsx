import type { Metadata } from "next";
import WorkflowDiagram from "@/components/about/WorkflowDiagram";
import { ShieldCheck, Zap, Code2, Globe } from "lucide-react";

export const metadata: Metadata = {
  title: "About — Validata",
  description:
    "Learn how Validata processes transaction CSV files through a 10-step validation pipeline.",
};

const techStack = [
  { name: "Next.js 15", desc: "App Router, SSR/CSR hybrid", color: "text-white", bg: "bg-slate-800" },
  { name: "TypeScript", desc: "Fully typed codebase", color: "text-blue-400", bg: "bg-blue-500/10" },
  { name: "Tailwind CSS", desc: "Utility-first styling", color: "text-cyan-400", bg: "bg-cyan-500/10" },
  { name: "PapaParse", desc: "CSV parsing engine", color: "text-emerald-400", bg: "bg-emerald-500/10" },
  { name: "Zod", desc: "Runtime schema validation", color: "text-purple-400", bg: "bg-purple-500/10" },
  { name: "date-fns", desc: "Multi-format date parsing", color: "text-amber-400", bg: "bg-amber-500/10" },
  { name: "JSZip", desc: "In-browser ZIP generation", color: "text-rose-400", bg: "bg-rose-500/10" },
  { name: "Sonner", desc: "Toast notifications", color: "text-pink-400", bg: "bg-pink-500/10" },
  { name: "Vercel", desc: "Zero-config deployment", color: "text-slate-300", bg: "bg-slate-700/50" },
];

const highlights = [
  {
    icon: ShieldCheck,
    title: "Privacy First",
    description: "All processing happens in your browser. Your data never touches any server.",
    color: "emerald",
  },
  {
    icon: Zap,
    title: "Instant Results",
    description: "Thousands of rows validated in milliseconds using optimised client-side code.",
    color: "amber",
  },
  {
    icon: Code2,
    title: "Open Architecture",
    description: "Clean separation between validation logic and UI — easy to extend and test.",
    color: "blue",
  },
  {
    icon: Globe,
    title: "Globally Deployable",
    description: "Static-friendly Next.js app — deploy to Vercel free tier with zero config.",
    color: "purple",
  },
];

const colorMap: Record<string, string> = {
  emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  amber:   "bg-amber-500/10 text-amber-400 border-amber-500/20",
  blue:    "bg-blue-500/10 text-blue-400 border-blue-500/20",
  purple:  "bg-purple-500/10 text-purple-400 border-purple-500/20",
};

export default function AboutPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 mesh-bg pointer-events-none" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium mb-6">
            <ShieldCheck className="h-4 w-4" />
            How it works
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="gradient-text">Validata</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Validata is a client-side transaction data validation platform built for the
            Xeno Implementation Internship Assignment. It processes CSV files through a
            10-step pipeline to deliver clean, validated data exports.
          </p>
        </div>

        {/* Highlights */}
        <section className="mb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((h) => {
              const cls = colorMap[h.color];
              return (
                <div
                  key={h.title}
                  className="flex gap-4 rounded-2xl border border-slate-800 bg-slate-900/40 p-5 hover:bg-slate-900/70 transition-all duration-200"
                >
                  <div className={`flex-shrink-0 h-11 w-11 rounded-xl border ${cls} flex items-center justify-center`}>
                    <h.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-white mb-1">{h.title}</p>
                    <p className="text-sm text-slate-400">{h.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Workflow */}
        <section className="mb-20">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">Validation Pipeline</h2>
            <p className="text-slate-400 text-sm">
              Every uploaded CSV passes through all 10 stages before results are displayed.
            </p>
          </div>
          <WorkflowDiagram />
        </section>

        {/* Tech stack */}
        <section>
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">Technology Stack</h2>
            <p className="text-slate-400 text-sm">
              Built with modern, production-grade libraries — fully open source.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {techStack.map((t) => (
              <div
                key={t.name}
                className={`rounded-xl border border-slate-800 ${t.bg} px-4 py-3 hover:border-slate-700 transition-colors duration-200`}
              >
                <p className={`font-semibold text-sm ${t.color}`}>{t.name}</p>
                <p className="text-xs text-slate-500 mt-0.5">{t.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
