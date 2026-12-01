import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import TargetCursor from "../components/3d/TargetCursor";

export const metadata: Metadata = {
  metadataBase: new URL("https://magdy-frontend-portfolio.vercel.app"),
  title: "Magdy Jacob | Frontend Developer & UI/UX Engineer",
  description:
    "Portfolio of Magdy Jacob, Frontend Developer specializing in React, Next.js, TypeScript, and modern responsive interfaces. Based in Alexandria, Egypt.",
  keywords: [
    "Magdy Jacob",
    "Frontend Developer",
    "React Developer",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Framer Motion",
    "Alexandria Egypt Developer"
  ],
  authors: [{ name: "Magdy Jacob" }],
  openGraph: {
    title: "Magdy Jacob | Frontend Developer",
    description: "High-performance web applications and thoughtful user interfaces.",
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Magdy Jacob"
  },
  twitter: {
    card: "summary_large_image",
    title: "Magdy Jacob | Frontend Developer",
    description: "High-performance web applications and thoughtful user interfaces."
  }
};

export const viewport: Viewport = {
  themeColor: "#ff5b13",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-[#faf7f2] text-[#111210] antialiased selection:bg-[#ff5b13] selection:text-white">
        <TargetCursor color="#ff5b13" />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#111210] focus:text-[#faf7f2] focus:rounded-full focus:shadow-xl focus:border focus:border-[#ff5b13]"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
