import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../styles/globals.css";
import "../styles/print.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kelly.gibbens.me"),
  title: {
    default: "Kelly Gibbens — Senior Design Engineer & Creative Technologist",
    template: "%s | Kelly Gibbens",
  },
  description:
    "Kelly Gibbens is a Senior Design Engineer and Creative Technologist building thoughtful, accessible digital products.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://kelly.gibbens.me",
    siteName: "Kelly Gibbens",
    title: "Kelly Gibbens — Senior Design Engineer & Creative Technologist",
    description:
      "Thoughtful, accessible digital products shaped by enterprise experience and creative technology.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7f4" },
    { media: "(prefers-color-scheme: dark)", color: "#141414" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} min-h-full antialiased`}
    >
      <body className="min-h-screen bg-canvas font-sans text-ink">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
