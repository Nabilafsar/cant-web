"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { X, Plus, Minus, Trash2, ArrowRight, ShieldCheck, Leaf } from "lucide-react";

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    totalCans,
    totalBottlesSaved,
    totalPlasticGrams,
    subtotal,
    freeShippingThreshold,
    freeShippingProgress,
  } = useCart();

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300"
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white border-l-2 border-black shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
          {/* Header */}
          <div className="p-6 border-b-2 border-black flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-black font-display uppercase tracking-tight text-[#0A0A0A]">
                Keranjang Anda
              </h2>
              <span className="px-2.5 py-0.5 text-xs font-mono font-bold bg-[#0A0A0A] text-white rounded-md">
                {totalCans} KALENG
              </span>
            </div>
            <button
              onClick={closeCart}
              className="p-2 text-[#4B5563] hover:text-[#0A0A0A] hover:bg-black/5 rounded-full transition-colors cursor-pointer"
              aria-label="Tutup Keranjang"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Eco-Impact Banner: High-Contrast Monochrome with Crayon Blue Accent Bar */}
          <div className="px-6 py-4 bg-[#F8FAFC] border-b-2 border-black">
            <div className="p-4 bg-white rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#0066FF] flex items-start gap-3">
              <div className="w-1.5 self-stretch rounded-full bg-[#0066FF] shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0A0A0A] flex items-center gap-1.5 font-mono">
                  <Leaf className="w-3.5 h-3.5 text-[#0066FF]" />
                  Dampak Nyata Less Plastic
                </p>
                <p className="text-xs text-[#4B5563] mt-1 leading-relaxed">
                  Pesanan ini menyelamatkan{" "}
                  <strong className="text-[#0A0A0A] font-bold">
                    {totalBottlesSaved} botol plastik
                  </strong>{" "}
                  sekali pakai ({totalPlasticGrams}g sampah plastik dihindari).
                </p>
              </div>
            </div>

            {/* Free Shipping Meter with Crayon Blue Progress */}
            <div className="mt-3">
              <div className="flex justify-between text-xs text-[#4B5563] font-mono font-medium mb-1">
                <span>
                  {freeShippingProgress >= 100
                    ? "🎉 Anda mendapatkan Gratis Ongkir!"
                    : `Tambah ${formatRupiah(
                        Math.max(0, freeShippingThreshold - subtotal)
                      )} lagi untuk Gratis Ongkir`}
                </span>
                <span>{freeShippingProgress}%</span>
              </div>
              <div className="w-full h-2 bg-black/10 rounded-full overflow-hidden border border-black/20">
                <div
                  className="h-full bg-[#0066FF] transition-all duration-500"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-[#9CA3AF]">
                <p className="text-base font-bold text-[#0A0A0A]">
                  Keranjang masih kosong
                </p>
                <p className="text-xs mt-1 text-[#4B5563] font-mono">
                  Pilih paket kaleng untuk menikmati kesegaran 3 buah tropis.
                </p>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-xl border-2 border-black bg-[#FAFAFA] shadow-[3px_3px_0px_0px_#0A0A0A] flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-16 rounded-lg bg-white border border-black/10 flex items-center justify-center p-2 relative shrink-0">
                      <Image
                        src="/assets/can-hero.webp"
                        alt={item.name}
                        width={60}
                        height={60}
                        className="object-contain max-h-full"
                      />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#0A0A0A]">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#4B5563] font-mono mt-0.5">
                        {formatRupiah(item.price)}
                      </p>
                      <span className="inline-block mt-1 text-[10px] font-mono font-bold text-[#0066FF]">
                        - {item.plasticAvoidedGrams * item.quantity}g Sampah Plastik
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-[#9CA3AF] hover:text-[#FF2E7E] transition-colors p-1 cursor-pointer"
                      aria-label="Hapus item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <div className="flex items-center border-2 border-black rounded-full bg-white px-2 py-0.5 gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1 text-[#4B5563] hover:text-[#0A0A0A] active:scale-90 cursor-pointer"
                        aria-label="Kurangi kuantitas"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold text-[#0A0A0A] w-4 text-center font-mono">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1 text-[#4B5563] hover:text-[#0A0A0A] active:scale-90 cursor-pointer"
                        aria-label="Tambah kuantitas"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout: Stark Monochrome Black with Crayon Pink Shadow */}
          <div className="p-6 border-t-2 border-black bg-white space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-[#4B5563] font-mono uppercase text-xs">Total Pembayaran</span>
              <span className="text-2xl font-black text-[#0A0A0A] font-display">
                {formatRupiah(subtotal)}
              </span>
            </div>

            <button
              disabled={items.length === 0}
              onClick={() => {
                alert(
                  `Menuju ke pembayaran untuk ${totalCans} kaleng CANT (${formatRupiah(
                    subtotal
                  )}). Terima kasih telah mendukung gerakan Less Plastic!`
                );
              }}
              className="w-full rounded-full bg-[#0A0A0A] hover:bg-black text-white py-4 px-6 font-bold text-xs uppercase tracking-wider border-2 border-[#0A0A0A] shadow-[4px_4px_0px_0px_#FF2E7E] hover:shadow-[2px_2px_0px_0px_#FF2E7E] hover:translate-x-0.5 hover:translate-y-0.5 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group cursor-pointer"
            >
              <span>Lanjut ke Pembayaran</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-[#4B5563] font-mono">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0066FF]" />
              <span>Garansi kesegaran 100% kaleng aluminium daur ulang</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
