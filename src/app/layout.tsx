import type { Metadata, Viewport } from "next";
import "./globals.css";
import BottomNav from "@/components/BottomNav";

export const metadata: Metadata = {
  title: "Easy Store — Online Computer Dokan, Rangpur",
  description: "Print, design, CV, online form — basha thekei order korun",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn">
      <body>
        <main className="mx-auto min-h-screen max-w-lg pb-24">{children}</main>
        <BottomNav />
      </body>
    </html>
  );
}
