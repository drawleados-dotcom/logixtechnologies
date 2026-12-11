import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Instrument_Serif } from "next/font/google";
import { LOGIXA_URL } from "@/lib/links";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
// Variable font: one file covers every weight we use.
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], display: "swap" });
// Accent face for one word; not preloaded so it never delays first paint.
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
  preload: false,
});

const description =
  "Jobs, internships and campus placements on one platform. Students apply free, employers hire from verified campuses, and placement cells run the whole season in one place.";

export const metadata: Metadata = {
  metadataBase: new URL(LOGIXA_URL),
  title: "Logixa — Campus recruitment, employment & career readiness",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Logixa",
    title: "Logixa — From campus to career, on one platform.",
    description,
    url: "/",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Logixa — From campus to career, on one platform.", description },
};

export const viewport: Viewport = { themeColor: "#012070" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${geist.variable} ${bricolage.variable} ${instrument.variable} antialiased`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
