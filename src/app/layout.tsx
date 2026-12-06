import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GATE ES 2027 — Whole-Syllabus Study System",
  description:
    "Cluster-block-topic study system for the entire GATE ES 2027 syllabus: 28 blocks, 100+ topics, deep content from notes and flowcharts to timed GATE-format topic tests, PYQ library, practice lab, flashcards and streak tracking.",
  keywords: [
    "GATE 2027",
    "Environmental Science",
    "GATE ES",
    "Fluid Mechanics",
    "Water Engineering",
    "Topic Tests",
  ],
  authors: [{ name: "GATE ES Prep" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "GATE ES 2027 Study System",
    description:
      "Whole-syllabus cluster → block → topic study system with timed tests and analytics",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster position="bottom-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
