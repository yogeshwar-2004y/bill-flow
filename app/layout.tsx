import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Billflow | Retail, trade, rental and custom billing",
  description: "Explore POS, sales, rentals, e-way bill automation, managed billing and custom software with country-specific tax rules.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
