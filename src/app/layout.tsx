import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "パチンコ収支管理",
  description: "パチンコ・パチスロの収支を記録して分析する個人用ツール",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body className="min-h-screen">
        <header className="border-b border-slate-200 bg-white">
          <nav className="mx-auto flex max-w-5xl items-center gap-6 px-4 py-3">
            <Link href="/" className="text-lg font-bold text-slate-900">
              🎯 収支管理
            </Link>
            <div className="flex gap-4 text-sm font-medium text-slate-600">
              <Link href="/" className="hover:text-slate-900">
                ダッシュボード
              </Link>
              <Link href="/records" className="hover:text-slate-900">
                記録一覧
              </Link>
              <Link href="/trends" className="hover:text-slate-900">
                傾向記録
              </Link>
            </div>
            <Link
              href="/trends/new"
              className="ml-auto rounded-md bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white hover:bg-slate-700"
            >
              ＋ 日次記録
            </Link>
          </nav>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
