import type { Metadata, Viewport } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import { ConsentBanner } from "@/components/ConsentBanner";
import { consentDefaultScript } from "@/lib/analytics";
import "./globals.css";

const serif = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
  variable: "--font-serif",
  display: "swap",
});

const sans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

export const metadata: Metadata = {
  title: "PŁOMYK — znicze i świeczki-lampiony",
  description:
    "PŁOMYK tworzy znicze i świeczki-lampiony, które łączą ciepło światła z dopracowaną formą. Oferta dla firm i klientów indywidualnych.",
  openGraph: {
    title: "PŁOMYK — światło dla ważnych chwil",
    description: "Znicze i świeczki-lampiony. Oferta dla sklepów, hurtowni i klientów indywidualnych.",
    locale: "pl_PL",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#4a2a2e",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" className={`${serif.variable} ${sans.variable}`}>
      <head>
        {/* Consent Mode v2 — musi wykonać się przed GTM */}
        <script dangerouslySetInnerHTML={{ __html: consentDefaultScript }} />
      </head>
      {GTM_ID ? <GoogleTagManager gtmId={GTM_ID} /> : null}
      <body>
        {children}
        <ConsentBanner />
      </body>
    </html>
  );
}
