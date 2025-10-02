//frontwend/src/app/layout.js
import { Plus_Jakarta_Sans, Onest } from "next/font/google";
import Header from "@/components/common/Header";
import "./globals.css";

// 1. Define the Header Font (Jakarta Sans - applied to H elements)
const headerFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta-sans", // CSS variable: var(--font-jakarta-sans)
});

// 2. Define the Body Font (Onest - applied to body, buttons, etc.)
const bodyFont = Onest({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-onest", // CSS variable: var(--font-onest)
});

export const metadata = {
  title: "Southwestern Bank | Secure Digital Banking",
  description:
    "Southwestern Bank development project for secure, fast, and modern digital banking services.",
};

export default function RootLayout({ children }) {
  return (
    // Apply both font variables to the root <html> tag
    <html lang="en" className={`${headerFont.variable} ${bodyFont.variable}`}>
      <body>
        <Header />
        <main id="main-content" className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}

