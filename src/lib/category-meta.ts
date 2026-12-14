import {
  FileText, Globe, Image as ImageIcon, Printer, Ticket, Wrench,
} from "lucide-react";

export const CATEGORY_META: Record<
  string,
  { icon: typeof Printer; bn: string; tile: string; iconColor: string; photo: string }
> = {
  Print: { icon: Printer, bn: "Print ও Photocopy", tile: "bg-cyan-50", iconColor: "text-cyan-600", photo: "/photos/print.jpg" },
  "Photo & Design": { icon: ImageIcon, bn: "ছবি ও Design", tile: "bg-rose-50", iconColor: "text-rose-500", photo: "/photos/passport.jpg" },
  "Typing & Office": { icon: FileText, bn: "Typing ও Office", tile: "bg-violet-50", iconColor: "text-violet-600", photo: "/photos/typing.jpg" },
  "Online Form": { icon: Globe, bn: "Online Form", tile: "bg-emerald-50", iconColor: "text-emerald-600", photo: "/photos/typing.jpg" },
  "Ticket & Bill": { icon: Ticket, bn: "Ticket ও Bill", tile: "bg-amber-50", iconColor: "text-amber-600", photo: "/photos/hero.jpg" },
  "Computer Service": { icon: Wrench, bn: "Computer Service", tile: "bg-sky-50", iconColor: "text-sky-600", photo: "/photos/repair.jpg" },
};
