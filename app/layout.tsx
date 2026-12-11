import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

// Same faces as logixa.drawlead.com
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], display: "swap" });

const description =
  "Logixa is a campus recruitment, employment and career-readiness platform. Students find jobs and internships, colleges run placement drives, and employers hire verified campus talent — on one platform.";

export const metadata: Metadata = {
  metadataBase: new URL("https://logixa.drawlead.com"),
  title: "Logixa — Campus recruitment, employment & career readiness",
  description,
  openGraph: {
    type: "website",
    siteName: "Logixa",
    title: "Logixa — From campus to career, on one platform.",
    description,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Logixa — From campus to career, on one platform.", description },
};

export const viewport: Viewport = { themeColor: "#01206f" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${jakarta.variable} antialiased`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
