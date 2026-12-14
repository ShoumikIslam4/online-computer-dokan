import AdminNav from "@/components/AdminNav";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="-mb-24">
      <AdminNav />
      <div className="px-4 pb-10 pt-5">{children}</div>
    </div>
  );
}
