"use client";

import React, { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { useLenis } from "@/components/providers/SmoothScrollProvider";
import { ShoppingBag, Menu, X } from "lucide-react";

export default function Navbar() {
  const { totalCans, openCart } = useCart();
  const lenis = useLenis();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateScrollState = () => {
      const y = window.scrollY;
      // Hysteresis prevents flicker near the threshold
      setIsScrolled((prev) => (prev ? y > 12 : y > 36));
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateScrollState();
      });
    };

    updateScrollState();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: "Harmoni Rasa", href: "#trio-fusion" },
    { label: "Anatomi Kaleng", href: "#inside-story" },
    { label: "Less Plastic", href: "#pack-selector" },
    { label: "Ulasan", href: "#reviews" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (href === "#") {
      lenis.scrollTo(0, { duration: 1.2 });
      return;
    }

    if (href.startsWith("#")) {
      const target = document.querySelector(href);
      if (target) {
        lenis.scrollTo(target as HTMLElement, { offset: -80, duration: 1.2 });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 flex justify-center pointer-events-none transition-[padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        isScrolled ? "pt-3 px-4 sm:px-6" : "pt-0 px-0"
      }`}
    >
      <div
        className={`pointer-events-auto relative w-full flex items-center justify-between transition-[max-width,height,padding,border-radius,background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isScrolled
            ? "max-w-[960px] h-14 px-5 md:px-7 rounded-[32px] bg-white/95 backdrop-blur-md border-2 border-[#0A0A0A] shadow-[4px_4px_0px_0px_#0A0A0A]"
            : "max-w-[100vw] h-20 px-6 md:px-12 rounded-[0px] bg-[#FAFAFA]/90 backdrop-blur-sm border-b border-black/5 shadow-none"
        }`}
      >
        {/* Brand Logo: Clean, stark monochrome CANT. */}
        <a
          href="#"
          onClick={(e) => handleNavClick(e, "#")}
          className={`flex items-center gap-1.5 select-none group cursor-pointer origin-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            isScrolled ? "scale-[0.78]" : "scale-100"
          }`}
          aria-label="CANT. Beranda"
        >
          <span className="font-display font-black tracking-tighter text-3xl md:text-4xl text-[#0A0A0A] group-hover:opacity-80 transition-opacity">
            CANT.
          </span>
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF2E7E] shadow-[1px_1px_0px_0px_#0066FF] inline-block mb-1" />
        </a>

        {/* Desktop Navigation Links: Editorial Stark Monochrome */}
        <nav
          className={`hidden md:flex items-center transition-[gap] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            isScrolled ? "gap-6 lg:gap-7" : "gap-9"
          }`}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`text-xs font-bold uppercase tracking-wider transition-colors relative py-1 group cursor-pointer ${
                isScrolled
                  ? "text-[#1F2937] hover:text-[#0A0A0A]"
                  : "text-[#4B5563] hover:text-[#0A0A0A]"
              }`}
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#0A0A0A] transition-[width] duration-200 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Cart Button & Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            onClick={openCart}
            className={`relative rounded-full bg-[#0A0A0A] hover:bg-black text-white font-bold uppercase tracking-wider transition-[padding,font-size,transform,box-shadow,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none flex items-center shadow-[2px_2px_0px_0px_#FF2E7E] hover:shadow-[3px_3px_0px_0px_#0066FF] active:translate-x-0.5 active:translate-y-0.5 cursor-pointer border border-[#0A0A0A] ${
              isScrolled
                ? "px-3.5 py-1.5 text-[11px] gap-2"
                : "px-5 py-2.5 text-xs gap-2.5"
            }`}
            aria-label="Buka Keranjang"
          >
            <ShoppingBag
              className={`text-white transition-all duration-300 motion-reduce:transition-none ${
                isScrolled ? "w-3.5 h-3.5" : "w-4 h-4"
              }`}
            />
            <span>Keranjang</span>
            <span
              className={`ml-0.5 font-black bg-white text-[#0A0A0A] rounded-full transition-all duration-300 motion-reduce:transition-none ${
                isScrolled ? "px-1.5 py-0 text-[10px]" : "px-2 py-0.5 text-[11px]"
              }`}
            >
              {totalCans}
            </span>
          </button>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#0A0A0A] hover:bg-black/5 rounded-full transition-colors cursor-pointer"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className={isScrolled ? "w-5 h-5" : "w-6 h-6"} />
            ) : (
              <Menu className={isScrolled ? "w-5 h-5" : "w-6 h-6"} />
            )}
          </button>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div
            className={`md:hidden absolute top-full left-0 w-full bg-white flex flex-col gap-3 animate-in slide-in-from-top-3 duration-200 motion-reduce:animate-none ${
              isScrolled
                ? "mt-2.5 rounded-2xl border-2 border-[#0A0A0A] py-4 px-5 shadow-[4px_4px_0px_0px_#0A0A0A]"
                : "border-b-2 border-black py-6 px-6 shadow-2xl"
            }`}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-bold uppercase tracking-wider text-[#0A0A0A] hover:text-[#0066FF] py-2 border-b border-black/10 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
