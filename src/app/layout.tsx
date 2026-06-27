import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Caveat,
  DM_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import Cursor from "@/components/Cursor";
import ScrollAnimations from "@/components/ScrollAnimations";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";
import ScrollToTop from "@/components/ScrollToTop";

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-script",
  weight: ["600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Poornesh | Digital Marketing Freelancer — SEO, Ads, Branding & Design",
  description:
    "Poornesh is a professional digital marketing freelancer offering SEO, Google Ads, Meta Ads, social media marketing, logo design, video editing, and brand strategy services across India.",
  keywords:
    "digital marketing freelancer, SEO expert India, Google Ads freelancer, Meta Ads, brand strategy, logo design, Poornesh",
  alternates: {
    canonical: "https://poornesh.in/",
  },
  openGraph: {
    type: "website",
    title: "Poornesh | Digital Marketing Freelancer",
    description:
      "SEO, Google Ads, Meta Ads, branding, video production — one expert, complete solution.",
    url: "https://poornesh.in/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Poornesh | Digital Marketing Freelancer",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolageGrotesque.variable} ${caveat.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body suppressHydrationWarning>
        <Cursor />
        <ScrollAnimations />
        <Navbar />
        {children}
        <Footer />
        <FloatingCTA />
        <ScrollToTop />
      </body>
    </html>
  );
}
