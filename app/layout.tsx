import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Nav from "./components/nav";
import Footer from "./components/footer";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const brushScript = localFont({
  src: "../public/font/BrushScriptOpti-Regular.otf",
  variable: "--font-brush-script",
  display: "swap",
});

const poppins = localFont({
  src: "../public/font/Poppins-Regular.ttf",
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Línea Verde",
  description: "Empresa de servicios y maquinarias",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${brushScript.variable} ${poppins.variable} antialiased`}
      >
         <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
