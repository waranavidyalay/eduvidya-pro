import type { Metadata } from "next";
import { Public_Sans, Work_Sans, Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const publicSans = Public_Sans({
  variable: "--font-headline",
  subsets: ["latin"],
});

const workSans = Work_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-label",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EduVidya Pro - Enterprise Multilingual Online Tutoring Platform",
  description: "Learn from expert tutors in Marathi, Hindi & English. CBSE, ICSE, SSC, HSC aligned curriculum with AI-powered doubt resolution.",
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mr">
      <body className={`${publicSans.variable} ${workSans.variable} ${inter.variable} font-body antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
