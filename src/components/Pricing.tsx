export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      badge: "Untuk Personal",
      price: "Rp 0",
      description: "Cocok untuk eksplorasi dan portofolio personal.",
      features: [
        "1 Proyek Landing Page",
        "Deploy Vercel Hobby (Gratis)",
        "Komponen Dasar & Responsif",
        "Dukungan Komunitas",
      ],
      popular: false,
      ctaText: "Mulai Gratis",
    },
    {
      name: "Professional",
      badge: "Paling Populer",
      price: "Rp 299.000",
      description: "Pilihan terbaik untuk startup, UMKM, dan produk digital.",
      features: [
        "Desain Kustom Lengkap",
        "Optimasi SEO & Performa",
        "Custom Domain Setup Vercel",
        "Integrasi Form Kontak & Analytics",
        "Prioritas Support",
      ],
      popular: true,
      ctaText: "Pilih Professional",
    },
    {
      name: "Enterprise",
      badge: "Kustomisasi Penuh",
      price: "Hubungi Kami",
      description: "Solusi skala besar dengan integrasi sistem dan SLA.",
      features: [
        "Multiple Landing Pages",
        "Integrasi CMS & Backend",
        "Dedicated Developer Support",
        "Audit Keamanan & Kecepatan",
        "Garansi Uptime 99.99%",
      ],
      popular: false,
      ctaText: "Konsultasi Sekarang",
    },
  ];

  return (
    <section id="harga" className="py-24 relative">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-xs font-semibold tracking-wider uppercase text-indigo-400">
            Paket & Investasi
          </h2>
          <p className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Pilihan Fleksibel Sesuai Kebutuhan Anda
          </p>
          <p className="mt-4 text-slate-400 text-base">
            Mulai dari proyek gratis hingga solusi kustom perusahaan, semua dapat disesuaikan dengan mudah.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3 items-stretch">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative flex flex-col justify-between rounded-2xl border p-8 transition-all duration-300 ${
                plan.popular
                  ? "border-indigo-500 bg-gradient-to-b from-slate-900 to-indigo-950/40 shadow-2xl shadow-indigo-500/20 scale-105 z-10"
                  : "border-slate-800 bg-slate-950/60 hover:border-slate-700"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 px-3 py-1 text-xs font-semibold text-white shadow-md">
                  {plan.badge}
                </div>
              )}

              <div>
                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                <p className="mt-2 text-xs text-slate-400">{plan.description}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                </div>

                <ul className="mt-8 space-y-3.5 text-sm text-slate-300">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-3">
                      <svg
                        className="h-4 w-4 text-indigo-400 shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  className={`w-full rounded-xl py-3 text-sm font-semibold transition-all duration-200 ${
                    plan.popular
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-500 active:scale-95"
                      : "border border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  {plan.ctaText}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
