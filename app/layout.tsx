import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Axivon Logistics LLC | Supply Chain & Logistics Solutions",
  description:
    "Axivon Logistics LLC is a premier provider of logistics and supply chain solutions, connecting businesses with efficient transportation and delivery services.",
  keywords: "logistics, supply chain, transportation, freight, Axivon Logistics LLC",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-us">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
