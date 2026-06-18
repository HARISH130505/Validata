import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Validata — Transaction Data Validation Platform",
  description:
    "Upload, validate, clean, and export transaction CSV files instantly. Powered by intelligent data quality checks, phone validation, and automated chunking.",
  keywords: ["CSV validation", "data quality", "transaction processing", "data cleaning"],
  authors: [{ name: "Validata" }],
  openGraph: {
    title: "Validata — Transaction Data Validation Platform",
    description: "Upload CSV → Validate → Download clean data",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-[#070c1a] antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#0f172a",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "#f1f5f9",
            },
          }}
          richColors
        />
      </body>
    </html>
  );
}
