import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
const inter = Inter({ subsets: ["latin"] });
export const metadata: Metadata = { title: "양유상의 포트폴리오", description: "Next.js와 AI를 활용한 대학생 개발자 포트폴리오" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className={inter.className}><Navbar /><main className="pt-16 min-h-screen bg-gray-50 dark:bg-slate-950 dark:text-white">{children}</main></body>
    </html>
  );
}