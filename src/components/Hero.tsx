export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-20 pb-28 md:pt-32 md:pb-40">
      {/* Background Glow Effect */}
      <div className="absolute top-1/4 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 h-[450px] w-[650px] rounded-full bg-gradient-to-tr from-indigo-600/30 via-violet-600/20 to-cyan-500/10 blur-[130px] pointer-events-none" />

      <div className="mx-auto max-w-5xl px-6 text-center">
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-950/40 px-4 py-1.5 text-xs font-medium text-indigo-300 backdrop-blur-md">
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
          Siap Dideploy ke Vercel dalam 1-Klik
        </div>

        {/* Main Headline */}
        <h1 className="mt-8 text-4xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl leading-[1.15]">
          Bangun Landing Page Impian Anda Bersama{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-violet-300 to-cyan-400 bg-clip-text text-transparent">
            Cant Web
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-6 max-w-2xl text-base text-slate-300 sm:text-xl leading-relaxed">
          Project starter landing page bertenaga Next.js, Tailwind CSS, dan TypeScript. Dioptimalkan untuk kecepatan kilat, SEO prima, dan integrasi seamless dengan ekosistem Vercel.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#fitur"
            className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-indigo-600/30 transition-all duration-300 hover:from-indigo-500 hover:to-violet-500 hover:shadow-indigo-500/40 hover:-translate-y-0.5 active:translate-y-0"
          >
            Jelajahi Fitur
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/60 px-7 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-sm transition-all duration-300 hover:border-slate-500 hover:bg-slate-800/80 hover:text-white"
          >
            Dokumentasi
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </a>
        </div>

        {/* Metric / Highlights */}
        <div className="mt-16 grid grid-cols-2 gap-4 border-t border-slate-800/80 pt-10 sm:grid-cols-4">
          <div className="p-4">
            <p className="text-3xl font-bold text-white">99.9%</p>
            <p className="mt-1 text-xs text-slate-400">Target Uptime</p>
          </div>
          <div className="p-4">
            <p className="text-3xl font-bold text-indigo-400">&lt; 0.5s</p>
            <p className="mt-1 text-xs text-slate-400">Fast Page Load</p>
          </div>
          <div className="p-4">
            <p className="text-3xl font-bold text-white">100%</p>
            <p className="mt-1 text-xs text-slate-400">SEO & Core Web Vitals</p>
          </div>
          <div className="p-4">
            <p className="text-3xl font-bold text-cyan-400">Zero</p>
            <p className="mt-1 text-xs text-slate-400">Config Vercel Deploy</p>
          </div>
        </div>
      </div>
    </section>
  );
}
