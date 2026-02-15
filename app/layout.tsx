import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body"
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thetimelinemaker.com"),
  title: {
    default: "The Timeline Maker | Create Beautiful Timelines in Seconds",
    template: "%s | The Timeline Maker"
  },
  description:
    "Describe your project in plain language and let Timeline Maker create polished, export-ready timelines in seconds.",
  keywords: [
    "timeline maker",
    "project timeline",
    "AI timeline builder",
    "timeline generator",
    "PNG timeline export",
    "PDF timeline export"
  ],
  openGraph: {
    type: "website",
    url: "https://thetimelinemaker.com",
    title: "Create Beautiful Timelines in Seconds",
    description:
      "Describe your project and watch Timeline Maker turn it into a clean, shareable visual timeline.",
    siteName: "The Timeline Maker",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "The Timeline Maker preview"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Create Beautiful Timelines in Seconds",
    description:
      "Turn rough project notes into a polished timeline and export as PNG, PDF, or embed.",
    images: ["/og-image.svg"]
  }
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={`${manrope.variable} ${sora.variable}`}>
      <body>{children}</body>
    </html>
  );
}
