import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meal Directory",
  description: "Browse and search meals from around the world",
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
