import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vishal S — AI Systems Engineer & Software Designer",
  description: "Portfolio of Vishal S, a Computer Science engineer building intelligent software systems - from compilers and AI visibility platforms to interactive web experiences.",
  keywords: [
    "AI Systems Engineer",
    "Software Designer",
    "Computer Science Engineer",
    "C Compiler",
    "PyLite-C Compiler",
    "INferen GEO",
    "Generative Engine Optimization",
    "AI Visibility Platform",
    "Full Stack Developer",
    "AI Researcher",
    "React",
    "Python",
    "FastAPI",
    "LangGraph",
    "Machine Learning",
    "Systems Programming"
  ],
  authors: [{ name: "Vishal S" }],
  openGraph: {
    title: "Vishal S — AI Systems Engineer & Software Designer",
    description: "Creative Software Systems Engineer & Research Enthusiast",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vishal S — AI Systems Engineer & Software Designer",
    description: "Passionate about AI, Systems Programming, and Building cool stuff",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}>
      <body className="bg-[#030303] text-[#f5f5f7] antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
