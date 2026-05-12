import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AuthProvider } from "@/components/providers/AuthProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "StreetBite | Hyperlocal Street Food Discovery",
  description: "Find the best verified street food vendors near you. Discover, navigate, and review.",
  openGraph: {
    title: "StreetBite | Hyperlocal Street Food Discovery",
    description: "Find the best verified street food vendors near you. Discover, navigate, and review.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
