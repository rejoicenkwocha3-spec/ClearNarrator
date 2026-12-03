import Link from "next/link";
import { redirect } from "next/navigation";
import { LayoutDashboard, Mic, FolderOpen, CreditCard, Settings } from "lucide-react";
import { supabaseServer } from "@/lib/supabase-server";
import { Logo } from "@/components/Logo";
import { SignOut } from "@/components/SignOut";
const links = [["Overview", "/dashboard", LayoutDashboard], ["Studio", "/dashboard/studio", Mic], ["Projects", "/dashboard/projects", FolderOpen], ["Billing", "/dashboard/billing", CreditCard], ["Settings", "/dashboard/settings", Settings]] as const;
export default async function DashLayout({ children }: { children: React.ReactNode }) {
  const { data } = await supabaseServer().auth.getUser();
  if (!data.user) redirect("/login");
  return (
    <div className="min-h-screen md:flex">
      <aside className="bg-ink px-5 py-6 text-white md:w-[250px] md:shrink-0">
        <Link href="/"><Logo light /></Link>
        <nav className="mt-8 flex gap-1 overflow-x-auto md:flex-col">{links.map(([t, h, I]) => <Link key={t} href={h} className="flex items-center gap-3 whitespace-nowrap px-3 py-3 text-white/80 hover:bg-white/10 hover:text-white"><I size={18} />{t}</Link>)}</nav>
        <div className="mt-8 border-t border-white/15 pt-5 text-sm"><div className="mb-3 truncate text-white/50">{data.user.email}</div><SignOut /></div>
      </aside>
      <div className="flex-1 p-5 md:p-10">{children}</div>
    </div>
  );
}
