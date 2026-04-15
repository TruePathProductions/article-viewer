import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "ContentHD Daily",
    template: "%s | ContentHD Daily"
  },
  description: "A Hygraph-powered publication surfacing trending articles as SEO-ready reading pages.",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "website",
    title: "ContentHD Daily",
    description: "A Hygraph-powered publication surfacing trending articles as SEO-ready reading pages.",
    siteName: "ContentHD Daily",
    url: "/"
  },
  twitter: {
    card: "summary_large_image",
    title: "ContentHD Daily",
    description: "A Hygraph-powered publication surfacing trending articles as SEO-ready reading pages."
  },
  robots: {
    index: true,
    follow: true
  }
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
