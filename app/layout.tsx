import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RSC Security Auditor | Detect Next.js & React Vulnerabilities",
  description: "Secure your stack. Audit your package.json for critical React Server Components (RSC) and Next.js vulnerabilities including CVE-2025-66478 and CVE-2025-55184. 100% Client-side processing.",
  keywords: [
    "Next.js Security",
    "React Vulnerability Scanner",
    "CVE-2025-66478",
    "CVE-2025-55184",
    "RSC Audit",
    "Package.json Analyzer",
    "Web Security"
  ],
  authors: [{ name: "Abdullah Özkaya" }],
  openGraph: {
    title: "RSC Security Auditor",
    description: "Check your Next.js project for critical security flaws instantly.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RSC Security Auditor",
    description: "Don't let CVE-2025-66478 crash your server. Check your package.json now.",
  },
  icons: {
    icon: "/icon.svg", 
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-gray-200 selection:bg-white selection:text-black`}
      >
        {children}
      </body>
    </html>
  );
}