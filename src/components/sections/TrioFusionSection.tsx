"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CrayonUnderline, CrayonSparkle } from "@/components/ui/CrayonMarks";

export default function TrioFusionSection() {
  const containerRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { y: 30, opacity: 0 },
          {
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 85%",
              once: true,
            },
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
          }
        );
      }

      if (cardsRef.current) {
        gsap.fromTo(
          cardsRef.current.children,
          { y: 40, opacity: 0, scale: 0.97 },
          {
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 80%",
              once: true,
            },
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.65,
            stagger: 0.065,
            ease: "power3.out",
          }
        );
      }
      });

      // Reduced motion: fade only, no translate/scale
      mm.add("(prefers-reduced-motion: reduce)", () => {
        const els = [headerRef.current, ...(cardsRef.current ? Array.from(cardsRef.current.children) : [])].filter(Boolean);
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

  const flavorLayers = [
    {
      id: "lychee",
      role: "Top Note : Aroma Awal",
      name: "Crisp Lychee",
      tagColor: "#FF2E7E",
      cardBorder: "border-2 border-black",
      cardShadow: "shadow-[6px_6px_0px_0px_#FF2E7E]",
      image: "/assets/fruit-lychee.webp",
      desc: "Aroma floral leci segar yang langsung semerbak begitu kaleng dibuka. Sensasi pertama yang membangkitkan selera dengan kelembutan eksotis.",
      notes: ["Ekstrak Leci Alami", "Aroma Floral Semerbak", "Segar & Halus"],
    },
    {
      id: "mango",
      role: "Body Note : Rasa Utama",
      name: "Tropical Mango",
      tagColor: "#0A0A0A",
      cardBorder: "border-2 border-black",
      cardShadow: "shadow-[6px_6px_0px_0px_#0A0A0A]",
      image: "/assets/fruit-mango.webp",
      desc: "Karakter manis legit mangga tropis matang yang mengisi rongga mulut dengan tekstur juicy, kaya rasa, dan kehangatan buah tropis autentik.",
      notes: ["Sari Mangga Matang", "Tekstur Juicy Tebal", "Manis Alami Tropis"],
    },
    {
      id: "orange",
      role: "Finish Note : Sensasi Akhir",
      name: "Zesty Orange",
      tagColor: "#0066FF",
      cardBorder: "border-2 border-black",
      cardShadow: "shadow-[6px_6px_0px_0px_#0066FF]",
      image: "/assets/fruit-orange.webp",
      desc: "Sentuhan asam citrus segar jeruk alami yang menyapu lembut di akhir tegukan. Memberikan sensasi bersih tanpa aftertaste tertinggal.",
      notes: ["Perasan Jeruk Citrus", "Asam Segar Seimbang", "Clean Palate Finish"],
    },
  ];

  return (
    <section
      ref={containerRef}
      id="trio-fusion"
      className="w-full bg-[#FAFAFA] py-28 px-6 md:px-12 border-b-2 border-black relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading: Stark Monochrome with Crayon Accents */}
        <div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF2E7E]">
                [LAPISAN SENSORIK]
              </span>
              <CrayonSparkle color="#FF2E7E" className="w-4 h-4" />
            </div>
            <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-[#0A0A0A] uppercase leading-tight relative inline-block">
              TIGA KARAKTER. SATU KESEGARAN.
              <CrayonUnderline color="#FF2E7E" className="absolute -bottom-2 left-0 w-full h-3" />
            </h2>
          </div>
          <p className="text-sm md:text-base text-[#4B5563] max-w-md leading-relaxed">
            Bukan tiga kaleng berbeda. Seluruh ketiga lapis kelezatan buah ini
            diseduh bersama dalam satu kaleng racikan CANT.
          </p>
        </div>

        {/* 3 Interactive Cards Grid: High-Contrast Monochrome with Crayon Drop Shadows */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {flavorLayers.map((layer) => (
            <div
              key={layer.id}
              className={`rounded-2xl p-8 bg-white ${layer.cardBorder} ${layer.cardShadow} flex flex-col justify-between group relative overflow-hidden transition-transform duration-200 hover:-translate-y-1`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#4B5563]">
                    {layer.role}
                  </span>
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: layer.tagColor }}
                  />
                </div>

                <h3 className="text-2xl md:text-3xl font-black font-display text-[#0A0A0A] mb-3 tracking-tight">
                  {layer.name}
                </h3>
                <p className="text-sm text-[#4B5563] leading-relaxed mb-6 font-normal">
                  {layer.desc}
                </p>

                {/* Flavor Notes */}
                <ul className="space-y-2 mb-8">
                  {layer.notes.map((note, nIdx) => (
                    <li
                      key={nIdx}
                      className="text-xs font-semibold text-[#0A0A0A] flex items-center gap-2"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: layer.tagColor }}
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Floating Fruit Image */}
              <div className="relative w-full h-40 flex items-center justify-center mt-4">
                <div className="relative w-36 h-36 transition-transform duration-500 group-hover:scale-105 group-hover:rotate-6 filter drop-shadow-md">
                  <Image
                    src={layer.image}
                    alt={layer.name}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
