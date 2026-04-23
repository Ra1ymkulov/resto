import type { Metadata } from "next";
import { Philosopher } from "next/font/google";
import "./globals.css";

const philosopher = Philosopher({ weight: "700", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Menu",
  description: "Menu",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={philosopher.className}>
      <body>{children}</body>
    </html>
  );
}
