"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, Snowflake, Trash, Sparkles } from "lucide-react";
import { CrayonUnderline } from "@/components/ui/CrayonMarks";

export default function PackSelectorSection() {
  const { addPackToCart } = useCart();
  const [selectedPack, setSelectedPack] = useState<"TRIO-06" | "TRIO-12" | "TRIO-24">(
    "TRIO-12"
  );

  const containerRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardBoxRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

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

      if (cardBoxRef.current) {
        gsap.fromTo(
          cardBoxRef.current,
          { y: 50, opacity: 0 },
          {
            scrollTrigger: {
              trigger: cardBoxRef.current,
              start: "top 80%",
              once: true,
            },
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
          }
        );
      }
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        const els = [headerRef.current, cardBoxRef.current].filter(Boolean);
        gsap.fromTo(els, { opacity: 0 }, {
          scrollTrigger: { trigger: containerRef.current, start: "top 85%", once: true },
          opacity: 1,
          duration: 0.5,
          stagger: 0.06,
          ease: "power2.out",
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Tactile animation when changing pack selection
  useEffect(() => {
    if (visualRef.current) {
      gsap.fromTo(
        visualRef.current,
        { scale: 0.92, opacity: 0.6 },
        { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.5)" }
      );
    }
  }, [selectedPack]);

  const packData = {
    "TRIO-06": {
      sku: "TRIO-06" as const,
      name: "Starter Pack (6 Kaleng)",
      cans: 6,
      price: 120000,
      pricePerCan: 20000,
      savingsBadge: null,
      plasticAvoided: 150,
      petPlastic: 150,
      desc: "Cocok untuk perkenalan rasa pertama atau stok santai mingguan di kulkas Anda.",
    },
    "TRIO-12": {
      sku: "TRIO-12" as const,
      name: "Crowd Favorite (12 Kaleng)",
      cans: 12,
      price: 220000,
      pricePerCan: 18333,
      savingsBadge: "Paling Laris : Hemat 8%",
      plasticAvoided: 300,
      petPlastic: 300,
      desc: "Paling disukai. Porsi ideal untuk stok kulkas, nikmati bersama teman dan keluarga.",
    },
    "TRIO-24": {
      sku: "TRIO-24" as const,
      name: "Party / Stock Box (24 Kaleng)",
      cans: 24,
      price: 400000,
      pricePerCan: 16666,
      savingsBadge: "Max Eco Impact : Hemat 17%",
      plasticAvoided: 600,
      petPlastic: 600,
      desc: "Hemat maksimal dengan dampak lingkungan terbesar. Siap menemani hari-hari Anda.",
    },
  };

  const current = packData[selectedPack];

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <section
      ref={containerRef}
      id="pack-selector"
      className="w-full bg-[#FAFAFA] py-28 px-6 md:px-12 border-b-2 border-black"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Heading: Stark Monochrome with Crayon Underline */}
        <div ref={headerRef} className="text-center max-w-xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0066FF] block mb-2">
            [PILIHAN KUANTITAS]
          </span>
          <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-[#0A0A0A] uppercase relative inline-block">
            PILIH PAKET DINGIN.
            <CrayonUnderline color="#0066FF" className="absolute -bottom-2 left-0 w-full h-3" />
          </h2>
          <p className="mt-4 text-[#4B5563] text-sm md:text-base">
            Satu resep racikan rasa tropis. Tentukan jumlah kaleng yang pas untuk kulkas Anda.
          </p>
        </div>

        {/* Main Card Container: High-Contrast Monochrome with Solid Drop Shadow */}
        <div
          ref={cardBoxRef}
          className="rounded-3xl bg-white border-2 border-black p-8 md:p-12 shadow-[8px_8px_0px_0px_#0A0A0A]"
        >
          {/* Segmented Control Pill: Bold Monochrome + Crayon Pink Indicator */}
          <div className="grid grid-cols-3 gap-2 p-1.5 rounded-full bg-[#F1F3F5] border-2 border-black max-w-2xl mx-auto mb-12">
            {(["TRIO-06", "TRIO-12", "TRIO-24"] as const).map((sku) => {
              const item = packData[sku];
              const isSelected = selectedPack === sku;
              return (
                <button
                  key={sku}
                  onClick={() => setSelectedPack(sku)}
                  className={`py-3 px-3 md:px-6 rounded-full text-xs md:text-sm font-bold uppercase tracking-wider transition-[transform,box-shadow,background-color,color] duration-150 text-center relative cursor-pointer ${
                    isSelected
                      ? "bg-[#0A0A0A] text-white border border-black shadow-[2px_2px_0px_0px_#FF2E7E]"
                      : "text-[#4B5563] hover:text-[#0A0A0A]"
                  }`}
                >
                  <span>{item.cans} Kaleng</span>
                  {sku === "TRIO-12" && (
                    <span className="hidden sm:inline-block ml-1.5 px-1.5 py-0.2 text-[9px] font-mono bg-[#FF2E7E] text-white rounded-full">
                      BEST
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Pack Content Grid: Visual + Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* Visual Box with Ambient Can Presentation */}
            <div className="relative rounded-2xl bg-[#F8FAFC] border-2 border-black p-8 flex flex-col items-center justify-center min-h-[340px] overflow-hidden group">
              {/* Animated Can Layout Array */}
              <div
                ref={visualRef}
                className="relative z-10 flex items-center justify-center will-change-transform"
              >
                {Array.from({ length: Math.min(3, Math.ceil(current.cans / 4)) }).map(
                  (_, i) => (
                    <div
                      key={i}
                      className="relative w-28 h-44 md:w-36 md:h-56 -mx-4 transition-transform duration-300 filter drop-shadow-xl"
                      style={{
                        transform: `translateY(${i % 2 === 0 ? "0px" : "-10px"}) scale(${
                          i === 1 ? 1.05 : 0.95
                        })`,
                        zIndex: i === 1 ? 2 : 1,
                      }}
                    >
                      <Image
                        src="/assets/can-hero.webp"
                        alt={current.name}
                        fill
                        className="object-contain"
                      />
                    </div>
                  )
                )}
              </div>

              <span className="relative z-10 mt-6 px-4 py-1.5 bg-white border-2 border-black text-xs font-mono font-bold text-[#0A0A0A] shadow-[2px_2px_0px_0px_#0066FF]">
                Isi {current.cans} Kaleng (330ml) : 100% Aluminium
              </span>
            </div>

            {/* Price & Details */}
            <div className="flex flex-col justify-between h-full space-y-6">
              <div>
                {current.savingsBadge && (
                  <span className="inline-block px-3 py-1 bg-[#FF2E7E]/10 border border-[#FF2E7E] text-[#FF2E7E] text-xs font-mono font-bold mb-3">
                    {current.savingsBadge}
                  </span>
                )}
                <h3 className="text-2xl md:text-3xl font-black font-display text-[#0A0A0A]">
                  {current.name}
                </h3>
                <p className="text-sm text-[#4B5563] mt-2 leading-relaxed">
                  {current.desc}
                </p>

                {/* Price Display */}
                <div className="mt-6 flex items-baseline gap-3">
                  <span className="text-3xl md:text-4xl font-black font-display text-[#0A0A0A]">
                    {formatRupiah(current.price)}
                  </span>
                  <span className="text-xs text-[#4B5563] font-mono">
                    ({formatRupiah(current.pricePerCan)} / kaleng)
                  </span>
                </div>
              </div>

              {/* Add to Cart CTA: High-Contrast Monochrome with Crayon Pink Shadow */}
              <button
                onClick={() => addPackToCart(selectedPack)}
                className="w-full rounded-full bg-[#0A0A0A] hover:bg-black text-white py-4 px-8 text-sm font-bold uppercase tracking-wider border-2 border-[#0A0A0A] shadow-[4px_4px_0px_0px_#FF2E7E] hover:shadow-[2px_2px_0px_0px_#FF2E7E] hover:translate-x-0.5 hover:translate-y-0.5 transition-[transform,box-shadow,background-color] duration-150 flex items-center justify-center gap-3 cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5 text-white" />
                <span>Masukkan Paket ke Keranjang</span>
              </button>
            </div>
          </div>

          {/* Comparison Impact Bar: Aluminium vs Botol Plastik PET */}
          <div className="mt-14 pt-10 border-t-2 border-black/10">
            <h4 className="text-sm md:text-base font-black text-[#0A0A0A] font-display uppercase mb-6 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#0066FF]" />
              <span>Dampak Komparasi: Kaleng Aluminium vs. Botol Plastik PET</span>
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Metric 1: Sampah Plastik Dihindari */}
              <div className="p-5 rounded-2xl bg-[#F8FAFC] border-2 border-black space-y-3 shadow-[3px_3px_0px_0px_#0A0A0A]">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-[#0A0A0A] flex items-center gap-1.5 uppercase font-mono">
                    <Trash className="w-4 h-4 text-[#0066FF]" />
                    Sampah Plastik Dihindari
                  </span>
                  <span className="text-[#0066FF] font-mono">
                    Hemat {current.plasticAvoided}g Plastik
                  </span>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] text-[#4B5563] font-mono">
                    <span>CANT Kaleng Aluminium:</span>
                    <strong className="text-[#0066FF]">0 gram Plastik</strong>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-black/10 overflow-hidden border border-black/20">
                    <div className="h-full bg-[#0066FF] w-[2%]" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] text-[#4B5563] font-mono">
                    <span>Jika Pakai Botol PET Plastik:</span>
                    <strong className="text-[#FF2E7E]">{current.petPlastic}g Sampah</strong>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-black/10 overflow-hidden border border-black/20">
                    <div className="h-full bg-[#FF2E7E] w-full" />
                  </div>
                </div>
              </div>

              {/* Metric 2: Waktu Dingin di Kulkas */}
              <div className="p-5 rounded-2xl bg-[#F8FAFC] border-2 border-black space-y-3 shadow-[3px_3px_0px_0px_#0A0A0A]">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-[#0A0A0A] flex items-center gap-1.5 uppercase font-mono">
                    <Snowflake className="w-4 h-4 text-[#0066FF]" />
                    Kecepatan Dingin di Kulkas
                  </span>
                  <span className="text-[#0066FF] font-mono">2x Lebih Cepat</span>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] text-[#4B5563] font-mono">
                    <span>CANT Kaleng Aluminium:</span>
                    <strong className="text-[#0066FF]">15 Menit</strong>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-black/10 overflow-hidden border border-black/20">
                    <div className="h-full bg-[#0066FF] w-[40%]" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] text-[#4B5563] font-mono">
                    <span>Botol Plastik PET Tebal:</span>
                    <strong className="text-[#4B5563]">35+ Menit</strong>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-black/10 overflow-hidden border border-black/20">
                    <div className="h-full bg-black/40 w-[95%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
