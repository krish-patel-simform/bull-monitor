import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SidebarLayout from "@/component/layouts/Sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mini BullMQ Dashboard",
  description: "Real-time dashboard for BullMQ queues",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="h-full flex bg-[#1e1e24] text-white overflow-hidden font-sans">
        <SidebarLayout />
        <main className="flex-1 h-full overflow-y-auto p-8 bg-[#1e1e24]">
          {children}
        </main>
      </body>
    </html>
  );
}
