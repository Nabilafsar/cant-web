export default function Features() {
  const features = [
    {
      title: "Next.js App Router",
      description:
        "Arsitektur modern dengan React Server Components untuk rendering super cepat dan optimalisasi otomatis.",
      icon: (
        <svg className="h-6 w-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      title: "Tailwind CSS Modern",
      description:
        "Styling elegan berbasis utilitas kelas dunia untuk tampilan yang estetik, responsif, dan mudah dikustomisasi.",
      icon: (
        <svg className="h-6 w-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ),
    },
    {
      title: "Zero-Config Vercel Deploy",
      description:
        "Tinggal hubungkan repository GitHub ke akun Vercel Anda, dan landing page akan terdeploy otomatis secara global.",
      icon: (
        <svg className="h-6 w-6 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 00-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      ),
    },
    {
      title: "100% Responsif & Mobile-First",
      description:
        "Tampilan sempurna di semua ukuran layar: smartphone, tablet, laptop, hingga monitor ultra-wide.",
      icon: (
        <svg className="h-6 w-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      title: "TypeScript Penuh",
      description:
        "Pengembangan yang aman, bebas bug runtime, dan auto-completion cerdas dengan dukungan TypeScript bawaan.",
      icon: (
        <svg className="h-6 w-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
    },
    {
      title: "SEO & Social Sharing Siap Pakai",
      description:
        "Dilengkapi metadata otomatis, Open Graph, dan struktur HTML semantik untuk peringkat Google yang optimal.",
      icon: (
        <svg className="h-6 w-6 text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      ),
    },
  ];

  return (
    <section id="fitur" className="py-24 bg-slate-900/40 relative">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-xs font-semibold tracking-wider uppercase text-indigo-400">
            Fitur Utama
          </h2>
          <p className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Semua yang Anda Butuhkan untuk Meluncurkan Landing Page
          </p>
          <p className="mt-4 text-slate-400 text-base">
            Dirancang dengan standar industri web modern agar proyek Anda langsung siap produksi tanpa konfigurasi yang rumit.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="group relative rounded-2xl border border-slate-800 bg-slate-950/60 p-8 transition-all duration-300 hover:border-indigo-500/50 hover:bg-slate-900/60 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800/80 group-hover:bg-slate-800 transition-colors">
                {feature.icon}
              </div>
              <h3 className="mt-6 text-xl font-semibold text-white">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
