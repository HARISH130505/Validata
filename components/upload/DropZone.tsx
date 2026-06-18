"use client";

import { useCallback, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Upload, FileText, AlertCircle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { processCSV } from "@/lib/processor";
import { toast } from "sonner";
import UploadProgress from "./UploadProgress";

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB

export default function DropZone() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFile = useCallback(
    async (file: File) => {
      if (!file.name.endsWith(".csv")) {
        toast.error("Invalid file type", {
          description: "Only .csv files are accepted.",
        });
        return;
      }
      if (file.size > MAX_FILE_SIZE) {
        toast.error("File too large", {
          description: "Maximum file size is 50MB.",
        });
        return;
      }

      setSelectedFile(file);
      setIsProcessing(true);
      setProgress(0);
      setStage("Parsing CSV...");

      try {
        setStage("Running validation pipeline...");
        const result = await processCSV(file, (pct) => {
          setProgress(pct);
          if (pct < 30) setStage("Parsing CSV rows...");
          else if (pct < 60) setStage("Validating phone & dates...");
          else if (pct < 85) setStage("Checking data quality...");
          else setStage("Generating report...");
        });

        // Store result in sessionStorage
        sessionStorage.setItem("validata_result", JSON.stringify(result));
        setProgress(100);
        setStage("Complete!");

        toast.success("Processing complete!", {
          description: `${result.totalRows} rows processed in ${result.processingTimeMs}ms`,
        });

        setTimeout(() => {
          router.push("/results");
        }, 600);
      } catch (err) {
        setIsProcessing(false);
        setSelectedFile(null);
        toast.error("Processing failed", {
          description: err instanceof Error ? err.message : "Unknown error occurred.",
        });
      }
    },
    [router]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  if (isProcessing) {
    return <UploadProgress progress={progress} stage={stage} fileName={selectedFile?.name ?? ""} />;
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        id="dropzone"
        onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "relative flex flex-col items-center justify-center gap-5 rounded-2xl border-2 border-dashed p-14 cursor-pointer transition-all duration-300 group",
          isDragOver
            ? "border-blue-400 bg-blue-500/10 scale-[1.01]"
            : "border-slate-700 bg-slate-900/50 hover:border-blue-500/60 hover:bg-blue-500/5"
        )}
      >
        {/* Glow effect on drag */}
        {isDragOver && (
          <div className="absolute inset-0 rounded-2xl bg-blue-500/5 blur-xl pointer-events-none" />
        )}

        <div className={cn(
          "flex h-20 w-20 items-center justify-center rounded-2xl transition-all duration-300",
          isDragOver
            ? "bg-blue-500/20 scale-110"
            : "bg-slate-800 group-hover:bg-slate-700 group-hover:scale-105"
        )}>
          <Upload className={cn(
            "h-9 w-9 transition-colors duration-300",
            isDragOver ? "text-blue-400" : "text-slate-400 group-hover:text-blue-400"
          )} />
        </div>

        <div className="text-center space-y-1.5">
          <p className="text-lg font-semibold text-white">
            {isDragOver ? "Drop your CSV file" : "Drag & drop your CSV"}
          </p>
          <p className="text-sm text-slate-400">
            or <span className="text-blue-400 font-medium underline-offset-2 hover:underline">browse files</span>
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 text-xs text-slate-500">
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-800 border border-slate-700">
            <FileText className="h-3 w-3" /> CSV only
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-800 border border-slate-700">
            <CheckCircle2 className="h-3 w-3 text-emerald-400" /> Up to 50MB
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-800 border border-slate-700">
            <AlertCircle className="h-3 w-3 text-blue-400" /> No upload limit
          </span>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept=".csv"
          className="hidden"
          id="csv-file-input"
          onChange={onFileChange}
        />
      </div>

      {/* Expected columns */}
      <div className="mt-5 rounded-xl bg-slate-900/50 border border-slate-800 p-4">
        <p className="text-xs font-medium text-slate-400 mb-2.5">Expected columns:</p>
        <div className="flex flex-wrap gap-2">
          {["order_id","customer_name","phone","country_code","transaction_date","transaction_time","payment_mode","product_name","quantity","amount"].map((col) => (
            <code key={col} className="px-2 py-0.5 rounded-md bg-slate-800 text-xs text-blue-300 font-mono border border-slate-700">
              {col}
            </code>
          ))}
        </div>
      </div>
    </div>
  );
}
