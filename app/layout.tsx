import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Section 174 Tax Deduction Tracker for Developers",
  description: "Calculate the financial impact of Section 174 changes and track legislative progress. Built for software developers and dev consultants."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0770ce41-6cac-4550-92a9-144c4a2b0eff"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
