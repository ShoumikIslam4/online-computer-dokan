"use client";

import {
  ArrowDown, Calculator, Camera, FileImage, FileText, QrCode, ScanFace, ShieldCheck,
} from "lucide-react";
import type { CatalogService } from "@/lib/shop";
import { num } from "@/lib/i18n";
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
  const pad2 = (n: number) =>
    lang === "bn" ? num(lang, n).padStart(2, "০") : String(n).padStart(2, "0");
  const tools = [
    { id: "passport", icon: ScanFace, title: t("toolPassport"), text: t("toolPassportText"), body: <PassportTool /> },
    { id: "resize", icon: FileImage, title: t("toolResize"), text: t("toolResizeText"), body: <ResizeTool /> },
    { id: "cv", icon: FileText, title: t("toolCv"), text: t("toolCvText"), body: <CvTool /> },
    { id: "qr", icon: QrCode, title: t("toolQr"), text: t("toolQrText"), body: <QrTool /> },
    { id: "pdf", icon: Camera, title: t("toolPdf"), text: t("toolPdfText"), body: <PdfTool /> },
    { id: "calculator", icon: Calculator, title: t("toolCalc"), text: t("toolCalcText"), body: <PrintCalculator services={services} /> },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl px-5 pt-8 md:px-10 md:pt-14">
      <div className="no-print animate-rise max-w-3xl">
        <p className="flex items-center gap-3">
          <span className="h-[2px] w-10 bg-primary" aria-hidden />
          <span className="kicker">{t("toolsBadge")}</span>
        </p>
        <h1 className="mt-5 text-[38px] font-bold leading-[1.18] text-ink md:text-[54px]">
          {t("toolsTitle1")}
          <span className="block text-primary">{t("toolsTitle2")}</span>
        </h1>
        <p className="mt-4 flex max-w-xl items-start gap-2 text-[16px] leading-relaxed text-body">
          <ShieldCheck size={19} className="mt-0.5 shrink-0 text-primary" />
          {t("toolsPrivacy")}
        </p>
      </div>

      {/* Index of tools, simple list rows */}
      <ul className="no-print mt-10 border-t border-line">
        {tools.map((tool, i) => (
          <li key={tool.id} className="border-b border-line">
            <a href={`#${tool.id}`} className="group flex items-center gap-4 py-4">
              <span className="font-serif text-[15px] font-bold text-faint">{pad2(i + 1)}</span>
              <tool.icon size={20} className="shrink-0 text-ink transition group-hover:text-primary" />
              <span className="flex-1 font-semibold text-ink group-hover:text-primary">{tool.title}</span>
              <ArrowDown size={17} className="shrink-0 text-faint transition group-hover:text-primary" />
            </a>
          </li>
        ))}
      </ul>

      {tools.map((tool, i) => (
        <Reveal key={tool.id}>
          <section id={tool.id} className={`scroll-mt-24 pt-14 md:pt-20 lg:scroll-mt-10 ${tool.id === "cv" ? "" : "no-print"}`}>
            <div className="no-print flex items-baseline gap-4">
              <span className="font-serif text-[20px] font-bold text-faint">{pad2(i + 1)}</span>
              <div>
                <h2 className="text-[26px] font-bold text-ink md:text-3xl">{tool.title}</h2>
                <p className="mt-0.5 text-muted">{tool.text}</p>
              </div>
              <span className="h-px flex-1 self-center bg-line" aria-hidden />
            </div>
            <div className={tool.id === "cv" || tool.id === "calculator" ? "mt-6" : "mt-6 border border-line bg-white p-5 md:p-7"}>
              {tool.body}
            </div>
          </section>
        </Reveal>
      ))}
    </div>
  );
}
