"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles, Recycle, Zap } from "lucide-react";
import { CrayonUnderline } from "@/components/ui/CrayonMarks";

export default function ValuePropSection() {
  const containerRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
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

      if (rowsRef.current) {
        gsap.fromTo(
          rowsRef.current.children,
          { y: 40, opacity: 0 },
          {
            scrollTrigger: {
              trigger: rowsRef.current,
              start: "top 80%",
              once: true,
            },
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const standards = [
    {
      num: "01",
      tag: "SARI BUAH ASLI",
      tagBorder: "border-[#FF2E7E]",
      tagText: "text-[#FF2E7E]",
      tagShadow: "shadow-[2px_2px_0px_0px_#FF2E7E]",
      icon: Sparkles,
      title: "Perpaduan 3 Buah Tropis",
      desc: "Manis legit mangga matang, harum floral leci, dan asam segar jeruk citrus alami diseduh bersama dalam satu resep seimbang tanpa sirup pemanis buatan.",
    },
    {
      num: "02",
      tag: "LESS PLASTIC",
      tagBorder: "border-[#0066FF]",
      tagText: "text-[#0066FF]",
      tagShadow: "shadow-[2px_2px_0px_0px_#0066FF]",
      icon: Recycle,
      title: "100% Aluminium Kaleng Daur Ulang",
      desc: "Komitmen tegas menolak botol plastik sekali pakai. Kaleng aluminium dapat didaur ulang tanpa batas dan mendinginkan minuman 2x lebih cepat di dalam kulkas.",
    },
    {
      num: "03",
      tag: "MIKRO-SPARKLING",
      tagBorder: "border-black",
      tagText: "text-black",
      tagShadow: "shadow-[2px_2px_0px_0px_#0066FF]",
      icon: Zap,
      title: "Karbonasi Halus Tanpa Begah",
      desc: "Teknologi mikro-karbonasi dirancang presisi untuk memberikan letupan segar di tenggorokan tanpa sensasi kembung atau rasa tidak nyaman di perut.",
    },
  ];

  return (
    <section
      ref={containerRef}
      className="w-full bg-[#FAFAFA] py-28 px-6 md:px-12 border-b-2 border-black"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header: Stark Monochrome with Crayon Underline */}
        <div ref={headerRef} className="mb-20 max-w-2xl">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0066FF] block mb-2">
            [STANDAR FORMULASI]
          </span>
          <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-[#0A0A0A] uppercase leading-tight relative inline-block">
            TIGA STANDAR UTAMA.
            <CrayonUnderline color="#0066FF" className="absolute -bottom-2 left-0 w-full h-3" />
          </h2>
          <p className="mt-5 text-[#4B5563] text-sm md:text-base leading-relaxed">
            Diformulasikan secara cermat untuk pecinta rasa autentik dan kepedulian nyata terhadap lingkungan.
          </p>
        </div>

        {/* Editorial Rows: High-Contrast Monochrome Layout (No Generic AI Cards) */}
        <div ref={rowsRef} className="space-y-0 border-t-2 border-black">
          {standards.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="py-10 md:py-12 border-b-2 border-black/10 flex flex-col md:flex-row md:items-start justify-between gap-6 group hover:bg-black/[0.015] transition-colors px-2 md:px-4"
              >
                {/* Left: Index & Crayon Tag */}
                <div className="flex items-center md:items-start gap-4 md:w-1/4">
                  <span className="font-display font-black text-4xl md:text-5xl text-[#0A0A0A] tracking-tighter">
                    {item.num}
                  </span>
                  <div
                    className={`inline-flex items-center gap-1 px-3 py-1 bg-white border-2 ${item.tagBorder} ${item.tagText} ${item.tagShadow} text-[10px] font-mono font-bold tracking-wider rounded-md`}
                  >
                    <Icon className="w-3 h-3" />
                    <span>{item.tag}</span>
                  </div>
                </div>

                {/* Center / Right: Title and Clean Description */}
                <div className="md:w-3/4 max-w-2xl">
                  <h3 className="text-xl md:text-2xl font-bold font-display text-[#0A0A0A] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm md:text-base text-[#4B5563] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
