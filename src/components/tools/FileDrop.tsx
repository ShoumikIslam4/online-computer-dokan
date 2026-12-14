"use client";

import { useRef, useState } from "react";
import { ImageUp } from "lucide-react";

/** Boro, sohoj image upload area — chap ba drag-drop. */
export default function FileDrop({
  onFile,
  label = "ছবি বেছে নিন",
  hint = "চাপুন বা ছবি টেনে এনে ছাড়ুন",
}: {
  onFile: (file: File) => void;
  label?: string;
  hint?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={label}
      onClick={() => inputRef.current?.click()}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
      }}
      onDragOver={(e) => {
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragOver(false);
        const f = e.dataTransfer.files?.[0];
        if (f) onFile(f);
      }}
      className={`flex cursor-pointer flex-col items-center justify-center rounded-3xl border border-dashed px-5 py-10 text-center transition ${
        dragOver ? "border-primary bg-primary-soft" : "border-faint/60 hover:border-faint"
      }`}
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-surface text-muted">
        <ImageUp size={22} />
      </span>
      <span className="mt-3 text-[16px] font-semibold text-ink">{label}</span>
      <span className="mt-0.5 text-sm text-muted">{hint}</span>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onFile(f);
          e.target.value = "";
        }}
      />
    </div>
  );
}
