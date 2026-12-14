import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import Reveal from "@/components/Reveal";
import CvTool from "@/components/tools/CvTool";
import PassportTool from "@/components/tools/PassportTool";
import ResizeTool from "@/components/tools/ResizeTool";

export const metadata: Metadata = {
  title: "Free Tools — Easy Store, Rangpur",
  description:
    "Passport ছবি বানান, ছবি ছোট করুন, CV বানান — সব ফ্রি, ফোনেই। কোনো file upload হয় না।",
};

const TOOLS = [
  {
    id: "passport",
    step: "১",
    title: "Passport ছবি বানান",
    text: "নিজের ছবি থেকে print-ready ৪ copy-র sheet তৈরি করুন।",
    body: <PassportTool />,
  },
  {
    id: "resize",
    step: "২",
    title: "ছবি ছোট করুন",
    text: "Online form upload-এর জন্য ছবির size কমান, quality ঠিক রেখে।",
    body: <ResizeTool />,
  },
  {
    id: "cv",
    step: "৩",
    title: "CV বানান",
    text: "তথ্য লিখলেই সাজানো CV — print করুন বা PDF রাখুন।",
    body: <CvTool />,
  },
];

export default function ToolsPage() {
  return (
    <div className="px-5 pt-8 md:px-8 md:pt-12">
      <div className="no-print">
        <p className="flex items-center gap-2 text-sm font-semibold text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
          Easy Store · Free tools
        </p>
        <h1 className="mt-3 max-w-2xl text-[36px] font-bold leading-[1.12] tracking-tight text-ink md:text-5xl">
          দোকানের কাজ,
          <span className="block">এখন ফোনেই।</span>
        </h1>
        <p className="mt-3.5 flex max-w-xl items-start gap-2 text-[16px] leading-relaxed text-muted">
          <ShieldCheck size={19} className="mt-0.5 shrink-0 text-primary" />
          আপনার ছবি আর তথ্য ফোনেই থাকে — কোনো file আমাদের কাছে upload হয় না,
          কেউ দেখতেও পায় না।
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {TOOLS.map((tool) => (
            <a key={tool.id} href={`#${tool.id}`} className="chip">
              {tool.title}
            </a>
          ))}
        </div>
      </div>

      {TOOLS.map((tool) => (
        <Reveal key={tool.id}>
          <section
            id={tool.id}
            className={`scroll-mt-24 pt-12 md:pt-16 ${tool.id === "cv" ? "" : "no-print"}`}
          >
            <div className="no-print">
              <p className="text-[15px] font-bold text-primary">{tool.step}</p>
              <h2 className="mt-1.5 text-[26px] font-bold tracking-tight text-ink md:text-3xl">
                {tool.title}
              </h2>
              <p className="mt-1.5 text-muted">{tool.text}</p>
            </div>
            <div
              className={
                tool.id === "cv"
                  ? "mt-6"
                  : "mt-6 rounded-3xl border border-line bg-white p-5 md:p-7"
              }
            >
              {tool.body}
            </div>
          </section>
        </Reveal>
      ))}
    </div>
  );
}
