"use client";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase-browser";
export default function Settings() {
  const sb = supabaseBrowser(); const [email, setEmail] = useState(""); const [name, setName] = useState(""); const [pw, setPw] = useState(""); const [msg, setMsg] = useState("");
  useEffect(() => { sb.auth.getUser().then(({ data }) => { setEmail(data.user?.email || ""); setName(data.user?.user_metadata?.full_name || ""); }); }, []);
  async function saveName() { const { error } = await sb.auth.updateUser({ data: { full_name: name } }); setMsg(error ? error.message : "Profile updated."); }
  async function savePw() { if (pw.length < 8) return setMsg("Password must be at least 8 characters."); const { error } = await sb.auth.updateUser({ password: pw }); setMsg(error ? error.message : "Password changed."); setPw(""); }
  return (<div className="max-w-xl"><div className="eyebrow">Settings</div><h1 className="mt-3 text-[44px] font-medium">Account</h1>
    <div className="mt-6 space-y-4"><div><label className="text-sm font-medium">Email</label><input className="field" value={email} disabled /></div>
      <div><label className="text-sm font-medium">Full name</label><input className="field" value={name} onChange={(e) => setName(e.target.value)} /></div><button className="btn-dark" onClick={saveName}>Save profile</button>
      <div className="pt-6"><label className="text-sm font-medium">New password</label><input type="password" className="field" value={pw} onChange={(e) => setPw(e.target.value)} /></div><button className="btn-dark" onClick={savePw}>Change password</button>
      {msg && <p role="status" className="border border-ink/30 bg-white px-3 py-2 text-sm">{msg}</p>}</div></div>);
}
