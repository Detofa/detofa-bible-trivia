import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { SettingsProvider } from "@/lib/settings-context";
import { PageViewTracker } from "@/components/PageViewTracker";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Detofa Bible Trivia",
  description:
    "Catholic daily verse and trivia for English, French, and Swahili.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full bg-parchment text-navy">
        <SettingsProvider>
          <PageViewTracker />
          {children}
        </SettingsProvider>
      </body>
    </html>
  );
}
