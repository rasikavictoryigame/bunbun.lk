import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "bunbun.lk",
  description: "Fresh buns, bold flavors.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}