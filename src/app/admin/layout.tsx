import AdminNav from "@/components/AdminNav";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="animate-rise">
      <AdminNav />
      <div className="mx-auto w-full max-w-5xl px-5 pb-16 pt-7 md:px-8">{children}</div>
    </div>
  );
}
