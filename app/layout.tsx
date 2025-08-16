import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";

export const inter = localFont({
  src: [
    { path: "/fonts/Inter-Regular.ttf", weight: "400", style: "normal" },
    { path: "/fonts/Inter-Bold.ttf", weight: "700", style: "normal" },
    { path: "/fonts/Inter-ExtraBold.ttf", weight: "800", style: "normal" },
    { path: "/fonts/Inter-Light.ttf", weight: "300", style: "normal" },
    { path: "/fonts/Inter-Medium.ttf", weight: "500", style: "normal" },
    { path: "/fonts/Inter-SemiBold.ttf", weight: "600", style: "normal" },
  ],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Access Bank",
  description: "A payment processing and customer management platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
