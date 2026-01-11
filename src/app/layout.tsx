import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Akinjo Properties | Premium Shortlet Apartments in Akure",
  description:
    "Experience luxury living in Akure with Akinjo Properties. Premium shortlet apartments in Oke-Iya and Oba Ile. Book your perfect stay today!",
  keywords: [
    "shortlet Akure",
    "Airbnb Akure",
    "apartment rental Akure",
    "Akinjo Properties",
    "vacation rental Nigeria",
  ],
  openGraph: {
    title: "Akinjo Properties | Premium Shortlet Apartments in Akure",
    description:
      "Experience luxury living in Akure with Akinjo Properties. Premium shortlet apartments in Oke-Iya and Oba Ile.",
    type: "website",
  },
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
