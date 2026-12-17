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

const siteUrl = "https://vortex-admin-pearl.vercel.app";

const siteDescription =
  "Modern, responsive Full-Stack Admin Dashboard built with Next.js App Router, TypeScript, MongoDB Atlas, and Tailwind CSS v4.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Vortex Admin | Full-Stack Dashboard",
    template: "%s | Vortex Admin",
  },

  description: siteDescription,

  applicationName: "Vortex Admin",
  category: "technology",

  keywords: [
    "Next.js",
    "Admin Dashboard",
    "TypeScript",
    "Tailwind CSS",
    "MongoDB",
    "RBAC",
    "Full-Stack",
  ],

  authors: [
    {
      name: "Fadi Abdoh",
      url: "https://github.com/FadiAbdoh",
    },
  ],

  creator: "Fadi Abdoh",

  alternates: {
    canonical: "/",
  },

  icons: {
    icon: [
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    shortcut: "/icon.svg",
    apple: "/apple-icon.png",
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

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Vortex Admin",
    title: "Vortex Admin | Full-Stack Dashboard",
    description: siteDescription,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Vortex Admin - Full-Stack Admin Dashboard",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Vortex Admin | Full-Stack Dashboard",
    description: siteDescription,
    images: ["/og-image.png"],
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
