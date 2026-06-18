"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ProcessingResult } from "@/types";
import SummaryCards from "@/components/results/SummaryCards";
import ErrorTable from "@/components/results/ErrorTable";
import DownloadButtons from "@/components/results/DownloadButtons";
import { Button } from "@/components/ui/button";
import { ArrowLeft, FileText, AlertTriangle, RefreshCw } from "lucide-react";
import Link from "next/link";

export default function ResultsPage() {
  const router = useRouter();
  const [result, setResult] = useState<ProcessingResult | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const raw = sessionStorage.getItem("validata_result");
    if (raw) {
      try {
        setResult(JSON.parse(raw) as ProcessingResult);
      } catch {
        // ignore
      }
    }
    setLoaded(true);
  }, []);

  if (!loaded) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="h-8 w-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!result) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <div className="h-20 w-20 rounded-2xl bg-slate-800 flex items-center justify-center mb-6">
          <FileText className="h-10 w-10 text-slate-500" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-3">No results yet</h1>
        <p className="text-slate-400 mb-8 max-w-md">
          Upload a CSV file on the home page to see validation results here.
        </p>
        <Button asChild>
          <Link href="/">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Go to Upload
          </Link>
        </Button>
      </div>
    );
  }

  const validPct = result.totalRows > 0
    ? ((result.validRows / result.totalRows) * 100).toFixed(1)
    : "0";

  return (
    <div className="relative min-h-screen">
      <div className="absolute inset-0 mesh-bg pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <Button variant="ghost" size="sm" asChild className="text-slate-400 hover:text-white -ml-2">
                <Link href="/">
                  <ArrowLeft className="h-4 w-4 mr-1" />
                  Back
                </Link>
              </Button>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-white">Validation Results</h1>
            <p className="text-sm text-slate-400 mt-1">
              <span className="font-mono text-blue-400">{result.fileName}</span>
              {" · "}
              {result.totalRows.toLocaleString()} rows · {validPct}% valid
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.push("/")}
              className="border-slate-700 text-slate-300 hover:text-white"
            >
              <RefreshCw className="h-3.5 w-3.5 mr-2" />
              New Upload
            </Button>
          </div>
        </div>

        {/* Summary cards */}
        <section aria-label="Summary statistics" className="mb-8">
          <SummaryCards result={result} />
        </section>

        {/* Downloads */}
        <section aria-label="Download exports" className="mb-8">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
            <h2 className="text-sm font-semibold text-slate-300 mb-4 uppercase tracking-wider">
              Export & Downloads
            </h2>
            <DownloadButtons result={result} />
          </div>
        </section>

        {/* Error table */}
        <section aria-label="Validation errors">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                  <AlertTriangle className="h-4 w-4 text-red-400" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-white">Validation Errors</h2>
                  <p className="text-xs text-slate-400">
                    {result.errors.length} error{result.errors.length !== 1 ? "s" : ""} across {result.invalidRows} row{result.invalidRows !== 1 ? "s" : ""}
                  </p>
                </div>
              </div>
            </div>
            <ErrorTable errors={result.errors} />
          </div>
        </section>
      </div>
    </div>
  );
}
