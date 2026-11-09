import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import {
  Inter as FontSans,
  Roboto_Condensed,
  DM_Mono,
  Fira_Code,
} from "next/font/google";
import "./globals.css";
import "katex/dist/katex.min.css";
import Footer from "@/components/footer";
import NextTopLoader from "nextjs-toploader";
import { Anton } from "next/font/google";
import DynamicWidth from "@/components/DynamicWidth";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next"

const fontAnton = Anton({
  weight: ["400"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-anton",
});

const fontRoboto = Roboto_Condensed({
  weight: ["400"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto",
});

const fontSans = FontSans({
  weight: ["400", "500", "600", "700", "800", "900"],
  // weight: ["500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-sans",
});

const fontDMMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: DATA.name,
    template: `%s - ${DATA.name}`,
  },
  description: DATA.description,
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: {
      default: DATA.name,
      template: `%s`,
    },
    description: DATA.description,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "gopalverma.com",
      },
    ],
    url: DATA.url,
    siteName: `${DATA.site}`,
    locale: "en_US",
    type: "website",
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
  twitter: {
    title: {
      default: DATA.name,
      template: `%s - ${DATA.name}`,
    },
    description: DATA.description,
    images: ["/og.jpg"],
    card: "summary_large_image",
  },
  verification: {
    google: "",
    yandex: "",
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
        className={cn(
          "min-h-screen bg-background font-sans antialiased py-14 sm:py-24 px-6",
          fontSans.variable,
          fontAnton.variable,
          fontRoboto.variable,
          fontDMMono.variable,
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="dark">
          <TooltipProvider delayDuration={0}>
            <NextTopLoader
              showSpinner={false}
              crawlSpeed={10}
              color="#5f5f5f"
              height={2}
            />
            <Navbar />
            <DynamicWidth>
              <div className="w-full sm:mt-10 my-20">{children}</div>
            </DynamicWidth>
            <Footer />
          </TooltipProvider>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
