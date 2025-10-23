import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NEXTRIUM - Transforming Businesses Through Intelligent Innovation",
  description: "Business Technology Consulting & Digital Solutions. We help organizations solve operational and strategic problems using IT systems, automation, and digital transformation.",
  keywords: ["Business Consulting", "Digital Transformation", "Software Development", "Automation", "Cloud Solutions", "Cybersecurity"],
  authors: [{ name: "NEXTRIUM (Pvt) Ltd" }],
  openGraph: {
    title: "NEXTRIUM - Transforming Businesses Through Intelligent Innovation",
    description: "Business Technology Consulting & Digital Solutions",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navigation />
        <main>{children}</main>
        <Footer />
        <ChatBot />
      </body>
    </html>
  );
}

