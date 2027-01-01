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
  Anton,
} from "next/font/google";
import "./globals.css";
import Footer from "@/components/footer";
import NextTopLoader from "nextjs-toploader";
import DynamicWidth from "@/components/DynamicWidth";
import dynamic from "next/dynamic";
import Festive from "@/components/festive/Festive";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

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
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const fontDMMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
  variable: "--font-dm-mono",
});

// TEMPORARY: festival test panel, development only.
const FestiveTester =
  process.env.NODE_ENV === "development"
    ? dynamic(() => import("@/components/festive/FestiveTester"))
    : () => null;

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
          "min-h-screen bg-background font-sans antialiased pt-[calc(3.5rem+var(--festive-h))] pb-14 sm:pt-[calc(6rem+var(--festive-h))] sm:pb-24 px-6",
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
            <Festive
              banner="minimal"
              direction="auto"
              shapes="line"
              signature="off"
              festival="auto"
            />
            {/* <FestiveTester /> */}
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
