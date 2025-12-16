import type { Metadata } from "next";
import { Assistant } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const assistant = Assistant({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"], // Myntra uses bold weights heavily
  variable: "--font-assistant",
});

export const metadata: Metadata = {
  title: "Online Shopping for Women, Men, Kids Fashion & Lifestyle - Vibe",
  description: "Vibe - The Ultimate Online Shopping Destination",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${assistant.variable} font-sans antialiased text-myntra-text`}>
        <Navbar />
        <main className="pt-24 min-h-screen bg-white">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
