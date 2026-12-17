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
  metadataBase: new URL("https://elvawang.vercel.app"),
  title: "Elva Wang · Software Developer",
  description:
    "Elva Wang is a full-stack developer in Ontario, building with Next.js, React, TypeScript and Node.js. See her projects and get in touch.",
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