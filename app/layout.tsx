import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Theme font for every role. Open Runde ships 400 and 700; the theme's 800
// "heavy" weight renders with the 700 face.
const openRunde = localFont({
  variable: "--font-open-runde",
  src: [
    { path: "./fonts/open-runde/OpenRunde-Regular.woff2", weight: "400" },
    { path: "./fonts/open-runde/OpenRunde-Bold.woff2", weight: "700" },
  ],
});

const title = "Kennections";
const description = "A daily word puzzle: find four groups of four.";

// The share images (opengraph-image.png, twitter-image.png) and icons in this
// folder are picked up by file name; metadataBase makes their URLs absolute.
export const metadata: Metadata = {
  metadataBase: new URL("https://kennections.bradkenny.me"),
  title,
  description,
  applicationName: title,
  openGraph: {
    title,
    description,
    url: "/",
    siteName: title,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  appleWebApp: { title },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={openRunde.variable}>
      <body>{children}</body>
    </html>
  );
}
