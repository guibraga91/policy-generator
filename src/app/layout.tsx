import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Free Privacy Policy Generator | AI-Powered Legal Documents",
  description:
    "Generate a customized privacy policy and terms of service in 60 seconds. Free, AI-powered, GDPR and CCPA ready. No signup required.",
  keywords: [
    "free privacy policy generator",
    "AI terms of service generator",
    "GDPR privacy policy template",
    "CCPA privacy policy",
    "privacy policy for website",
    "terms of service generator",
  ],
  openGraph: {
    title: "Free Privacy Policy Generator | AI-Powered Legal Documents",
    description:
      "Generate a customized privacy policy and terms of service in 60 seconds. Free, AI-powered, GDPR and CCPA ready.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
