"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CATEGORIES, unitLabel } from "@/lib/format";

export type AdminService = {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  active: boolean;
};

const UNITS = [
  { value: "fixed", label: "Fixed দাম" },
  { value: "per_page", label: "প্রতি পেজ" },
  { value: "per_piece", label: "প্রতি পিস" },
  { value: "starting", label: "থেকে শুরু" },
];

export default function ServicesManager({ initial, readOnly = false }: { initial: AdminService[]; readOnly?: boolean }) {
  const router = useRouter();
  const [services, setServices] = useState(initial);
  const [prices, setPrices] = useState<Record<string, string>>(
    Object.fromEntries(initial.map((s) => [s.id, String(s.price)]))
  );
  const [msg, setMsg] = useState("");
  const [newName, setNewName] = useState("");
  const [newCategory, setNewCategory] = useState(CATEGORIES[0]);
  const [newPrice, setNewPrice] = useState("");
  const [newUnit, setNewUnit] = useState("fixed");

  async function patch(id: string, body: Record<string, unknown>) {
    const res = await fetch(`/api/admin/services/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "হয়নি");
    setServices((prev) => prev.map((s) => (s.id === id ? { ...s, ...data.service } : s)));
    router.refresh();
  }

  async function savePrice(s: AdminService) {
    try {
      await patch(s.id, { price: parseInt(prices[s.id], 10) });
      setMsg(`"${s.name}" দাম save হয়েছে ✓`);
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "হয়নি");
    }
  }

  async function addService(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await fetch("/api/admin/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newName, category: newCategory, price: parseInt(newPrice, 10), unit: newUnit }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "হয়নি");
      setServices((prev) => [...prev, data.service]);
      setPrices((prev) => ({ ...prev, [data.service.id]: String(data.service.price) }));
      setNewName("");
      setNewPrice("");
      setMsg("নতুন service যোগ হয়েছে ✓");
      router.refresh();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "হয়নি");
    }
  }

  return (
    <div>
      {msg && <p className={`mb-3 rounded-2xl px-4 py-3.5 font-bold ${msg.includes("✓") ? "bg-emerald2/10 text-emerald2" : "bg-red-50 text-red-600"}`}>{msg}</p>}
      {CATEGORIES.map((cat) => {
        const list = services.filter((s) => s.category === cat);
        if (list.length === 0) return null;
        return (
          <section key={cat} className="mb-5">
            <h2 className="mb-2 text-lg font-extrabold text-deep">{cat}</h2>
            <div className="space-y-2">
              {list.map((s) => (
                <div key={s.id} className={`card flex items-center gap-2 !p-3.5 ${s.active ? "" : "opacity-50"}`}>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{s.name}</p>
                    <p className="text-xs text-gray-500">{unitLabel(s.unit) || "Fixed"}</p>
                  </div>
                  <input
                    type="number" min={0} inputMode="numeric"
                    className="w-20 rounded-xl border border-[#E2E8F0] bg-cream px-2 py-2.5 text-right font-extrabold text-deep outline-none focus:border-emerald2"
                    value={prices[s.id] ?? ""} disabled={readOnly}
                    onChange={(e) => setPrices((p) => ({ ...p, [s.id]: e.target.value }))}
                  />
                  <button onClick={() => savePrice(s)} className="min-h-[46px] rounded-xl bg-emerald2 px-3.5 py-2.5 font-extrabold text-white active:scale-95 disabled:opacity-50" disabled={readOnly}>
                    Save
                  </button>
                  <button
                    onClick={() => patch(s.id, { active: !s.active }).catch(() => setMsg("হয়নি"))}
                    className={`min-h-[46px] rounded-xl px-3.5 py-2.5 font-extrabold active:scale-95 disabled:opacity-50 ${s.active ? "bg-cream text-gray-600 ring-1 ring-[#E2E8F0]" : "bg-gold text-white"}`} disabled={readOnly}
                  >
                    {s.active ? "বন্ধ" : "চালু"}
                  </button>
                </div>
              ))}
            </div>
          </section>
        );
      })}

      <form onSubmit={addService} className="card space-y-3">
        <h2 className="text-lg font-extrabold text-deep">নতুন service যোগ করুন</h2>
        <input className="input" placeholder="Service-এর নাম" value={newName} onChange={(e) => setNewName(e.target.value)} required />
        <div className="grid grid-cols-3 gap-2">
          <select className="input" value={newCategory} onChange={(e) => setNewCategory(e.target.value)}>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <input className="input" type="number" min={0} placeholder="দাম ৳" value={newPrice} onChange={(e) => setNewPrice(e.target.value)} required />
          <select className="input" value={newUnit} onChange={(e) => setNewUnit(e.target.value)}>
            {UNITS.map((u) => <option key={u.value} value={u.value}>{u.label}</option>)}
          </select>
        </div>
        <button type="submit" disabled={readOnly} className="btn-primary">যোগ করুন</button>
      </form>
    </div>
  );
}
