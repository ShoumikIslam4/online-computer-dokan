import AdminNav from "@/components/AdminNav";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="animate-rise">
      <AdminNav />
      <div className="mx-auto w-full max-w-4xl px-4 pb-16 pt-6">{children}</div>
    </div>
  );
}
