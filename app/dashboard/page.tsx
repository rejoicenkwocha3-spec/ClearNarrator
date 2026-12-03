import Link from "next/link";
import { getAccount } from "@/lib/account";
import { supabaseServer } from "@/lib/supabase-server";
export const dynamic = "force-dynamic";
export default async function Overview() {
  const a = await getAccount();
  const { data: recent } = await supabaseServer().from("cn_projects").select("id,title,status,updated_at").order("updated_at", { ascending: false }).limit(5);
  const pct = Math.min(100, (a.used / a.allowance) * 100);
  return (<div className="max-w-5xl">
    <div className="eyebrow">Overview</div><h1 className="mt-3 text-[44px] font-medium leading-tight">Welcome{a.user.user_metadata?.full_name ? `, ${a.user.user_metadata.full_name.split(" ")[0]}` : ""}</h1>
    {!a.schemaReady && <p className="mt-4 border border-amber-500 bg-amber-50 p-3 text-sm">Database tables are not set up yet. Run <code>supabase/schema.sql</code> in the Supabase SQL editor to enable saving projects and usage tracking.</p>}
    <div className="mt-8 grid gap-5 md:grid-cols-3">
      <div className="border border-ink/30 bg-white p-6"><div className="eyebrow">Plan</div><div className="mt-2 text-3xl font-medium capitalize">{a.plan}</div></div>
      <div className="border border-ink/30 bg-white p-6 md:col-span-2"><div className="eyebrow">Minutes used this month</div><div className="mt-2 text-3xl font-medium">{a.used.toFixed(1)} / {a.allowance}</div><div className="mt-3 h-2 bg-ink/10"><div className="h-full bg-brand" style={{ width: `${pct}%` }} /></div></div>
    </div>
    <div className="mt-8 flex gap-4"><Link href="/dashboard/studio" className="btn-blue">New voiceover</Link><Link href="/dashboard/billing" className="btn-line">Upgrade</Link></div>
    <h2 className="mt-12 text-2xl font-medium">Recent projects</h2>
    <ul className="mt-4 divide-y divide-ink/15 border border-ink/20 bg-white">{(recent || []).length === 0 && <li className="p-5 text-mute">No projects yet — open the Studio to create your first.</li>}
      {(recent || []).map((p: any) => <li key={p.id} className="flex justify-between p-5"><Link href="/dashboard/projects" className="font-medium">{p.title}</Link><span className="font-mono text-sm text-mute">{p.status}</span></li>)}</ul>
  </div>);
}
