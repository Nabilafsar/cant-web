import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-12 text-slate-400">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Logo & Copyright */}
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold tracking-tight text-white">
              Cant<span className="text-indigo-400">Web</span>
            </span>
            <span className="text-xs text-slate-500">
              © 2026 All rights reserved.
            </span>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center gap-6 text-sm">
            <a href="#fitur" className="transition-colors hover:text-white">
              Fitur
            </a>
            <a href="#harga" className="transition-colors hover:text-white">
              Harga
            </a>
            <a href="#faq" className="transition-colors hover:text-white">
              FAQ
            </a>
            <a
              href="https://vercel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-indigo-400"
            >
              Vercel
            </a>
            <a
              href="https://nextjs.org"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-indigo-400"
            >
              Next.js
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-900 pt-6 text-center text-xs text-slate-500">
          Dibangun dengan framework Next.js & Tailwind CSS. Dioptimalkan untuk deployment Vercel.
        </div>
      </div>
    </footer>
  );
}
