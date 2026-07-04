import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { PageTransition } from "@/components/providers/PageTransition";
import { Noise } from "@/components/Noise";
import { AmbientGlow } from "@/components/AmbientGlow";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rakibul-islam-rayhan.vercel.app"), // TODO: update with real domain
  title: "Rakibul Islam Rayhan — Full-Stack Developer",
  description:
    "Self-taught full-stack developer (MERN + PostgreSQL/Prisma) from Bangladesh. Building usable, good-looking web apps end to end.",
  keywords: [
    "Rakibul Islam Rayhan",
    "Full-Stack Developer",
    "MERN",
    "React",
    "Next.js",
    "Tailwind CSS",
    "PostgreSQL",
    "Prisma",
    "Bangladesh",
  ],
  authors: [{ name: "Rakibul Islam Rayhan", url: "https://github.com/rayhaanrakib" }],
  creator: "Rakibul Islam Rayhan",
  openGraph: {
    title: "Rakibul Islam Rayhan — Full-Stack Developer",
    description:
      "Self-taught full-stack developer (MERN + PostgreSQL/Prisma) from Bangladesh.",
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Rakibul Islam Rayhan",
    images: ["/opengraph-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rakibul Islam Rayhan — Full-Stack Developer",
    description:
      "Self-taught full-stack developer (MERN + PostgreSQL/Prisma) from Bangladesh.",
    images: ["/opengraph-image.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/apple-icon.svg",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-full overflow-x-hidden bg-base text-text-primary">
        <AmbientGlow />
        <Noise />
        <SmoothScrollProvider>
          <PageTransition>{children}</PageTransition>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
