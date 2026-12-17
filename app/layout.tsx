import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeProvider";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0f19" },
  ],
};

export const metadata: Metadata = {
  // 1.
  metadataBase: new URL("https://vortex-admin.vercel.app"), // استبدله برابط موقعك الفعلي عند النشر
  title: "Vortex Admin | Full-Stack Dashboard",
  description:
    "Modern, responsive Full-Stack Admin Dashboard built with Next.js App Router, TypeScript, and Tailwind CSS v4.",
  applicationName: "Vortex Admin",
  category: "technology",
  keywords: [
    "Next.js",
    "Admin Dashboard",
    "TypeScript",
    "Tailwind CSS",
    "React",
    "Full-Stack",
  ],
  authors: [{ name: "Fadi Abdoh", url: "https://github.com/FadiAbdoh" }],
  creator: "Fadi Abdoh",

  // 2.
  alternates: {
    canonical: "/",
  },

  // 3.(PWA / Mobile)
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  appleWebApp: {
    capable: true,
    title: "Vortex Admin",
    statusBarStyle: "black-translucent",
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },

  // 4.(Homepage)
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // 5.(Open Graph & Twitter)
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Vortex Admin | Full-Stack Dashboard",
    description:
      "Modern, responsive Full-Stack Admin Dashboard built with Next.js App Router, TypeScript, and Tailwind CSS v4.",
    siteName: "Vortex Admin",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vortex Admin | Full-Stack Dashboard",
    description:
      "Modern, responsive Full-Stack Admin Dashboard built with Next.js App Router, TypeScript, and Tailwind CSS v4.",
  },
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
