import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trusted Vaccine Navigator — Swiss Pharmacy Decision Support",
  description:
    "Brand-neutral, deterministic Swiss pharmacy vaccination decision support (BAG/EKIF 2026, KLV 2027, 26 Cantons). Zero patient data stored.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className="min-h-screen bg-[#f6f8fa] text-slate-900 antialiased">{children}</body>
    </html>
  );
}
