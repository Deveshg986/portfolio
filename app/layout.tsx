import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import ThemeProvider from "@/components/providers/ThemeProvider";
import ScrollProgress from "@/components/ui/ScrollProgress";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Devesh Gawas | Portfolio",
  description:
    "Personal portfolio of Devesh Gawas, Third Year B.E. Computer Science student specializing in AI, Next.js, and modern full-stack application development.",
  keywords: [
    "Devesh Gawas",
    "Portfolio",
    "Computer Engineering",
    "Full Stack Developer",
    "AI Engineer",
    "Next.js",
    "React",
    "TypeScript",
  ],
  authors: [{ name: "Devesh Gawas" }],
  openGraph: {
    title: "Devesh Gawas | Portfolio",
    description:
      "Building intelligent applications with AI, Next.js, and modern web technologies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased suppressHydrationWarning`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-[var(--bg-main)] text-[var(--text-main)] transition-colors duration-200">
        <ThemeProvider>
          <ScrollProgress />
          <Navbar />
          <main className="flex-1 w-full">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
