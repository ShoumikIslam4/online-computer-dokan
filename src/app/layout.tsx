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
  title: "Print, Online Computer Dokan, Rangpur",
  description:
    "Rangpur-er Print: print, photocopy, passport chobi, design, CV, online form, ticket. Basha thekei order korun, dam agei janun, order tracking dekhun. Free tools: passport photo, image resize, CV builder.",
  keywords: ["Print", "Rangpur", "computer dokan", "print", "photocopy", "passport chobi", "CV", "online form"],
  applicationName: "Print",
  appleWebApp: { capable: true, title: "Print", statusBarStyle: "default" },
  openGraph: {
    title: "Print, Online Computer Dokan, Rangpur",
    description: "প্রিন্ট, ছবি, ফর্ম, সব কাজ এক জায়গায়। বাসা থেকেই order করুন।",
    url: "https://online-computer-dokan.vercel.app",
    siteName: "Print",
    locale: "bn_BD",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Print, Online Computer Dokan, Rangpur",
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
          <SiteHeader />
          <div className="flex min-h-screen flex-col">
            <main className="w-full flex-1 pb-28 lg:pb-0">{children}</main>
            <SiteFooter />
          </div>
          <BottomNav />
        </AppProvider>
      </body>
    </html>
  );
}
