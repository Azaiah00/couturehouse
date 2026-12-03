import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./partners.css";
import "./beauty-first-hero.css";
import "./quality.css";
import MotionControl from "./MotionControl";
import Analytics from "./Analytics";
import StructuredData from "./StructuredData";

const title = "Couture House Co. | Websites, Apps & Digital Experiences";
const description =
  "Distinctive websites, online stores, apps and automation for brands and organizations. Explore real projects and meet the team behind Couture House Co.";

export const metadata: Metadata = {
  metadataBase: new URL("https://couturehouse.co"),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/brand/favicon-logo.png",
    shortcut: "/brand/favicon-logo.png",
    apple: "/brand/favicon-logo.png",
  },
  keywords: [
    "salon website design",
    "hair stylist website design",
    "Black-owned salon marketing",
    "hair care brand web design",
    "business automation",
    "Couture House Co",
  ],
  openGraph: {
    siteName: "Couture House Co.",
    title,
    description,
    type: "website",
    url: "/",
    images: [
      {
        url: "/og-v2.png",
        width: 1536,
        height: 1024,
        alt: "Couture House Co. — Website design, apps and creative content.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-v2.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#101010",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body><StructuredData /><Analytics />{children}<MotionControl /></body>
    </html>
  );
}
