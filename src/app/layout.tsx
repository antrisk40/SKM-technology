import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import EntranceAnimation from "@/components/EntranceAnimation";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SKM Technologies - Reliable Water Automation & Security Solutions",
  description: "Providing Reliable Water Automation, Security Surveillance and Access Control Solutions for Homes, Apartments, Commercial Buildings and Industries in India.",
  keywords: "SKM Technologies, Water Automation, Water Level Controller, CCTV Surveillance, Access Control, Pumping Systems, Industrial Automation, New Delhi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <head>
        {/* Load Google Material Symbols Outlined stylesheet */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-background text-on-surface font-sans antialiased flex flex-col selection:bg-primary-container selection:text-on-primary">
        {/* Session-based premium Entrance Animation */}
        <EntranceAnimation />

        {/* Persistent Sticky responsive Header */}
        <Header />
        
        {/* Main Content Area */}
        <main className="flex-grow flex flex-col">{children}</main>
        
        {/* Persistent Industrial B2B Footer */}
        <Footer />
        
        {/* Floating WhatsApp CTA */}
        <WhatsAppFloat />
      </body>
    </html>
  );
}
