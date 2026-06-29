import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Prime Property - Solusi Properti Terpercaya",
    template: "%s | Prime Property",
  },
  description:
    "Prime Property - Solusi Properti Terpercaya untuk Investasi dan Hunian. Temukan properti impian Anda bersama kami.",
  keywords: ["properti", "real estate", "investasi", "hunian", "ruko", "villa", "Indonesia"],
  authors: [{ name: "Prime Property" }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: process.env.NEXT_PUBLIC_SITE_URL,
    siteName: "Prime Property",
    title: "Prime Property - Solusi Properti Terpercaya",
    description:
      "Solusi Properti Terpercaya untuk Investasi dan Hunian. Temukan properti impian Anda.",
    images: [
      {
        url: "/logo.jpg",
        width: 1200,
        height: 630,
        alt: "Prime Property",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={inter.variable} data-scroll-behavior="smooth">
      <body className="antialiased">
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#1A1A1A",
              color: "#FFFFFF",
              border: "1px solid #C9A961",
            },
          }}
        />
      </body>
    </html>
  );
}
