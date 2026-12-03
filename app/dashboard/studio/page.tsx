"use client";
import { useEffect, useState } from "react";
import { VOICES } from "@/lib/voices";
import { speak, stopSpeaking } from "@/lib/tts";
import { supabaseBrowser } from "@/lib/supabase-browser";

const words = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);
export default function Studio() {
  const [title, setTitle] = useState("Untitled voiceover");
  const [script, setScript] = useState("");
  const [voice, setVoice] = useState(VOICES[0].id);
  const [pace, setPace] = useState(1);
  const [pron, setPron] = useState<{ id?: string; word: string; respelling: string }[]>([]);
  const [pw, setPw] = useState(""); const [pr, setPr] = useState("");
  const [playing, setPlaying] = useState(false); const [msg, setMsg] = useState(""); const [assist, setAssist] = useState(false);
  const sb = supabaseBrowser(); const v = VOICES.find((x) => x.id === voice)!;
  const minutes = words(script) / 150 / pace;

  useEffect(() => { sb.from("cn_pronunciations").select("id,word,respelling").then(({ data }) => data && setPron(data)); }, []);
  const applied = () => pron.reduce((t, p) => t.replace(new RegExp(`\\b${p.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "gi"), p.respelling), script);

  function play() {
    if (playing) { stopSpeaking(); setPlaying(false); return; }
    if (!script.trim()) { setMsg("Write or paste a script first."); return; }
    setPlaying(true);
    const ok = speak(applied(), { lang: v.lang, gender: v.gender, rate: pace, onEnd: () => setPlaying(false) });
    if (!ok) setMsg("This browser does not support speech synthesis.");
  }
  async function save() {
    setMsg("");
    if (!script.trim()) return setMsg("Nothing to save yet.");
    const { data: { user } } = await sb.auth.getUser(); if (!user) return setMsg("Please sign in again.");
    const { data, error } = await sb.from("cn_projects").insert({ user_id: user.id, title, script, voice_id: voice, pace }).select("id").single();
    if (error) return setMsg(`Could not save: ${error.message}${/schema cache|does not exist/i.test(error.message) ? " — run supabase/schema.sql first." : ""}`);
    await sb.from("cn_usage_events").insert({ user_id: user.id, minutes: Number(minutes.toFixed(2)), project_id: data.id });
    setMsg("Saved to Projects.");
  }
  async function addPron() {
    if (!pw.trim() || !pr.trim()) return;
    const { data: { user } } = await sb.auth.getUser();
    const { data, error } = await sb.from("cn_pronunciations").insert({ user_id: user!.id, word: pw.trim(), respelling: pr.trim() }).select("id,word,respelling").single();
    if (error) return setMsg(error.message);
    setPron([...pron, data]); setPw(""); setPr("");
  }
  async function polish() {
    setAssist(true); setMsg("");
    const r = await fetch("/api/script-assist", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ script }) });
    const j = await r.json(); setAssist(false);
    if (!r.ok) return setMsg(j.error || "Script assist failed."); setScript(j.script);
  }
  return (<div className="max-w-5xl">
    <div className="eyebrow">Studio</div><h1 className="mt-3 text-[44px] font-medium leading-tight">Voiceover Studio</h1>
    <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-4">
        <input className="field" value={title} onChange={(e) => setTitle(e.target.value)} aria-label="Project title" />
        <textarea className="field min-h-[280px]" value={script} onChange={(e) => setScript(e.target.value)} placeholder="Paste your script here…" aria-label="Script" />
        <div className="flex flex-wrap items-center gap-3">
          <button onClick={play} className="btn-blue">{playing ? "Stop" : "Preview voiceover"}</button>
          <button onClick={save} className="btn-dark">Save project</button>
          <button onClick={polish} disabled={assist || !script.trim()} className="btn-line disabled:opacity-50">{assist ? "Polishing…" : "AI script assist"}</button>
          <span className="font-mono text-sm text-mute">{words(script)} words · ~{minutes.toFixed(1)} min</span>
        </div>
        {msg && <p role="status" className="border border-ink/30 bg-white px-3 py-2 text-sm">{msg}</p>}
      </div>
      <div className="space-y-6">
        <div className="border border-ink/30 bg-white p-5"><div className="eyebrow">Voice</div>
          <select className="field mt-3" value={voice} onChange={(e) => setVoice(e.target.value)}>{VOICES.map((x) => <option key={x.id} value={x.id}>{x.name} — {x.locale} — {x.tone}</option>)}</select>
          <label className="mt-4 block text-sm">Pace: {pace.toFixed(2)}×<input type="range" min={0.6} max={1.6} step={0.05} value={pace} onChange={(e) => setPace(+e.target.value)} className="w-full" /></label></div>
        <div className="border border-ink/30 bg-white p-5"><div className="eyebrow">Pronunciation library</div>
          <div className="mt-3 flex gap-2"><input className="field" placeholder="Word" value={pw} onChange={(e) => setPw(e.target.value)} /><input className="field" placeholder="Say it as" value={pr} onChange={(e) => setPr(e.target.value)} /></div>
          <button onClick={addPron} className="btn-dark mt-3 !py-2">Add</button>
          <ul className="mt-3 text-sm">{pron.map((p) => <li key={p.id} className="border-t border-ink/10 py-2"><b>{p.word}</b> → {p.respelling}</li>)}</ul></div>
      </div>
    </div>
    <p className="mt-8 text-sm text-mute">Preview uses your browser/device speech engine. Studio-grade WAV/MP3 rendering needs a TTS provider key (not configured yet).</p>
  </div>);
}
