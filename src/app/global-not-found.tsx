import type { Metadata } from "next";
import Link from "next/link";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

// Shown for URLs that match no route at all (the app has two root layouts: /[lang] and /admin).
export const metadata: Metadata = { title: "404 — Page not found · AutoNest" };

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${fontVariables} h-full antialiased`}>
      <body className="min-h-full font-sans">
        <div className="mx-auto max-w-md px-4 py-24 text-center">
          <p className="font-mono text-sm text-brand-600">404</p>
          <h1 className="mt-2 text-2xl font-bold">Page not found</h1>
          <p className="mt-2 text-slate-600">පිටුව හමු නොවීය · பக்கம் கிடைக்கவில்லை</p>
          <div className="mt-6 flex justify-center gap-2">
            <Link href="/en" className="btn-primary">English</Link>
            <Link href="/si" className="btn-secondary">සිංහල</Link>
            <Link href="/ta" className="btn-secondary">தமிழ்</Link>
          </div>
        </div>
      </body>
    </html>
  );
}
