"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, CheckCircle, ShieldCheck } from "lucide-react";
import { CrayonUnderline } from "@/components/ui/CrayonMarks";

export default function ReviewsAndFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const containerRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const reviewsGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { y: 35, opacity: 0 },
          {
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 85%",
              once: true,
            },
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
          }
        );
      }

      if (reviewsGridRef.current) {
        gsap.fromTo(
          reviewsGridRef.current.children,
          { y: 35, opacity: 0, scale: 0.97 },
          {
            scrollTrigger: {
              trigger: reviewsGridRef.current,
              start: "top 82%",
              once: true,
            },
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.65,
            stagger: 0.055,
            ease: "power3.out",
          }
        );
      }
      });

      // Reduced motion: fade only
      mm.add("(prefers-reduced-motion: reduce)", () => {
        const cards = reviewsGridRef.current ? Array.from(reviewsGridRef.current.children) : [];
        const els = [headerRef.current, ...cards].filter(Boolean);
        gsap.fromTo(
          els,
          { opacity: 0 },
          {
            scrollTrigger: { trigger: containerRef.current, start: "top 85%", once: true },
            opacity: 1,
            duration: 0.5,
            stagger: 0.04,
            ease: "power2.out",
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const reviews = [
    {
      name: "Dimas Anggara",
      role: "Creative Director, Jakarta",
      rating: 5,
      date: "2 hari lalu",
      comment:
        "Awalnya penasaran bagaimana mangga, leci, dan jeruk bisa nyatu dalam satu rasa. Begitu dibuka, aroma lecinya langsung semerbak, rasa manis mangga dan asam jeruknya beneran balance. Tidak bikin begah sama sekali.",
    },
    {
      name: "Sarah Wijaya",
      role: "Studio Director, Bali",
      rating: 5,
      date: "5 hari lalu",
      comment:
        "Suka banget sama gerakan Less Plastic-nya. Kaleng aluminiumnya dingin jauh lebih cepat di kulkas. Desainnya juga sleek dan estetik buat dibawa kerja atau nongkrong.",
    },
    {
      name: "Rian Pratama",
      role: "Software Architect, Bandung",
      rating: 5,
      date: "1 minggu lalu",
      comment:
        "Langsung repeat order paket 24 kaleng. Karbonasinya halus banget, manisnya pas dari sari buah asli. Tenggorokan terasa bersih dan segar setelah minum.",
    },
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
    }
  };

  return (
    <>
      {/* Reviews Section: Stark High-Contrast Monochrome */}
      <section
        ref={containerRef}
        id="reviews"
        className="w-full bg-[#FAFAFA] py-28 px-6 md:px-12 border-b-2 border-black"
      >
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div
            ref={headerRef}
            className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
          >
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF2E7E] block mb-2">
                [TESTIMONI PEMBELI]
              </span>
              <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-[#0A0A0A] uppercase relative inline-block">
                KATA MEREKA.
                <CrayonUnderline color="#FF2E7E" className="absolute -bottom-2 left-0 w-full h-3" />
              </h2>
            </div>
            <div className="flex items-center gap-2 text-sm text-[#4B5563] font-mono">
              <div className="flex text-[#0A0A0A]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="font-bold text-[#0A0A0A]">4.9 / 5.0</span>
              <span>(Ulasan Terverifikasi)</span>
            </div>
          </div>

          {/* Reviews Grid: High-Contrast 2px Black Border with Solid Offset Shadows */}
          <div ref={reviewsGridRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((rev, idx) => (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-white border-2 border-black shadow-[5px_5px_0px_0px_#0A0A0A] hover:shadow-[5px_5px_0px_0px_#0066FF] flex flex-col justify-between transition-[box-shadow] duration-200"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex text-[#0A0A0A]">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-xs font-mono text-[#9CA3AF]">{rev.date}</span>
                  </div>

                  <p className="text-sm text-[#4B5563] leading-relaxed mb-6 font-normal">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t-2 border-black/10 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-[#0A0A0A]">
                      {rev.name}
                    </h4>
                    <p className="text-xs text-[#9CA3AF] font-mono">{rev.role}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-[#0066FF] border border-[#0066FF] px-2 py-0.5 rounded-sm">
                    <CheckCircle className="w-3 h-3" />
                    Verified
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Section: Obsidian Monochrome #050505 with Crayon Highlights */}
      <footer className="w-full bg-[#050505] text-white pt-24 pb-12 px-6 md:px-12 border-t-2 border-black">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b-2 border-white/10">
            {/* Col 1-2: Brand Statement (No SODA text) */}
            <div className="lg:col-span-2 space-y-4">
              <span className="font-display font-black text-4xl tracking-tighter text-white">
                CANT.
              </span>
              <p className="text-xs tracking-widest text-[#0066FF] font-bold uppercase font-mono">
                3 BUAH. ZERO PLASTIK.
              </p>
              <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
                Minuman buah inovatif memadukan mangga, leci, dan jeruk dalam satu kaleng aluminium tanpa limbah botol plastik sekali pakai.
              </p>
              <div className="inline-flex items-center gap-2 text-xs text-white border-2 border-white/20 px-3 py-1.5 rounded-md font-mono">
                <ShieldCheck className="w-4 h-4 text-[#0066FF]" />
                <span>100% Infinite Recyclable Aluminium</span>
              </div>
            </div>

            {/* Col 3: Navigation Links */}
            <div>
              <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-white mb-4">
                Navigasi
              </h5>
              <ul className="space-y-2.5 text-sm text-gray-400 font-medium">
                <li>
                  <a href="#hero-section" className="hover:text-white transition-colors">
                    Beranda
                  </a>
                </li>
                <li>
                  <a href="#trio-fusion" className="hover:text-white transition-colors">
                    Harmoni Rasa
                  </a>
                </li>
                <li>
                  <a href="#inside-story" className="hover:text-white transition-colors">
                    Anatomi Kaleng
                  </a>
                </li>
                <li>
                  <a href="#pack-selector" className="hover:text-white transition-colors">
                    Pilihan Paket
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 4: Transparansi & Legal */}
            <div>
              <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-white mb-4">
                Komitmen
              </h5>
              <ul className="space-y-2.5 text-sm text-gray-400 font-medium">
                <li>Sertifikasi Halal & BPOM</li>
                <li>Zero Plastic Guarantee</li>
                <li>Kandungan Buah Alami</li>
                <li>Pengiriman Dingin Terisolasi</li>
              </ul>
            </div>

            {/* Col 5: Newsletter */}
            <div>
              <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-white mb-4">
                Info Batch Baru
              </h5>
              <p className="text-xs text-gray-400 mb-4 leading-relaxed font-mono">
                Daftarkan email untuk update batch produksi kaleng baru.
              </p>

              {subscribed ? (
                <div className="p-3 bg-white/10 border border-[#0066FF] rounded-md text-xs text-[#0066FF] font-mono font-bold">
                  ✓ Anda telah terdaftar.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-2.5">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full px-4 py-3 rounded-full bg-white/10 border-2 border-white/20 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#FF2E7E] transition-colors font-mono"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-full bg-white hover:bg-gray-100 text-[#0A0A0A] py-3 px-4 text-xs font-bold uppercase tracking-wider border-2 border-white shadow-[3px_3px_0px_0px_#FF2E7E] hover:shadow-[2px_2px_0px_0px_#FF2E7E] hover:translate-x-0.5 hover:translate-y-0.5 transition-[transform,box-shadow,background-color] duration-150 cursor-pointer"
                  >
                    Langganan
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4 font-mono">
            <p>© 2026 CANT. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Komitmen <span className="text-white font-bold">Less Plastic</span> untuk bumi yang lebih bersih.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
