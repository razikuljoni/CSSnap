import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cssnap-beta.vercel.app"),
  title: "CSSnap — Beautiful CSS Effects, Ready to Copy",
  description:
    "CSSnap is a curated collection of 50+ production-ready CSS effects with live interactive previews and one-click copy. Find hover effects, animations, gradients, text effects, shadows, borders, and more — all copy-paste ready for your next project.",
  keywords: [
    "CSSnap",
    "CSS effects",
    "CSS animations",
    "hover effects",
    "CSS gradients",
    "glassmorphism",
    "neumorphism",
    "CSS snippets",
    "copy paste CSS",
    "web design",
    "UI components",
    "front-end development",
    "CSS library",
  ],
  authors: [{ name: "CSSnap" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "CSSnap — Beautiful CSS Effects, Ready to Copy",
    description:
      "50+ production-ready CSS effects with live previews. Browse, preview, and copy in one click.",
    url: "https://cssnap-beta.vercel.app",
    type: "website",
    siteName: "CSSnap",
  },
  twitter: {
    card: "summary_large_image",
    title: "CSSnap — Beautiful CSS Effects, Ready to Copy",
    description:
      "50+ production-ready CSS effects with live previews. Browse, preview, and copy in one click.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
