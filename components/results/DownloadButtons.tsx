"use client";

import { useState } from "react";
import { ProcessingResult } from "@/types";
import { Button } from "@/components/ui/button";
import {
  generateCleanedCSV,
  generateErrorReportCSV,
  downloadBlob,
  downloadBlobData,
} from "@/lib/csvExporter";
import { generateChunksZip, needsChunking, chunkRows } from "@/lib/chunker";
import {
  Download,
  FileCheck,
  AlertTriangle,
  Package,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";

interface DownloadButtonsProps {
  result: ProcessingResult;
}

export default function DownloadButtons({ result }: DownloadButtonsProps) {
  const [zipping, setZipping] = useState(false);

  const handleCleanedCSV = () => {
    if (result.cleanedData.length === 0) {
      toast.error("No valid rows", { description: "There are no clean rows to export." });
      return;
    }
    const csv = generateCleanedCSV(result.cleanedData);
    downloadBlob(csv, "cleaned_data.csv");
    toast.success("Downloaded cleaned_data.csv");
  };

  const handleErrorReport = () => {
    if (result.errors.length === 0) {
      toast.info("No errors", { description: "There are no validation errors to export." });
      return;
    }
    const csv = generateErrorReportCSV(result.errors);
    downloadBlob(csv, "validation_report.csv");
    toast.success("Downloaded validation_report.csv");
  };

  const handleChunksZip = async () => {
    setZipping(true);
    try {
      const zip = await generateChunksZip(result.cleanedData);
      downloadBlobData(zip, "chunks.zip");
      const count = chunkRows(result.cleanedData).length;
      toast.success(`Downloaded chunks.zip`, {
        description: `${count} chunk file${count > 1 ? "s" : ""} inside.`,
      });
    } catch {
      toast.error("Failed to generate ZIP");
    } finally {
      setZipping(false);
    }
  };

  const showChunks = needsChunking(result.cleanedData.length);
  const chunkCount = Math.ceil(result.cleanedData.length / 1000);

  return (
    <div className="flex flex-wrap gap-3">
      {/* Cleaned CSV */}
      <Button
        id="download-cleaned-csv"
        onClick={handleCleanedCSV}
        disabled={result.cleanedData.length === 0}
        className="gap-2 bg-emerald-600 hover:bg-emerald-500 text-white border-0 shadow-lg shadow-emerald-900/30"
      >
        <FileCheck className="h-4 w-4" />
        Cleaned Data
        <span className="text-emerald-200 text-xs">({result.cleanedData.length} rows)</span>
      </Button>

      {/* Error report */}
      <Button
        id="download-error-report"
        onClick={handleErrorReport}
        variant="outline"
        disabled={result.errors.length === 0}
        className="gap-2 border-red-500/30 text-red-400 hover:bg-red-500/10 hover:border-red-500/50"
      >
        <AlertTriangle className="h-4 w-4" />
        Error Report
        <span className="text-xs opacity-70">({result.errors.length} errors)</span>
      </Button>

      {/* Chunks ZIP — only shown if >1000 rows */}
      {showChunks && (
        <Button
          id="download-chunks-zip"
          onClick={handleChunksZip}
          disabled={zipping}
          variant="outline"
          className="gap-2 border-blue-500/30 text-blue-400 hover:bg-blue-500/10 hover:border-blue-500/50"
        >
          {zipping ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Package className="h-4 w-4" />
          )}
          {zipping ? "Generating ZIP…" : "Download Chunks"}
          {!zipping && (
            <span className="text-xs opacity-70">({chunkCount} files)</span>
          )}
        </Button>
      )}

      {/* Info if chunks not applicable */}
      {!showChunks && result.cleanedData.length > 0 && (
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs text-slate-400">
          <Download className="h-3.5 w-3.5" />
          Chunking not needed (&lt;1000 valid rows)
        </div>
      )}
    </div>
  );
}
