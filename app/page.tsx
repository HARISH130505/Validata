import type { Metadata } from "next";
import DropZone from "@/components/upload/DropZone";
import {
  ShieldCheck,
  Zap,
  FileOutput,
  Phone,
  Calendar,
  BarChart3,
} from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Validata — Upload & Validate Transaction CSV",
  description:
    "Drag and drop your transaction CSV file to instantly validate data quality, detect errors, and download clean exports.",
};

const features = [
  {
    icon: ShieldCheck,
    title: "Smart Validation",
    description:
      "Phone, date, time, duplicates, and data-quality checks — all in one pipeline.",
    color: "blue",
  },
  {
    icon: Zap,
    title: "Instant Processing",
    description:
      "Client-side processing means your data never leaves your browser.",
    color: "amber",
  },
  {
    icon: FileOutput,
    title: "Export & Download",
    description:
      "Download clean data, error reports, and auto-chunked ZIP files.",
    color: "emerald",
  },
  {
    icon: Phone,
    title: "Country Phone Rules",
    description:
      "Validates phone numbers by country code — IN, SG, US, GB and more.",
    color: "purple",
  },
  {
    icon: Calendar,
    title: "Multi-format Dates",
    description:
      "Accepts YYYY-MM-DD, DD/MM/YYYY, and MM/DD/YYYY date formats.",
    color: "pink",
  },
  {
    icon: BarChart3,
    title: "Validation Dashboard",
    description:
      "Detailed stats cards and filterable error table on the results page.",
    color: "cyan",
  },
];

const colorMap: Record<string, string> = {
  blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  amber: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  purple: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  pink: "bg-pink-500/10 text-pink-400 border-pink-500/20",
  cyan: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
};

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Mesh background */}
      <div className="absolute inset-0 mesh-bg pointer-events-none" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── Hero Section ── */}
        <section className="py-20 md:py-28 text-center">

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 animate-fade-in">
            Transaction Data
            <br />
            <span className="gradient-text">Validation Platform</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 leading-relaxed mb-10 animate-fade-in">
            Upload your CSV, run the full validation pipeline, and download clean data —
            all in seconds, all in your browser.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-500 mb-6 animate-fade-in">
            {["Phone Validation", "Date Parsing", "Duplicate Detection", "Auto Chunking", "Error Reports"].map((tag) => (
              <span key={tag} className="flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-blue-500" />
                {tag}
              </span>
            ))}
          </div>
        </section>

        {/* ── Upload Section ── */}
        <section id="upload" className="pb-20">
          <div className="glow-blue rounded-3xl border border-slate-800 bg-slate-900/40 backdrop-blur-sm p-6 md:p-10">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">Upload Your CSV</h2>
              <p className="text-sm text-slate-400">
                Supported fields: order_id, customer_name, phone, country_code, transaction_date,
                transaction_time, payment_mode, product_name, quantity, amount
              </p>
            </div>
            <DropZone />
            <div className="mt-6 text-center">
              <Link
                href="/sample.csv"
                download
                className="text-xs text-slate-500 hover:text-blue-400 transition-colors underline underline-offset-2"
              >
                Download sample CSV for testing
              </Link>
            </div>
          </div>
        </section>

        {/* ── Features Grid ── */}
        <section className="pb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-3">
              Everything you need to validate transaction data
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              A complete validation pipeline built with modern tools — fast, private, and free.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f) => {
              const cls = colorMap[f.color];
              return (
                <div
                  key={f.title}
                  className="group rounded-2xl border border-slate-800 bg-slate-900/50 p-6 hover:border-slate-700 hover:bg-slate-900 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
                >
                  <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${cls} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <f.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">{f.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{f.description}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
