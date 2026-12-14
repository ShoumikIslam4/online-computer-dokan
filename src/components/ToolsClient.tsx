"use client";

import {
  Calculator, Camera, FileImage, FileText, QrCode, ScanFace, ShieldCheck, Sparkles,
} from "lucide-react";
import type { CatalogService } from "@/lib/shop";
import { useApp } from "./AppProvider";
import PrintCalculator from "./PrintCalculator";
import Reveal from "./Reveal";
import CvTool from "./tools/CvTool";
import PassportTool from "./tools/PassportTool";
import PdfTool from "./tools/PdfTool";
import QrTool from "./tools/QrTool";
import ResizeTool from "./tools/ResizeTool";

export default function ToolsClient({ services }: { services: CatalogService[] }) {
  const { lang, t } = useApp();
  const tools = [
    { id: "passport", icon: ScanFace, cls: "from-indigo-500 to-violet-600", title: t("toolPassport"), text: t("toolPassportText"), body: <PassportTool /> },
    { id: "resize", icon: FileImage, cls: "from-amber-500 to-orange-600", title: t("toolResize"), text: t("toolResizeText"), body: <ResizeTool /> },
    { id: "cv", icon: FileText, cls: "from-emerald-500 to-teal-600", title: t("toolCv"), text: t("toolCvText"), body: <CvTool /> },
    { id: "qr", icon: QrCode, cls: "from-sky-500 to-blue-600", title: t("toolQr"), text: t("toolQrText"), body: <QrTool /> },
    { id: "pdf", icon: Camera, cls: "from-rose-500 to-red-500", title: t("toolPdf"), text: t("toolPdfText"), body: <PdfTool /> },
    { id: "calculator", icon: Calculator, cls: "from-violet-600 to-purple-700", title: t("toolCalc"), text: t("toolCalcText"), body: <PrintCalculator services={services} /> },
  ];

  return (
    <div className="px-4 pt-6 sm:px-5 md:px-8 md:pt-10">
      <div className="no-print animate-rise relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#1E1B4B] via-[#4338CA] to-[#9333EA] p-6 shadow-lift md:p-10">
        <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-amber-400/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-emerald-400/25 blur-3xl" />
        <div className="relative">
          <p className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-semibold text-white">
            <Sparkles size={15} className="text-amber-300" /> {t("toolsBadge")}
          </p>
          <h1 className="mt-4 max-w-2xl text-[36px] font-bold leading-[1.12] tracking-tight text-white md:text-5xl">
            {t("toolsTitle1")}
            <span className="block bg-gradient-to-r from-amber-300 to-orange-300 bg-clip-text text-transparent">
              {t("toolsTitle2")}
            </span>
          </h1>
          <p className="mt-3.5 flex max-w-xl items-start gap-2 text-[16px] leading-relaxed text-indigo-100">
            <ShieldCheck size={19} className="mt-0.5 shrink-0 text-emerald-300" />
            {t("toolsPrivacy")}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {tools.map((tool) => (
              <a
                key={tool.id} href={`#${tool.id}`}
                className="glass inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 text-sm font-bold text-white transition hover:bg-white/25 active:scale-95"
              >
                <tool.icon size={16} /> {tool.title}
              </a>
            ))}
          </div>
        </div>
      </div>

      {tools.map((tool, i) => (
        <Reveal key={tool.id}>
          <section id={tool.id} className={`scroll-mt-24 pt-12 md:pt-16 ${tool.id === "cv" ? "" : "no-print"}`}>
            <div className="no-print flex items-center gap-3.5">
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${tool.cls} text-white shadow-card`}>
                <tool.icon size={22} />
              </span>
              <div>
                <h2 className="text-[24px] font-bold tracking-tight text-ink md:text-3xl">
                  <span className="mr-2 text-faint">{lang === "bn" ? "০১২৩৪৫৬"[i + 1] : i + 1}.</span>
                  {tool.title}
                </h2>
                <p className="mt-0.5 text-muted">{tool.text}</p>
              </div>
            </div>
            <div className={tool.id === "cv" || tool.id === "calculator" ? "mt-6" : "mt-6 rounded-[28px] border border-white/80 bg-white/85 p-5 shadow-card backdrop-blur md:p-7"}>
              {tool.body}
            </div>
          </section>
        </Reveal>
      ))}
    </div>
  );
}
