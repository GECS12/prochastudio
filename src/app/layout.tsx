import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PROCHA | Original Art & Prints",
  description: "Original paintings and limited edition prints. Black ink, white paper, occasional blood.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-paper-50`}
      >
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <footer className="border-t border-ink-100 bg-paper-50 py-12">
          <div className="container mx-auto px-4 text-center">
            <p className="text-ink-400 text-xs tracking-[0.15em]">
              © {new Date().getFullYear()} PROCHA. ALL RIGHTS RESERVED.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
