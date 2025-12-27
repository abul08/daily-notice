import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daily Notice - To-Do App",
  description: "A simple and elegant to-do application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

