export default function Faq() {
  const faqs = [
    {
      question: "Bagaimana cara mendeploy proyek ini ke Vercel?",
      answer:
        "Sangat mudah! Buat repository baru di GitHub, push folder 'cant-web' ke repository tersebut, lalu buka vercel.com dan klik 'Add New Project' -> Import repository Anda. Vercel akan secara otomatis mengenali framework Next.js dan melakukan build & deploy.",
    },
    {
      question: "Apakah proyek ini sudah mendukung Tailwind CSS versi terbaru?",
      answer:
        "Ya, proyek ini dikonfigurasikan dengan Tailwind CSS dan Next.js Turbopack sehingga proses kompilasi styling berlangsung instan dan ringan.",
    },
    {
      question: "Bisakah saya menggunakan custom domain (misalnya namadomain.com)?",
      answer:
        "Tentu saja. Setelah deploy di Vercel, masuk ke Settings -> Domains pada dashboard project Vercel Anda dan ikuti panduan DNS untuk menambahkan domain kustom Anda secara gratis beserta sertifikat SSL otomatis.",
    },
    {
      question: "Bagaimana cara mengubah konten tulisan dan logo?",
      answer:
        "Anda dapat mengedit file di folder 'src/components/' (seperti Hero.tsx, Features.tsx, Navbar.tsx) untuk mengganti teks, icon, maupun tautan sesuai brand landing page Anda.",
    },
  ];

  return (
    <section id="faq" className="py-24 bg-slate-900/40 relative">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center">
          <h2 className="text-xs font-semibold tracking-wider uppercase text-indigo-400">
            Pertanyaan Umum
          </h2>
          <p className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Frequently Asked Questions (FAQ)
          </p>
        </div>

        <div className="mt-12 space-y-6">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-800 bg-slate-950/70 p-6 transition-colors hover:border-slate-700"
            >
              <h3 className="text-lg font-semibold text-white">
                {faq.question}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
