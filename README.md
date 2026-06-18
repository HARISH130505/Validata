# Validata — Transaction Data Validation & Processing Platform

> **Xeno Implementation Internship Assignment**

A modern, client-side web application that accepts transaction CSV files, validates data quality, cleans records, generates validation reports, and provides chunked file downloads.

---

## 🚀 Live Demo

Deploy to Vercel with one click — no environment variables needed.

---

## ✨ Features

| Feature | Details |
|---|---|
| **CSV Upload** | Drag-and-drop or click-to-browse, up to 50MB |
| **Phone Validation** | Country-rule-driven (IN=10, SG=8, US=10, etc.) |
| **Date Validation** | Accepts YYYY-MM-DD, DD/MM/YYYY, MM/DD/YYYY |
| **Time Validation** | HH:mm and HH:mm:ss formats |
| **Data Quality** | Missing fields, negative values, invalid payment modes |
| **Duplicate Detection** | Flags repeated `order_id` values |
| **Validation Dashboard** | Stats cards: Total / Valid / Invalid / Duplicates / Time |
| **Error Table** | Filterable by row, column, or error text |
| **Cleaned CSV Export** | Only valid rows included |
| **Error Report CSV** | row, column, error format |
| **Auto Chunking** | Files >1000 rows split into chunk_1.csv, chunk_2.csv… |
| **ZIP Download** | All chunks bundled via JSZip |
| **Privacy** | 100% client-side — data never leaves your browser |

---

## 🛠 Tech Stack

- **Next.js 15** (App Router)
- **TypeScript** — fully typed
- **Tailwind CSS** — dark-mode SaaS design
- **PapaParse** — CSV parsing
- **Zod** — runtime schema validation
- **date-fns** — date parsing
- **JSZip** — in-browser ZIP generation
- **Sonner** — toast notifications
- **Lucide React** — icons

---

## 📁 Project Structure

```
app/
  layout.tsx          # Root layout + Toaster
  page.tsx            # Home (hero + upload)
  results/page.tsx    # Results dashboard
  about/page.tsx      # About + workflow

components/
  layout/             # Navbar, Footer
  upload/             # DropZone, UploadProgress
  results/            # SummaryCards, ErrorTable, DownloadButtons
  about/              # WorkflowDiagram
  ui/                 # Shadcn components

lib/
  processor.ts        # Main validation pipeline
  csvExporter.ts      # CSV generation + download helpers
  chunker.ts          # Row chunking + JSZip
  utils.ts            # cn() utility
  validators/
    phoneValidator.ts
    dateValidator.ts
    timeValidator.ts
    dataQuality.ts
    schema.ts

types/index.ts        # Shared TypeScript interfaces
public/sample.csv     # Test data
```

---

## ⚡ Setup Instructions

### Prerequisites
- Node.js 18+ 
- npm 9+

### Install & Run

```bash
# Clone / download the project
cd Validata

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

---

## 🧪 Testing with Sample CSV

1. Start the dev server (`npm run dev`)
2. Open http://localhost:3000
3. Download `public/sample.csv` (linked on the home page)
4. Drag it onto the upload zone
5. Review results:
   - ~35 valid rows, ~15 invalid
   - 1 duplicate order_id (ORD001)
   - Missing phone fields, bad dates, negative amounts, invalid payment modes

---

## 📋 Required Columns

Your CSV must include these fields (in any order):
- `order_id`
- `customer_name`
- `phone`
- `country_code`
- `transaction_date`
- `transaction_time`
- `payment_mode`
- `product_name`
- `quantity`
- `amount`

### Column Naming Flexibility

The platform is **flexible with column naming**:
- ✅ Accept spaces or underscores: `Order ID` or `order_id` both work
- ✅ Any capitalization: `CUSTOMER_NAME`, `Customer Name`, `customer name` all work
- ✅ Extra columns are allowed and ignored
- ❌ Missing required columns will cause validation errors

The system automatically normalizes headers to lowercase with underscores for matching.

---

## 📋 Validation Rules

### Phone
| Country | Required Length |
|---|---|
| IN | 10 digits |
| SG | 8 digits |
| US | 10 digits |
| GB | 10 digits |
| AU | 9 digits |
| CA | 10 digits |
| AE | 9 digits |
| MY | 9 digits |

### Dates
Accepted: `YYYY-MM-DD` · `DD/MM/YYYY` · `MM/DD/YYYY`

### Times
Accepted: `HH:mm` · `HH:mm:ss`

### Payment Modes
Accepted: `cash` · `card` · `upi` · `online` · `net banking` · `credit card` · `debit card` · `wallet` · `paynow`

*Case-insensitive (accepts any capitalization: "Credit Card", "credit card", "CREDIT CARD", etc.)*

---

## 🚢 Deployment (Vercel)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Or push to GitHub and import the repo on [vercel.com](https://vercel.com) — zero configuration needed.

---