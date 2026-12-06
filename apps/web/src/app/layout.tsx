import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { SanityLive } from "@/sanity/live";
import "../styles/globals.css";

import Header from "@/components/Header/Header";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Pure Smile Dental",
  description:
    "Pure Smile Dental offers comfortable, personalised dental care in United Kingdom. Book your visit today.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      style={{ scrollbarGutter: "stable" }}
      className={`${inter.variable} ${manrope.variable} h-full antialiased scroll-smooth`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        <Header />
        {children}
        <SanityLive />
      </body>
    </html>
  );
}
