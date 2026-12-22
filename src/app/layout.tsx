import type { Metadata } from "next";
import "./globals.css";
import Tracking from '@/components/Tracking';
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  verification: {google: '7WjsakGH41-5C7cYds0-l2pmkMcZepLlfk4y_8LvgB0'},
  title: "HENGWANGYUAN | Commercial Steamer Trays & Baking Pans",
  description:
    "Compare commercial steamer trays, perforated and solid stainless steel plates and aluminum baking trays from Hengwangyuan in Shandong, China.",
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
          '@context':'https://schema.org','@type':'Organization','@id':'https://www.hengwangyuan.xyz/#organization',
          name:'Hengwangyuan',url:'https://www.hengwangyuan.xyz/',email:'gantian2718@gmail.com',telephone:'+8619015436877',
          sameAs:['https://www.instagram.com/hengwangyuan/'],
          address:{'@type':'PostalAddress',streetAddress:'Xingfu Town, Boxing County',addressLocality:'Binzhou',addressRegion:'Shandong',addressCountry:'CN'}
        })}}/>
        <Header /><Tracking/>
        <main className="flex-1 pt-16 lg:pt-20">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
