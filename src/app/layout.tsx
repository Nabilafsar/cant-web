import type { Metadata, Viewport } from "next";
import { Montserrat, Poppins } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";

const montserrat = Montserrat({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["800", "900"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAFAFA",
};

export const metadata: Metadata = {
  title: "CANT — Tropical Trio Canned Soda | Less Plastic",
  description:
    "Minuman soda buah kaleng eksklusif memadukan mangga, leci, dan jeruk dalam kemasan kaleng aluminium 100% bebas plastik.",
  keywords: [
    "cant soda",
    "tropical trio",
    "canned soda",
    "less plastic",
    "mangga leci jeruk",
    "eco friendly beverage",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${montserrat.variable} ${poppins.variable} antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAFAFA] text-[#111827]">
        <SmoothScrollProvider>
          <CartProvider>
            <Navbar />
            <CartDrawer />
            {children}
          </CartProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
