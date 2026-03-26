import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileBottomNav } from "@/components/MobileBottomNav";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: 'KovaMart - Belanja Mudah dengan Kartu KKS',
    template: '%s | KovaMart',
  },
  description:
    'Platform belanja untuk penerima bantuan sosial pemerintah Indonesia. Dapatkan elektronik dan peralatan rumah tangga berkualitas dengan cicilan 0% bunga.',
  openGraph: {
    title: 'KovaMart - Belanja Mudah dengan Kartu KKS',
    description:
      'Platform belanja untuk penerima bantuan sosial pemerintah Indonesia. Dapatkan elektronik dan peralatan rumah tangga berkualitas dengan cicilan 0% bunga.',
    siteName: 'KovaMart',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KovaMart - Belanja Mudah dengan Kartu KKS',
    description:
      'Platform belanja untuk penerima bantuan sosial pemerintah Indonesia. Dapatkan elektronik dan peralatan rumah tangga berkualitas dengan cicilan 0% bunga.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Providers>
          <Navbar />
          <main className="flex-1 pb-16 md:pb-0">{children}</main>
          <Footer />
          <MobileBottomNav />
        </Providers>
      </body>
    </html>
  );
}
