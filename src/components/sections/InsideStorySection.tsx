"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CrayonUnderline } from "@/components/ui/CrayonMarks";

export default function InsideStorySection() {
  const containerRef = useRef<HTMLElement>(null);
  const pinTargetRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canRef = useRef<HTMLDivElement>(null);
  const mangoRef = useRef<HTMLDivElement>(null);
  const lycheeRef = useRef<HTMLDivElement>(null);
  const orangeRef = useRef<HTMLDivElement>(null);
  const splashRef = useRef<HTMLDivElement>(null);
  const svgLine1Ref = useRef<SVGPathElement>(null);
  const svgLine2Ref = useRef<SVGPathElement>(null);
  const svgLine3Ref = useRef<SVGPathElement>(null);
  const svgLine4Ref = useRef<SVGPathElement>(null);
  const mobileGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // 1. Desktop View (>= 768px): Pinning Inner Wrapper & Radial Exploded Scrub Animation
      mm.add("(min-width: 768px)", () => {
        if (!pinTargetRef.current || !containerRef.current) return;

        // Set initial state for desktop exploded items
        gsap.set([mangoRef.current, lycheeRef.current, orangeRef.current, splashRef.current], {
          x: 0,
          y: 0,
          opacity: 0,
          scale: 0.8,
        });

        const lines = [
          svgLine1Ref.current,
          svgLine2Ref.current,
          svgLine3Ref.current,
          svgLine4Ref.current,
        ];
        lines.forEach((line) => {
          if (line) {
            gsap.set(line, {
              strokeDasharray: 280,
              strokeDashoffset: 280,
              opacity: 0,
            });
          }
        });

        // Pin inner wrapper (pinTargetRef), NOT the root section!
        // end: +=120% — reduced from +=160% to eliminate dead scroll after explosion completes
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

        // Can subtle scale
        if (canRef.current) {
          tl.to(
            canRef.current,
            {
              scale: 1.05,
              ease: "none",
            },
            0
          );
        }

        // 1. Mango expands Top-Left: x: -240, y: -130, rotate: -20
        if (mangoRef.current) {
          tl.to(
            mangoRef.current,
            {
              x: -240,
              y: -130,
              rotation: -20,
              opacity: 1,
              scale: 1,
              ease: "power2.out",
            },
            0.05
          );
        }

        // 2. Lychee expands Top-Right: x: 240, y: -120, rotate: 25
        if (lycheeRef.current) {
          tl.to(
            lycheeRef.current,
            {
              x: 240,
              y: -120,
              rotation: 25,
              opacity: 1,
              scale: 1,
              ease: "power2.out",
            },
            0.05
          );
        }

        // 3. Orange expands Bottom-Left: x: -220, y: 130, rotate: 15
        if (orangeRef.current) {
          tl.to(
            orangeRef.current,
            {
              x: -220,
              y: 130,
              rotation: 15,
              opacity: 1,
              scale: 1,
              ease: "power2.out",
            },
            0.08
          );
        }

        // 4. Soda Splash expands Bottom-Right: x: 220, y: 110, scale: 1.15
        if (splashRef.current) {
          tl.to(
            splashRef.current,
            {
              x: 220,
              y: 110,
              scale: 1.15,
              opacity: 1,
              ease: "power2.out",
            },
            0.08
          );
        }

        // Animate SVG Annotation Lines (strokeDashoffset from 280 -> 0)
        lines.forEach((line) => {
          if (line) {
            tl.to(
              line,
              {
                strokeDashoffset: 0,
                opacity: 1,
                ease: "none",
              },
              0.2
            );
          }
        });
      });

      // 2. Mobile View (< 768px): No Pinning, Smooth Staggered Scroll Reveal
      mm.add("(max-width: 767px)", () => {
        if (mobileGridRef.current) {
          gsap.fromTo(
            mobileGridRef.current.children,
            { y: 35, opacity: 0 },
            {
              scrollTrigger: {
                trigger: mobileGridRef.current,
                start: "top 85%",
                once: true,
              },
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.06,
              ease: "power3.out",
            }
          );
        }
      });

      // 3. Reduced motion: fade only, no pinning, no position/scale movement
      mm.add("(prefers-reduced-motion: reduce)", () => {
        const fruitsEls = [mangoRef.current, lycheeRef.current, orangeRef.current, splashRef.current].filter(Boolean);
        gsap.set(fruitsEls, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 0 });
        gsap.to(fruitsEls, {
          scrollTrigger: { trigger: containerRef.current, start: "top 75%", once: true },
          opacity: 1,
          duration: 0.5,
          stagger: 0.06,
          ease: "power2.out",
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const ingredients = [
    {
      name: "Sari Mangga Matang",
      image: "/assets/fruit-mango.webp",
      desc: "Manis alami mangga tropis",
      shadow: "shadow-[3px_3px_0px_0px_#0066FF]",
    },
    {
      name: "Ekstrak Leci Segar",
      image: "/assets/fruit-lychee.webp",
      desc: "Aroma floral lembut eksotis",
      shadow: "shadow-[3px_3px_0px_0px_#FF2E7E]",
    },
    {
      name: "Perasan Jeruk Asli",
      image: "/assets/fruit-orange.webp",
      desc: "Asam citrus segar pembersih lidah",
      shadow: "shadow-[3px_3px_0px_0px_#0066FF]",
    },
    {
      name: "Air Soda Murni",
      image: "/assets/soda-splash.webp",
      desc: "Mikro-karbonasi sparkling halus",
      shadow: "shadow-[3px_3px_0px_0px_#FF2E7E]",
    },
  ];

  return (
    <section
      ref={containerRef}
      id="inside-story"
      className="relative w-full bg-[#050505] text-white border-b-2 border-black"
    >
      {/* Pinned inner wrapper prevents root <section> reparenting in React DOM */}
      <div
        ref={pinTargetRef}
        className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden py-28 px-6 select-none"
      >
        {/* Header Info: High-Contrast Pure White on Obsidian Canvas */}
        <div className="text-center z-10 mb-10 max-w-xl">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#0066FF] block mb-2">
            [ANATOMI KALENG]
          </span>
          <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-white uppercase relative inline-block">
            THE INSIDE STORY
            <CrayonUnderline color="#0066FF" className="absolute -bottom-2 left-0 w-full h-3" />
          </h2>
          <p className="mt-4 text-xs md:text-sm text-gray-400 font-mono">
            Scroll untuk membedah komposisi bahan alami di dalam kaleng racikan CANT.
          </p>
        </div>

        {/* Desktop Exploded Stage (Hidden on Mobile) */}
        <div
          ref={stageRef}
          className="relative w-full max-w-4xl h-[480px] md:h-[540px] hidden md:flex items-center justify-center"
        >
          {/* SVG Annotation Canvas with Crayon Blue & Pink lines */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-10"
            viewBox="0 0 896 540"
            fill="none"
          >
            {/* Top-Left: Line to Mango (Crayon Blue) */}
            <path
              ref={svgLine1Ref}
              d="M 448 270 L 220 140"
              stroke="#0066FF"
              strokeWidth="3"
              strokeDasharray="280"
              strokeDashoffset="280"
              strokeLinecap="round"
            />
            {/* Top-Right: Line to Lychee (Crayon Pink) */}
            <path
              ref={svgLine2Ref}
              d="M 448 270 L 680 150"
              stroke="#FF2E7E"
              strokeWidth="3"
              strokeDasharray="280"
              strokeDashoffset="280"
              strokeLinecap="round"
            />
            {/* Bottom-Left: Line to Orange (Crayon Blue) */}
            <path
              ref={svgLine3Ref}
              d="M 448 270 L 230 400"
              stroke="#0066FF"
              strokeWidth="3"
              strokeDasharray="280"
              strokeDashoffset="280"
              strokeLinecap="round"
            />
            {/* Bottom-Right: Line to Soda Splash (Crayon Pink) */}
            <path
              ref={svgLine4Ref}
              d="M 448 270 L 660 380"
              stroke="#FF2E7E"
              strokeWidth="3"
              strokeDasharray="280"
              strokeDashoffset="280"
              strokeLinecap="round"
            />
          </svg>

          {/* 1. Element: Mango (Top-Left) */}
          <div
            ref={mangoRef}
            className="absolute z-20 flex flex-col items-end will-change-transform"
          >
            <div className="relative w-36 h-36 filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]">
              <Image
                src="/assets/fruit-mango.webp"
                alt="Sari Mangga Matang"
                fill
                className="object-contain"
              />
            </div>
            <div className="mt-2 text-right px-3 py-1 bg-black border-2 border-white text-xs font-mono font-bold text-white shadow-[3px_3px_0px_0px_#0066FF]">
              Sari Mangga Matang
            </div>
          </div>

          {/* 2. Element: Lychee (Top-Right) */}
          <div
            ref={lycheeRef}
            className="absolute z-20 flex flex-col items-start will-change-transform"
          >
            <div className="relative w-32 h-32 filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]">
              <Image
                src="/assets/fruit-lychee.webp"
                alt="Ekstrak Leci Segar"
                fill
                className="object-contain"
              />
            </div>
            <div className="mt-2 text-left px-3 py-1 bg-black border-2 border-white text-xs font-mono font-bold text-white shadow-[3px_3px_0px_0px_#FF2E7E]">
              Ekstrak Leci Segar
            </div>
          </div>

          {/* 3. Element: Orange (Bottom-Left) */}
          <div
            ref={orangeRef}
            className="absolute z-20 flex flex-col items-end will-change-transform"
          >
            <div className="relative w-36 h-36 filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]">
              <Image
                src="/assets/fruit-orange.webp"
                alt="Perasan Jeruk Asli"
                fill
                className="object-contain"
              />
            </div>
            <div className="mt-2 text-right px-3 py-1 bg-black border-2 border-white text-xs font-mono font-bold text-white shadow-[3px_3px_0px_0px_#0066FF]">
              Perasan Jeruk Asli
            </div>
          </div>

          {/* 4. Element: Soda Splash (Bottom-Right) */}
          <div
            ref={splashRef}
            className="absolute z-20 flex flex-col items-start will-change-transform"
          >
            <div className="relative w-40 h-40 filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]">
              <Image
                src="/assets/soda-splash.webp"
                alt="Air Soda Murni"
                fill
                className="object-contain"
              />
            </div>
            <div className="mt-2 text-left px-3 py-1 bg-black border-2 border-white text-xs font-mono font-bold text-white shadow-[3px_3px_0px_0px_#FF2E7E]">
              Air Karbonasi Murni
            </div>
          </div>

          {/* Central Can */}
          <div
            ref={canRef}
            className="relative z-30 w-64 h-96 flex items-center justify-center filter drop-shadow-[0_25px_50px_rgba(0,0,0,0.95)] will-change-transform"
          >
            <Image
              src="/assets/can-hero.webp"
              alt="CANT Signature Can"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* Mobile Layout (< 768px): Central Can + High-Contrast 2x2 Grid */}
        <div className="md:hidden w-full flex flex-col items-center gap-8 mt-4">
          {/* Mobile Central Can */}
          <div className="relative w-48 h-72 flex items-center justify-center filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)]">
            <Image
              src="/assets/can-hero.webp"
              alt="CANT Signature Can"
              fill
              className="object-contain"
            />
          </div>

          {/* Mobile 4 Ingredients Grid */}
          <div ref={mobileGridRef} className="grid grid-cols-2 gap-4 w-full max-w-sm">
            {ingredients.map((item, idx) => (
              <div
                key={idx}
                className={`p-4 bg-black border-2 border-white/80 ${item.shadow} flex flex-col items-center text-center`}
              >
                <div className="relative w-16 h-16 mb-2">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-contain"
                  />
                </div>
                <h4 className="text-xs font-bold text-white mb-0.5">{item.name}</h4>
                <p className="text-[10px] text-gray-400 font-mono">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
