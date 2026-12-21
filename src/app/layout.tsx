import type { Metadata } from "next";
import "./globals.css";
import Tracking from '@/components/Tracking';
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "HENGWANGYUAN | Commercial Steamer Trays & Baking Pans",
  description:
    "Premium stainless steel commercial kitchen plates & trays. Deep-drawn, perforated, non-stick. SS 201/304/410. Exporting to 10+ countries since 2008. Based in Shandong, China.",
  metadataBase:new URL('https://www.hengwangyuan.xyz'),alternates:{canonical:'/'},
  keywords: [
    "stainless steel plates",
    "commercial kitchen trays",
    "steamer pans",
    "deep drawn stainless steel",
    "stretch formed products",
    "China stainless steel factory",
    "Hengwangyuan",
  ],
  openGraph: {
    title: "HENGWANGYUAN | Commercial Steamer Trays & Baking Pans",
    description:
      "Premium stainless steel commercial kitchen plates & trays. Exporting worldwide since 2008.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Header /><Tracking/>
        <main className="flex-1 pt-16 lg:pt-20">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
