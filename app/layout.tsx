import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Newsreader, Public_Sans } from "next/font/google";
import { Suspense } from "react";
import ChatWidget from "@/components/ChatWidget";
import Footer from "@/components/Footer";
import { getReposSafe } from "@/lib/github";
import { profile } from "@/lib/profile";
import "./globals.css";

const body = Public_Sans({ variable: "--font-body", subsets: ["latin"] });
const code = IBM_Plex_Mono({ variable: "--font-code", subsets: ["latin"], weight: ["400", "500"] });
const serif = Newsreader({ variable: "--font-serif", subsets: ["latin"] });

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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f0e6" },
    { media: "(prefers-color-scheme: dark)", color: "#171612" },
  ],
};

// Runs before the page paints so the saved (or system) theme never flashes.
const themeScript = `try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}`;

// The chat lives in the layout so the conversation survives moving between pages.
async function ChatWithRepos() {
  const repos = await getReposSafe();
  return <ChatWidget repos={repos} />;
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${body.variable} ${code.variable} ${serif.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-screen flex-col overflow-x-hidden">
        <div className="flex-1">{children}</div>
        <Footer />
        <Suspense fallback={<ChatWidget repos={[]} />}>
          <ChatWithRepos />
        </Suspense>
      </body>
    </html>
  );
}
