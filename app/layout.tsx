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

export const metadata: Metadata = {
  title: "Kennections",
  description: "A daily word puzzle: find four groups of four.",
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
