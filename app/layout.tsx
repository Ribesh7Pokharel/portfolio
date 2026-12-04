import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { profile } from "@/lib/profile";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const display = Instrument_Serif({ variable: "--font-display", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });

const description = `${profile.name}: ${profile.role} building Flutter mobile apps and Next.js websites. Based in ${profile.location}.`;

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to your deployed URL so social previews use absolute links.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: `${profile.name} · ${profile.role}`,
  description,
  keywords: ["Ribesh Pokharel", "Flutter developer", "Frontend developer", "Next.js", "React", "Kathmandu", "portfolio"],
  authors: [{ name: profile.name, url: profile.github }],
  openGraph: {
    title: `${profile.name} · ${profile.role}`,
    description,
    type: "website",
  },
  twitter: { card: "summary", title: `${profile.name} · ${profile.role}`, description },
};

export const viewport: Viewport = {
  themeColor: "#0a0c10",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${display.variable} antialiased`}>
      <body className="min-h-screen overflow-x-hidden">{children}</body>
    </html>
  );
}
