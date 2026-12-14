"use client";

import {
  Calculator, Camera, FileImage, FileText, QrCode, ScanFace, ShieldCheck,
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
  const { t } = useApp();
  const tools = [
    { id: "passport", icon: ScanFace, title: t("toolPassport"), text: t("toolPassportText"), body: <PassportTool /> },
    { id: "resize", icon: FileImage, title: t("toolResize"), text: t("toolResizeText"), body: <ResizeTool /> },
    { id: "cv", icon: FileText, title: t("toolCv"), text: t("toolCvText"), body: <CvTool /> },
    { id: "qr", icon: QrCode, title: t("toolQr"), text: t("toolQrText"), body: <QrTool /> },
    { id: "pdf", icon: Camera, title: t("toolPdf"), text: t("toolPdfText"), body: <PdfTool /> },
    { id: "calculator", icon: Calculator, title: t("toolCalc"), text: t("toolCalcText"), body: <PrintCalculator services={services} /> },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl px-5 pt-10 md:px-10 md:pt-14">
      <div className="no-print animate-rise mx-auto max-w-3xl text-center">
        <p><span className="kicker">{t("toolsBadge")}</span></p>
        <h1 className="mt-5 text-[38px] font-bold leading-[1.2] text-ink md:text-[54px]">
          {t("toolsTitle1")}
          <span className="block text-primary">{t("toolsTitle2")}</span>
        </h1>
        <p className="mx-auto mt-4 flex max-w-xl items-start justify-center gap-2 text-left text-[16px] leading-relaxed text-body">
          <ShieldCheck size={19} className="mt-0.5 shrink-0 text-primary" />
          {t("toolsPrivacy")}
        </p>
      </div>

      {/* Tool tiles, two column grid */}
      <div className="no-print mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-3 md:gap-4 lg:grid-cols-3">
        {tools.map((tool) => (
          <a
            key={tool.id}
            href={`#${tool.id}`}
            className="group rounded-3xl border border-line bg-white p-5 transition hover:border-primary active:scale-[0.98] md:p-6"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-soft text-primary transition group-hover:bg-primary group-hover:text-white">
              <tool.icon size={27} />
            </span>
            <span className="mt-4 block text-[17px] font-bold leading-snug text-ink group-hover:text-primary">
              {tool.title}
            </span>
            <span className="mt-1 block text-sm leading-relaxed text-muted">{tool.text}</span>
          </a>
        ))}
      </div>

      <div className="mx-auto max-w-4xl">
        {tools.map((tool) => (
          <Reveal key={tool.id}>
            <section id={tool.id} className={`scroll-mt-24 pt-14 md:pt-20 ${tool.id === "cv" ? "" : "no-print"}`}>
              <div className="no-print flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                  <tool.icon size={22} />
                </span>
                <div>
                  <h2 className="text-[26px] font-bold leading-tight text-ink md:text-3xl">{tool.title}</h2>
                  <p className="mt-0.5 text-muted">{tool.text}</p>
                </div>
              </div>
              <div className={tool.id === "cv" || tool.id === "calculator" ? "mt-6" : "mt-6 rounded-3xl border border-line bg-white p-5 md:p-7"}>
                {tool.body}
              </div>
            </section>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
