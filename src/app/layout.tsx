import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Top Quality Consulting",
  description: "Top Quality Consulting in Southern California",
  icons: {
    shortcut: "/logos/favicon.ico",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#262626] text-black fade-in`}>{children}</body>
    </html>
  );
}