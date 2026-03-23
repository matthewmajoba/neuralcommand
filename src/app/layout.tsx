import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NEURAL COMMAND // AEGIS",
  description: "Project AEGIS - Strategic Command Simulation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#000a00] text-[#00ff41] min-h-screen font-mono`}>{children}</body>
    </html>
  );
}
