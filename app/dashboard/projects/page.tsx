"use client";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase-browser";
import { VOICES } from "@/lib/voices";
import { speak } from "@/lib/tts";
type P = { id: string; title: string; script: string; voice_id: string; pace: number; status: string; version: number };
const NEXT: Record<string, string> = { draft: "in_review", in_review: "approved", approved: "draft" };
export default function Projects() {
  const sb = supabaseBrowser(); const [rows, setRows] = useState<P[]>([]); const [err, setErr] = useState(""); const [loading, setLoading] = useState(true);
  const load = () => sb.from("cn_projects").select("*").order("updated_at", { ascending: false }).then(({ data, error }) => { setLoading(false); if (error) setErr(error.message); else setRows(data as P[]); });
  useEffect(() => { load(); }, []);
  async function advance(p: P) { await sb.from("cn_projects").update({ status: NEXT[p.status], version: p.version + 1, updated_at: new Date().toISOString() }).eq("id", p.id); load(); }
  async function del(p: P) { await sb.from("cn_projects").delete().eq("id", p.id); load(); }
  return (<div className="max-w-5xl"><div className="eyebrow">Projects</div><h1 className="mt-3 text-[44px] font-medium">Your projects</h1>
    {err && <p className="mt-4 border border-amber-500 bg-amber-50 p-3 text-sm">{err} — run <code>supabase/schema.sql</code> if tables are missing.</p>}
    {loading ? <p className="mt-6 text-mute">Loading…</p> : <ul className="mt-6 space-y-4">{rows.length === 0 && !err && <li className="border border-ink/20 bg-white p-6 text-mute">Nothing here yet. Create a voiceover in the Studio.</li>}
      {rows.map((p) => { const v = VOICES.find((x) => x.id === p.voice_id); return (
        <li key={p.id} className="border border-ink/30 bg-white p-5"><div className="flex flex-wrap items-center justify-between gap-3"><div><div className="text-xl font-medium">{p.title}</div><div className="font-mono text-xs text-mute">{v?.name} · v{p.version} · {p.status.replace("_", " ")}</div></div>
          <div className="flex gap-2"><button className="btn-line !px-4 !py-2 !text-sm" onClick={() => speak(p.script, { lang: v?.lang, gender: v?.gender, rate: p.pace })}>Play</button><button className="btn-dark !px-4 !py-2 !text-sm" onClick={() => advance(p)}>Move to {NEXT[p.status].replace("_", " ")}</button><button className="btn-line !px-4 !py-2 !text-sm" onClick={() => del(p)}>Delete</button></div></div>
          <p className="mt-3 line-clamp-2 text-mute">{p.script}</p></li>); })}</ul>}
  </div>);
}
