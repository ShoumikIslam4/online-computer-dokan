import Link from "next/link";
import { Clock, MapPin, MessageCircle, Phone, Printer, Image as ImageIcon, FileText, Globe, Ticket, Wrench } from "lucide-react";
import { CATEGORIES, getActiveServices, getSettings, taka, unitLabel } from "@/lib/shop";

export const dynamic = "force-dynamic";

const CATEGORY_ICONS: Record<string, typeof Printer> = {
  Print: Printer,
  "Photo & Design": ImageIcon,
  "Typing & Office": FileText,
  "Online Form": Globe,
  "Ticket & Bill": Ticket,
  "Computer Service": Wrench,
};

export default async function HomePage() {
  const [settings, services] = await Promise.all([getSettings(), getActiveServices()]);
  const whatsappDigits = settings.whatsapp?.replace(/\D/g, "");

  return (
    <div>
      {/* Hero */}
      <header className="bg-navy px-5 pb-6 pt-8 text-white">
        <h1 className="text-2xl font-extrabold">{settings.shopName}</h1>
        <p className="mt-1 text-sm text-gray-300">Print • Design • CV • Online Form — বাসা থেকেই order করুন</p>
        <div className="mt-4 space-y-1 text-sm text-gray-200">
          <p className="flex items-center gap-2"><Clock size={16} /> {settings.openingHours}</p>
          {settings.address && (
            <p className="flex items-center gap-2"><MapPin size={16} /> {settings.address}</p>
          )}
        </div>
        <div className="mt-5 flex gap-3">
          <Link href="/order" className="flex-1 rounded-xl bg-brand px-4 py-3 text-center font-bold text-white">
            Order করুন
          </Link>
          {settings.phone && (
            <a href={`tel:${settings.phone}`} className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 font-bold text-navy">
              <Phone size={18} /> Call
            </a>
          )}
          {whatsappDigits && (
            <a
              href={`https://wa.me/${whatsappDigits.startsWith("880") ? whatsappDigits : "880" + whatsappDigits.replace(/^0/, "")}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-xl bg-green-600 px-4 py-3 font-bold text-white"
            >
              <MessageCircle size={18} /> WhatsApp
            </a>
          )}
        </div>
      </header>

      <div id="services" className="space-y-6 px-4 pt-5">
        {services.length === 0 && (
          <div className="card text-center text-gray-600">
            Service এখনো যোগ করা হয়নি। Admin panel থেকে যোগ করুন।
          </div>
        )}
        {CATEGORIES.map((cat) => {
          const list = services.filter((s) => s.category === cat);
          if (list.length === 0) return null;
          const Icon = CATEGORY_ICONS[cat] || Printer;
          return (
            <section key={cat}>
              <h2 className="mb-2 flex items-center gap-2 text-lg font-bold text-navy">
                <Icon size={20} className="text-brand" /> {cat}
              </h2>
              <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
                {list.map((s, i) => (
                  <Link
                    key={s.id}
                    href={`/order?service=${s.id}`}
                    className={`flex items-center justify-between px-4 py-3.5 active:bg-gray-50 ${i > 0 ? "border-t border-gray-100" : ""}`}
                  >
                    <span>
                      <span className="block font-semibold">{s.name}</span>
                      {s.description && <span className="block text-xs text-gray-500">{s.description}</span>}
                    </span>
                    <span className="whitespace-nowrap font-bold text-brand">
                      {taka(s.price)}
                      {unitLabel(s.unit) && <span className="text-xs font-normal text-gray-500"> {unitLabel(s.unit)}</span>}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}

        <Link href="/track" className="card block text-center font-bold text-navy">
          Order করেছেন? Tracking দেখুন →
        </Link>
      </div>
    </div>
  );
}
