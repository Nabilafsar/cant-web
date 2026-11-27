"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import { CrayonUnderline, CrayonSparkle, CrayonLoop } from "@/components/ui/CrayonMarks";

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const pinTargetRef = useRef<HTMLDivElement>(null);
  const section1DecorRef = useRef<HTMLDivElement>(null);
  const canRef = useRef<HTMLDivElement>(null);
  const section2ContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // 1. Desktop View (>= 768px): Pinned Inner Wrapper, Rolling Can Animation
      mm.add("(min-width: 768px)", () => {
        if (!pinTargetRef.current || !containerRef.current) return;

        // Initial Setup
        if (section2ContentRef.current) {
          gsap.set(section2ContentRef.current, {
            opacity: 0,
            y: 80,
          });
        }

        // Pinned Timeline: Pin the inner wrapper, NOT the root section!
        // end: +=130% — reduced from +=170% to eliminate dead scroll at the end
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=130%",
            pin: pinTargetRef.current,
            scrub: 0.8,
            anticipatePin: 1,
          },
        });

        // Step 1: Section 1 crayon list decorations fade & recede upwards
        if (section1DecorRef.current) {
          tl.to(
            section1DecorRef.current,
            {
              y: -80,
              opacity: 0,
              ease: "power2.out",
            },
            0
          );
        }

        // Step 2: The Can rolls realistically — grows slightly as it parks on the left
        if (canRef.current) {
          tl.to(
            canRef.current,
            {
              x: "-25vw",
              y: "2.5vh",
              rotation: -360,
              scale: 1.35,
              ease: "power2.inOut",
            },
            0.06
          );
        }

        // Step 3: Section 2 content — moved earlier (0.32) to close gap between can landing & text reveal
        if (section2ContentRef.current) {
          tl.to(
            section2ContentRef.current,
            {
              opacity: 1,
              y: 0,
              ease: "power3.out",
            },
            0.32
          );
        }
      });

      // 2. Mobile View (< 768px): Adapted Rolling Motion
      mm.add("(max-width: 767px)", () => {
        if (!pinTargetRef.current || !containerRef.current) return;

        if (section2ContentRef.current) {
          gsap.set(section2ContentRef.current, {
            opacity: 0,
            y: 60,
          });
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=120%",
            pin: pinTargetRef.current,
            scrub: 0.8,
            anticipatePin: 1,
          },
        });

        if (section1DecorRef.current) {
          tl.to(
            section1DecorRef.current,
            {
              y: -50,
              opacity: 0,
              ease: "power2.out",
            },
            0
          );
        }

        if (canRef.current) {
          tl.to(
            canRef.current,
            {
              x: "-8vw",
              y: "-16vh",
              scale: 1.05,
              rotation: -360,
              ease: "power2.inOut",
            },
            0.06
          );
        }

        if (section2ContentRef.current) {
          tl.to(
            section2ContentRef.current,
            {
              opacity: 1,
              y: 0,
              ease: "power3.out",
            },
            0.32
          );
        }
      });

      // 3. Reduced Motion — keep only opacity fade, no position/rotation changes
      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (section1DecorRef.current) {
          gsap.set(section1DecorRef.current, { opacity: 1 });
        }
        if (section2ContentRef.current) {
          gsap.set(section2ContentRef.current, { opacity: 0, y: 0 });
          gsap.to(section2ContentRef.current, {
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 60%",
              once: true,
            },
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const standards = [
    {
      num: "01",
      tag: "SARI BUAH ASLI",
      tagBorder: "border-[#FF2E7E]",
      tagText: "text-[#FF2E7E]",
      title: "Perpaduan 3 Buah Tropis",
      desc: "Manis legit mangga matang, harum floral leci, dan asam segar jeruk citrus alami diseduh bersama dalam satu resep seimbang tanpa sirup pemanis buatan.",
    },
    {
      num: "02",
      tag: "LESS PLASTIC",
      tagBorder: "border-[#0066FF]",
      tagText: "text-[#0066FF]",
      title: "100% Kaleng Aluminium Daur Ulang",
      desc: "Komitmen tegas menolak botol plastik sekali pakai. Kaleng aluminium dapat didaur ulang tanpa batas dan mendinginkan minuman 2x lebih cepat di kulkas.",
    },
    {
      num: "03",
      tag: "MIKRO-SPARKLING",
      tagBorder: "border-black",
      tagText: "text-black",
      title: "Karbonasi Halus Tanpa Begah",
      desc: "Teknologi mikro-karbonasi dirancang presisi untuk memberikan letupan segar di tenggorokan tanpa sensasi kembung di perut.",
    },
  ];

  return (
    <section
      ref={containerRef}
      id="hero-section"
      className="relative w-full bg-[#FAFAFA] select-none border-b-2 border-black"
    >
      {/* Pinned inner wrapper prevents root <section> reparenting in React DOM */}
      <div
        ref={pinTargetRef}
        className="relative w-full h-screen flex flex-col justify-between overflow-hidden"
      >
        {/* =========================================================================
            SECTION 1: HANYA ADA KALENG DENGAN LIST-LIST KRAYON SEBAGAI HIASAN
            ========================================================================= */}
        <div
          ref={section1DecorRef}
          className="absolute inset-0 pointer-events-none z-10 overflow-hidden will-change-transform"
        >
          {/* Top Left: List-list Garis Krayon Pink & Biru */}
          <div className="absolute top-28 left-8 md:left-24 flex flex-col gap-2.5">
            <div className="w-16 md:w-28 h-1 bg-[#FF2E7E] rounded-full opacity-80" />
            <div className="w-10 md:w-16 h-1 bg-[#0066FF] rounded-full opacity-80" />
            <CrayonSparkle color="#FF2E7E" className="w-6 h-6 mt-1" />
          </div>

          {/* Top Right: List-list Garis Krayon Biru & Pink */}
          <div className="absolute top-28 right-8 md:right-28 flex flex-col items-end gap-2.5">
            <div className="w-20 md:w-32 h-1 bg-[#0066FF] rounded-full opacity-80" />
            <div className="w-12 md:w-20 h-1 bg-[#FF2E7E] rounded-full opacity-80" />
            <CrayonSparkle color="#0066FF" className="w-6 h-6 mt-1" />
          </div>

          {/* Center: List Aksen Krayon di Sekitar Kaleng */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[420px] h-[420px] md:h-[560px] pointer-events-none">
            {/* Sisi Kiri: Garis List Krayon Vertikal Bertingkat */}
            <div className="absolute top-1/4 -left-6 md:-left-12 flex flex-col gap-2 opacity-70">
              <div className="w-4 h-0.5 bg-[#0066FF] -rotate-12" />
              <div className="w-7 h-0.5 bg-[#FF2E7E] -rotate-12" />
              <div className="w-5 h-0.5 bg-[#0066FF] -rotate-12" />
            </div>

            {/* Sisi Kanan: Garis List Krayon Vertikal Bertingkat */}
            <div className="absolute top-1/3 -right-6 md:-right-12 flex flex-col gap-2 opacity-70 items-end">
              <div className="w-7 h-0.5 bg-[#FF2E7E] rotate-12" />
              <div className="w-5 h-0.5 bg-[#0066FF] rotate-12" />
              <div className="w-7 h-0.5 bg-[#FF2E7E] rotate-12" />
            </div>

            {/* Crayon Loop di Bawah Kaleng */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 opacity-40">
              <CrayonLoop color="#FF2E7E" className="w-28 h-10" />
            </div>
          </div>

          {/* Bottom Badge & Petunjuk Scroll */}
          <div className="absolute bottom-14 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-center">
            <div className="flex items-center gap-3">
              <div className="w-8 md:w-14 h-0.5 bg-[#FF2E7E] rounded-full" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#0A0A0A]">
                CANT. TROPICAL TRIO
              </span>
              <div className="w-8 md:w-14 h-0.5 bg-[#0066FF] rounded-full" />
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-black/10 text-[10px] font-mono font-bold uppercase text-[#4B5563] shadow-xs">
              <span>Scroll turun ke bawah</span>
              <ArrowDown className="w-3 h-3 text-[#FF2E7E] animate-bounce" />
            </div>
          </div>
        </div>

        {/* =========================================================================
            THE ROLLING CAN (KALENG DI TENGAH YANG MENGGELINDING TURUN KE BAWAH)
            ========================================================================= */}
        <div
          ref={canRef}
          className="absolute top-[48%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-[240px] h-[360px] md:w-[320px] md:h-[480px] flex items-center justify-center will-change-transform pointer-events-none"
        >
          <Image
            src="/assets/can-hero.webp"
            alt="CANT Tropical Trio Canned Soda"
            fill
            priority
            sizes="(max-width: 768px) 240px, 320px"
            className="object-contain filter drop-shadow-[0_28px_45px_rgba(0,0,0,0.24)]"
          />
        </div>

        {/* =========================================================================
            SECTION 2: TEKS 3 BUAH. ZERO PLASTIK. RATA KIRI DI TENGAH DENGAN SISI KIRI KOSONG
            ========================================================================= */}
        <div
          ref={section2ContentRef}
          className="absolute inset-0 z-20 w-full h-full flex items-center justify-center will-change-transform pointer-events-none"
        >
          <div className="w-full max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Kolom Kiri: Ruang kosong terencana untuk ditempati kaleng yang membesar */}
            <div className="hidden md:block md:col-span-5 pointer-events-none" aria-hidden="true">
              <div className="w-full h-[500px]" />
            </div>

            {/* Kolom Kanan: Dinaikkan posisinya & ukuran font proporsional */}
            <div className="md:col-span-7 flex flex-col justify-center text-left space-y-3.5 lg:space-y-4 pointer-events-auto pt-10 md:pt-14 lg:pt-16">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="font-mono text-[10px] md:text-[11px] font-bold uppercase tracking-widest text-[#0066FF]">
                    [FORMULA & STANDAR]
                  </span>
                  <CrayonSparkle color="#0066FF" className="w-3.5 h-3.5" />
                </div>

                {/* TULISAN 3 BUAH. ZERO PLASTIK. (Ukuran sedikit diperkecil) */}
                <h2 className="font-display font-black text-[#0A0A0A] text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[0.96] uppercase text-left">
                  3 BUAH.
                  <br />
                  <span className="relative inline-block text-[#0A0A0A]">
                    ZERO PLASTIK.
                    <CrayonUnderline color="#FF2E7E" className="absolute -bottom-1.5 left-0 w-full h-2.5" />
                  </span>
                </h2>

                <p className="mt-2.5 text-[#4B5563] text-xs md:text-sm leading-relaxed max-w-md text-left">
                  Harmoni manis legit mangga matang, harum floral leci, dan asam segar jeruk citrus alami dalam kaleng aluminium 100% bebas limbah botol plastik sekali pakai.
                </p>
              </div>

              {/* 3 Pillars Editorial List: Rata Kiri, Rapi, Lebih Kompak */}
              <div className="space-y-2 pt-2 border-t-2 border-black">
                {standards.map((item, idx) => (
                  <div
                    key={idx}
                    className="py-1.5 border-b border-black/10 flex items-start gap-3 group"
                  >
                    <span className="font-mono font-bold text-sm md:text-base text-[#0A0A0A] tracking-tight shrink-0 mt-0.5 w-5">
                      {item.num}
                    </span>
                    <div className="space-y-0.5 text-left min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-xs sm:text-sm font-bold font-display text-[#0A0A0A]">
                          {item.title}
                        </h3>
                        <span
                          className={`text-[9px] font-mono font-bold uppercase px-1.5 py-0.2 border ${item.tagBorder} ${item.tagText} rounded-xs shrink-0`}
                        >
                          {item.tag}
                        </span>
                      </div>
                      <p className="text-[11px] md:text-xs text-[#4B5563] leading-relaxed text-left">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action CTAs: Rata Kiri & Kompak */}
              <div className="pt-1.5 flex flex-wrap items-center gap-3">
                <a
                  href="#pack-selector"
                  className="rounded-full bg-[#0A0A0A] hover:bg-black text-white px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider border-2 border-[#0A0A0A] shadow-[4px_4px_0px_0px_#FF2E7E] hover:shadow-[2px_2px_0px_0px_#FF2E7E] hover:translate-x-0.5 hover:translate-y-0.5 transition-[transform,box-shadow,background-color] duration-150 flex items-center gap-2 group cursor-pointer"
                >
                  <span>Pilih Paket Kaleng</span>
                  <ArrowDown className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-y-0.5" />
                </a>
                <a
                  href="#trio-fusion"
                  className="rounded-full bg-white hover:bg-black/5 text-[#0A0A0A] px-4.5 py-2.5 text-[11px] font-bold uppercase tracking-wider border-2 border-[#0A0A0A] shadow-[4px_4px_0px_0px_#0066FF] hover:shadow-[2px_2px_0px_0px_#0066FF] hover:translate-x-0.5 hover:translate-y-0.5 transition-[transform,box-shadow,background-color] duration-150 cursor-pointer"
                >
                  Harmoni Rasa
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
