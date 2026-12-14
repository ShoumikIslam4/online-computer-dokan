import type { Metadata, Viewport } from "next";
import { Hind_Siliguri } from "next/font/google";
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

export const metadata: Metadata = {
  metadataBase: new URL("https://online-computer-dokan.vercel.app"),
  title: "Easy Store — Online Computer Dokan, Rangpur",
  description:
    "Rangpur-er Easy Store: print, photocopy, passport chobi, design, CV, online form, ticket — basha thekei order korun, dam agei janun, order tracking dekhun. Free tools: passport photo, image resize, CV builder.",
  keywords: ["Easy Store", "Rangpur", "computer dokan", "print", "photocopy", "passport chobi", "CV", "online form"],
  applicationName: "Easy Store",
  appleWebApp: { capable: true, title: "Easy Store", statusBarStyle: "default" },
  openGraph: {
    title: "Easy Store — Online Computer Dokan, Rangpur",
    description: "Print, ছবি, ফর্ম — সব কাজ এক জায়গায়। বাসা থেকেই order করুন।",
    url: "https://online-computer-dokan.vercel.app",
    siteName: "Easy Store",
    locale: "bn_BD",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Easy Store — Online Computer Dokan, Rangpur",
    description: "Print, ছবি, ফর্ম — সব কাজ এক জায়গায়। বাসা থেকেই order করুন।",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#4338CA",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn" className={hind.variable}>
      <body>
        <AppProvider>
          <Splash />
          <SiteHeader />
          <main className="mx-auto min-h-screen w-full max-w-6xl pb-32 md:pb-12">{children}</main>
          <SiteFooter />
          <BottomNav />
        </AppProvider>
      </body>
    </html>
  );
}
