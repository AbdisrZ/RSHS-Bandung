import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { HospitalProvider } from "@/context/HospitalContext";
import { AuthProvider } from "@/context/AuthContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RSUP Dr. Hasan Sadikin Bandung",
  description: "Website Resmi RSUP Dr. Hasan Sadikin Bandung - Melayani dengan Hati",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <HospitalProvider>
          <AuthProvider>
            <Navbar />
            <main className="flex-grow pt-[104px] md:pt-[136px]">
              {children}
            </main>
            <Footer />
          </AuthProvider>
        </HospitalProvider>
      </body>
    </html>
  );
}
