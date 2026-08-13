import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster as SonnerToaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BlockExchange Ultra — Next-Gen Crypto Binary Terminal",
  description:
    "BlockExchange Ultra is a next-generation cryptocurrency binary options trading terminal with real-time technical analysis, sub-second execution, and up to 50% payout returns.",
  keywords: [
    "BlockExchange",
    "crypto trading",
    "binary options",
    "Bitcoin",
    "Ethereum",
    "USDT",
    "trading terminal",
  ],
  authors: [{ name: "BlockExchange" }],
  openGraph: {
    title: "BlockExchange Ultra",
    description: "Next-Gen Crypto Binary Trading Terminal",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <SonnerToaster position="top-right" richColors theme="dark" />
      </body>
    </html>
  );
}
