import type { Metadata, Viewport } from "next";
import { Hind_Siliguri } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/BottomNav";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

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
    "Rangpur-er Easy Store: print, photocopy, passport chobi, design, CV, online form, ticket — basha thekei order korun, dam agei janun, order tracking dekhun.",
  keywords: ["Easy Store", "Rangpur", "computer dokan", "print", "photocopy", "passport chobi", "CV", "online form"],
  openGraph: {
    title: "Easy Store — Online Computer Dokan, Rangpur",
    description: "Print • Design • CV • Online Form — basha thekei order korun.",
    url: "https://online-computer-dokan.vercel.app",
    siteName: "Easy Store",
    locale: "bn_BD",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Easy Store — Online Computer Dokan, Rangpur",
    description: "Print • Design • CV • Online Form — basha thekei order korun.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0891B2",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn" className={hind.variable}>
      <body>
        <SiteHeader />
        <main className="mx-auto min-h-screen w-full max-w-6xl pb-28 md:pb-10">{children}</main>
        <SiteFooter />
        <BottomNav />
      </body>
    </html>
  );
}
