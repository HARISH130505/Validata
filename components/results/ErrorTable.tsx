"use client";

import { useState, useMemo } from "react";
import { ValidationError } from "@/types";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, AlertTriangle, Filter } from "lucide-react";

interface ErrorTableProps {
  errors: ValidationError[];
}

const PAGE_SIZE = 50;

export default function ErrorTable({ errors }: ErrorTableProps) {
  const [rowFilter, setRowFilter] = useState("");
  const [colFilter, setColFilter] = useState("");
  const [errFilter, setErrFilter] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return errors.filter((e) => {
      const rowMatch = rowFilter === "" || e.row.toString().includes(rowFilter);
      const colMatch = colFilter === "" || e.column.toLowerCase().includes(colFilter.toLowerCase());
      const errMatch = errFilter === "" || e.error.toLowerCase().includes(errFilter.toLowerCase());
      return rowMatch && colMatch && errMatch;
    });
  }, [errors, rowFilter, colFilter, errFilter]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const resetPage = () => setPage(1);

  if (errors.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="h-16 w-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-4">
          <AlertTriangle className="h-8 w-8 text-emerald-400" />
        </div>
        <p className="text-lg font-semibold text-white">No validation errors!</p>
        <p className="text-sm text-slate-400 mt-1">All rows passed validation.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[140px]">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
          <Input
            id="filter-row"
            placeholder="Filter by row…"
            value={rowFilter}
            onChange={(e) => { setRowFilter(e.target.value); resetPage(); }}
            className="pl-8 bg-slate-900 border-slate-700 text-sm h-9"
          />
        </div>
        <div className="relative flex-1 min-w-[140px]">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
          <Input
            id="filter-column"
            placeholder="Filter by column…"
            value={colFilter}
            onChange={(e) => { setColFilter(e.target.value); resetPage(); }}
            className="pl-8 bg-slate-900 border-slate-700 text-sm h-9"
          />
        </div>
        <div className="relative flex-[2] min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
          <Input
            id="filter-error"
            placeholder="Search errors…"
            value={errFilter}
            onChange={(e) => { setErrFilter(e.target.value); resetPage(); }}
            className="pl-8 bg-slate-900 border-slate-700 text-sm h-9"
          />
        </div>
        <span className="text-xs text-slate-500 whitespace-nowrap">
          {filtered.length} of {errors.length} errors
        </span>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/80">
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider w-20">Row</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider w-40">Column</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Error</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {paginated.map((err, i) => (
                <tr
                  key={i}
                  className="bg-slate-900/30 hover:bg-slate-800/50 transition-colors duration-150"
                >
                  <td className="px-4 py-3">
                    <span className="font-mono text-xs text-slate-300 bg-slate-800 px-2 py-0.5 rounded">
                      #{err.row}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant="info" className="font-mono text-xs">
                      {err.column}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-slate-300 text-xs">{err.error}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-500 text-xs">
            Page {page} of {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3 py-1.5 rounded-lg border border-slate-700 text-xs text-slate-300 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-3 py-1.5 rounded-lg border border-slate-700 text-xs text-slate-300 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
