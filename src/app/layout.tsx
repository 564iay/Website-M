import type { Metadata } from "next";
import { Playfair_Display, Poppins, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "react-photo-view/dist/react-photo-view.css";
import { Analytics } from "@vercel/analytics/next";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: "MONALI | Grace in Every Frame",
  description: "A beautiful, elegant cinematic tribute and gallery dedicated to Monali. Explore grace, traditional beauty, and timeless moments.",
  keywords: ["Monali", "Portfolio", "Gallery", "Tribute", "Photography", "Cinematic"],
  metadataBase: new URL("https://monali-tribute.vercel.app"),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "MONALI | Grace in Every Frame",
    description: "A beautiful, elegant cinematic tribute and gallery dedicated to Monali.",
    type: "website",
    url: "https://monali-tribute.vercel.app",
    siteName: "Monali Tribute",
  },
  twitter: {
    card: "summary_large_image",
    title: "MONALI | Grace in Every Frame",
    description: "A beautiful, elegant cinematic tribute and gallery dedicated to Monali.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable} ${cormorant.variable}`}>
      <body className="antialiased font-sans relative">
        <div className="animated-bg pointer-events-none"></div>
        <LenisProvider>
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </LenisProvider>
        <Analytics />
      </body>
    </html>
  );
}
