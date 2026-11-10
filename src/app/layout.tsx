import type { Metadata } from "next";
import "./globals.css";

const CLOUDINARY_FAVICON = "https://media.bromen.id/static/affiliates/favicon.png";

export const metadata: Metadata = {
  title: "Bromen Reseller Affiliate Program",
  description: "Bromen Reseller Affiliate Program 2026",
  icons: {
    icon: CLOUDINARY_FAVICON,
    shortcut: CLOUDINARY_FAVICON,
    apple: CLOUDINARY_FAVICON,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}