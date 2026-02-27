import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CodeHere Metrics - Live Transparency Dashboard",
  description: "Real-time metrics for CodeHere: success rates, GitHub stats, NPM downloads, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-black text-white">
        {children}
      </body>
    </html>
  );
}
