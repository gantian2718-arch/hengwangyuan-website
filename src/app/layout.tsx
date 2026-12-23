import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Tracking from "@/components/Tracking";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  SITE_CONFIG,
  buildOrganizationAndWebsiteLd,
  getActiveGa4Id,
  getVerificationMetadata,
  serializeJsonLd,
} from "@/lib/site";

const verification = getVerificationMetadata();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.baseUrl),
  ...(verification ? { verification } : {}),
  keywords: [
    "commercial steamer trays",
    "stainless steel drawn plates",
    "perforated steamer tray",
    "400x600 stainless steel tray",
    "aluminum baking tray",
    "rice cake steaming tray",
    "Hengwangyuan",
  ],
};

const organizationAndWebsiteLd = buildOrganizationAndWebsiteLd();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const ga4MeasurementId = getActiveGa4Id();

  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(organizationAndWebsiteLd),
          }}
        />
        {ga4MeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${ga4MeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga4MeasurementId}',{anonymize_ip:true});`}
            </Script>
          </>
        )}
        <Header />
        <Tracking />
        <main className="flex-1 pt-16 lg:pt-20">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
