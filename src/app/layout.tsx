import type { Metadata, Viewport } from "next";
import { Hind_Siliguri, Noto_Serif_Bengali } from "next/font/google";
import "./globals.css";
import AppProvider from "@/components/AppProvider";
import BottomNav from "@/components/BottomNav";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Splash from "@/components/Splash";

const hind = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind",
  display: "swap",
});

const serif = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://online-computer-dokan.vercel.app"),
  title: "Easy Store, Online Computer Dokan, Rangpur",
  description:
    "Rangpur-er Easy Store: print, photocopy, passport chobi, design, CV, online form, ticket. Basha thekei order korun, dam agei janun, order tracking dekhun. Free tools: passport photo, image resize, CV builder.",
  keywords: ["Easy Store", "Rangpur", "computer dokan", "print", "photocopy", "passport chobi", "CV", "online form"],
  applicationName: "Easy Store",
  appleWebApp: { capable: true, title: "Easy Store", statusBarStyle: "default" },
  openGraph: {
    title: "Easy Store, Online Computer Dokan, Rangpur",
    description: "প্রিন্ট, ছবি, ফর্ম, সব কাজ এক জায়গায়। বাসা থেকেই order করুন।",
    url: "https://online-computer-dokan.vercel.app",
    siteName: "Easy Store",
    locale: "bn_BD",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Easy Store, Online Computer Dokan, Rangpur",
    description: "প্রিন্ট, ছবি, ফর্ম, সব কাজ এক জায়গায়। বাসা থেকেই order করুন।",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF8F5",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn" className={`${hind.variable} ${serif.variable}`}>
      <body>
        <AppProvider>
          <Splash />
          <div className="lg:flex">
            <SiteHeader />
            <div className="flex min-h-screen min-w-0 flex-1 flex-col">
              <main className="w-full flex-1 pb-24 lg:pb-0">{children}</main>
              <SiteFooter />
            </div>
          </div>
          <BottomNav />
        </AppProvider>
      </body>
    </html>
  );
}
