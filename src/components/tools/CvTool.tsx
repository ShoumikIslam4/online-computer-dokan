"use client";

import { useState } from "react";
import { Printer } from "lucide-react";

type Cv = {
  name: string;
  title: string;
  phone: string;
  email: string;
  address: string;
  objective: string;
  education: string;
  experience: string;
  skills: string;
};

const EMPTY: Cv = {
  name: "",
  title: "",
  phone: "",
  email: "",
  address: "",
  objective: "",
  education: "",
  experience: "",
  skills: "",
};

function lines(text: string): string[] {
  return text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-6">
      <h3 className="border-b border-line pb-1.5 text-[12px] font-bold uppercase tracking-[0.16em] text-ink">
        {title}
      </h3>
      <div className="mt-2.5 text-[14px] leading-relaxed text-body">{children}</div>
    </div>
  );
}

export default function CvTool() {
  const [cv, setCv] = useState<Cv>(EMPTY);
  const set = (key: keyof Cv) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setCv((prev) => ({ ...prev, [key]: e.target.value }));

  const contact = [cv.phone, cv.email, cv.address].filter((v) => v.trim());
  const education = lines(cv.education);
  const experience = lines(cv.experience);
  const skills = cv.skills
    .split(/[,\n]/)
    .map((s) => s.trim())
    .filter(Boolean);
  const hasName = cv.name.trim().length >= 2;

  const field = (
    key: keyof Cv,
    label: string,
    placeholder: string,
    type = "text",
  ) => (
    <div>
      <label className="label" htmlFor={`cv-${key}`}>{label}</label>
      <input
        id={`cv-${key}`}
        type={type}
        className="input"
        placeholder={placeholder}
        value={cv[key]}
        onChange={set(key)}
      />
    </div>
  );

  const area = (key: keyof Cv, label: string, placeholder: string, rows = 3) => (
    <div>
      <label className="label" htmlFor={`cv-${key}`}>{label}</label>
      <textarea
        id={`cv-${key}`}
        rows={rows}
        className="input"
        placeholder={placeholder}
        value={cv[key]}
        onChange={set(key)}
      />
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
      <div className="no-print space-y-5">
        {field("name", "আপনার নাম", "যেমন: মোঃ রাকিব হাসান")}
        {field("title", "কোন পদের জন্য? (যদি থাকে)", "যেমন: Sales Executive")}
        <div className="grid gap-5 sm:grid-cols-2">
          {field("phone", "মোবাইল নম্বর", "01XXXXXXXXX", "tel")}
          {field("email", "Email", "you@example.com", "email")}
        </div>
        {field("address", "ঠিকানা", "এলাকা, জেলা")}
        {area(
          "objective",
          "নিজের সম্পর্কে দুই লাইন",
          "যেমন: পরিশ্রমী ও দায়িত্বশীল। দোকানের কাজে ২ বছরের অভিজ্ঞতা আছে।",
          2,
        )}
        {area(
          "education",
          "শিক্ষা (প্রতি লাইনে একটা)",
          "SSC — Rangpur Zilla School (2020)\nHSC — Carmichael College (2022)",
        )}
        {area(
          "experience",
          "কাজের অভিজ্ঞতা (প্রতি লাইনে একটা)",
          "Salesman — ABC Store, Rangpur (2022–এখন)\nComputer operator — XYZ Dokan (2021–2022)",
        )}
        {area("skills", "দক্ষতা (কমা দিয়ে আলাদা করুন)", "MS Word, Excel, Typing, হিসাব রাখা", 2)}

        <button
          type="button"
          onClick={() => window.print()}
          disabled={!hasName}
          className="btn-primary min-h-[52px] w-full px-6 text-[16px] sm:w-auto"
        >
          <Printer size={19} /> Print / PDF download
        </button>
        <p className="text-sm leading-relaxed text-muted">
          {hasName
            ? "Print চাপলে শুধু CV টাই আসবে। PDF চাইলে print-এর জায়গায় “Save as PDF” বেছে নিন।"
            : "আগে আপনার নামটা লিখুন, তারপর print করা যাবে।"}
        </p>
      </div>

      {/* Live A4 preview — print-e sudhu eitai jay */}
      <div>
        <div className="cv-sheet mx-auto aspect-[210/297] w-full max-w-[560px] overflow-hidden rounded-2xl border border-line bg-white p-7 shadow-soft md:p-9">
          <h3
            className={`text-[26px] font-bold leading-tight tracking-tight ${
              cv.name.trim() ? "text-ink" : "text-faint"
            }`}
          >
            {cv.name.trim() || "আপনার নাম"}
          </h3>
          {cv.title.trim() && (
            <p className="mt-1 text-[15px] font-semibold text-primary">{cv.title.trim()}</p>
          )}
          {contact.length > 0 && (
            <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
              {contact.join("  ·  ")}
            </p>
          )}

          {cv.objective.trim() && (
            <Section title="Objective">
              <p>{cv.objective.trim()}</p>
            </Section>
          )}
          {education.length > 0 && (
            <Section title="Education">
              <ul className="space-y-1.5">
                {education.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </Section>
          )}
          {experience.length > 0 && (
            <Section title="Experience">
              <ul className="space-y-1.5">
                {experience.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </Section>
          )}
          {skills.length > 0 && (
            <Section title="Skills">
              <p>{skills.join("  ·  ")}</p>
            </Section>
          )}

          {!cv.objective.trim() &&
            education.length === 0 &&
            experience.length === 0 &&
            skills.length === 0 && (
              <p className="mt-8 text-[14px] leading-relaxed text-faint">
                বাম পাশে তথ্য লিখলেই এখানে CV তৈরি হয়ে যাবে।
              </p>
            )}
        </div>
        <p className="no-print mt-3 text-center text-sm text-muted">
          A4 size-এর preview — লিখতে লিখতেই বদলে যাবে
        </p>
      </div>
    </div>
  );
}
