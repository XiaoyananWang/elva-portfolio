import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

// next/font downloads Outfit at build time and serves it from your own site
const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-outfit", // the CSS variable globals.css reads
});

export const metadata: Metadata = {
  title: "Elva Wang · Software Developer",
  description:
    "Elva Wang, a product-minded full-stack developer in Kitchener, Ontario. Projects, about me and contact.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={outfit.variable}>
      <body className="font-sans antialiased">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <Nav />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}