"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight, Play, Pause, Bot, BookOpen, Rocket, Video, Megaphone, Globe, GraduationCap, MessageSquareHeart } from "lucide-react";
import { VOICES } from "@/lib/voices";
import { speak, stopSpeaking } from "@/lib/tts";

export function VoiceGrid() {
  const [playing, setPlaying] = useState<string | null>(null);
  const toggle = (id: string, lang: string, gender: "m" | "f", name: string) => {
    if (playing === id) { stopSpeaking(); setPlaying(null); return; }
    setPlaying(id);
    speak(`Hi, I'm ${name.split(" ")[0]}. Let's make your next script sound exactly right.`, { lang, gender, onEnd: () => setPlaying(null) });
  };
  return (
    <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
      {VOICES.map((v) => (
        <div key={v.id}>
          <div className="relative aspect-[3/4] overflow-hidden" style={{ background: v.photo }}>
            <span className="absolute inset-0 flex items-center justify-center text-[72px] font-medium text-white/80">{v.name.split(" ").map((w) => w[0]).join("")}</span>
          </div>
          <div className="mt-3 flex items-start justify-between">
            <div><div className="text-[17px]">{v.name}</div><div className="mt-2 font-mono text-[13px] tracking-wider text-mute">{v.locale}</div></div>
            <button aria-label={`Play ${v.name}`} onClick={() => toggle(v.id, v.lang, v.gender, v.name)} className="bg-ink p-4 text-white">{playing === v.id ? <Pause size={16} /> : <Play size={16} fill="currentColor" />}</button>
          </div>
          <div className="mt-3 text-[17px] text-mute">{v.tone}</div>
        </div>
      ))}
    </div>
  );
}

const UC = [
  { i: Bot, t: "Agentic content production", d: "Create voiceover from Claude, ChatGPT, Copilot, or your own AI agents without opening another app.", tag: "PRODUCT EXPLAINER", who: "JAY S.", slug: "agentic-content" },
  { i: BookOpen, t: "Customer education", d: "Turn help articles and onboarding flows into narrated walkthroughs that stay current as your product changes.", tag: "ONBOARDING GUIDE", who: "MAYA R.", slug: "customer-education" },
  { i: Rocket, t: "Product marketing", d: "Launch videos, feature announcements and demos with a consistent brand voice in every release.", tag: "LAUNCH VIDEO", who: "OWEN K.", slug: "product-marketing" },
  { i: Video, t: "Courses & continuing ed", d: "Narrate full course catalogs and update a single lesson without rebooking talent.", tag: "COURSE MODULE", who: "ELLA D.", slug: "courses" },
  { i: Megaphone, t: "Advertising", d: "Produce, test and version ad reads across channels at broadcast quality.", tag: "30-SECOND SPOT", who: "SAM B.", slug: "advertising" },
  { i: Globe, t: "Multilingual & localization", d: "Publish the same script in many languages and accents with shared pronunciations.", tag: "LOCALIZED EDIT", who: "INES M.", slug: "localization" },
  { i: GraduationCap, t: "Corporate training", d: "Compliance and enablement content that employees can actually listen to, kept up to date.", tag: "TRAINING MODULE", who: "RAY T.", slug: "courses" },
  { i: MessageSquareHeart, t: "Podcasts & audio", d: "Intros, ad inserts and narrated articles produced on a predictable schedule.", tag: "AUDIO ARTICLE", who: "LENA F.", slug: "advertising" },
];
export function UseCases() {
  const [i, setI] = useState(0); const u = UC[i];
  return (
    <div className="grid gap-0 bg-paper p-5 md:grid-cols-[0.9fr_1fr] lg:grid-cols-[0.8fr_1.2fr] lg:p-8">
      <ul className="lg:pr-8">
        {UC.map((x, k) => (
          <li key={x.t}><button onClick={() => setI(k)} className={`flex w-full items-center gap-5 border-b border-ink/20 p-5 text-left ${k === i ? "bg-ink text-white" : ""}`}>
            <span className={`flex h-[80px] w-[80px] shrink-0 items-center justify-center ${k === i ? "bg-lime text-ink" : "bg-paper2 text-ink"}`}><x.i size={28} /></span>
            <span className="flex-1 text-[24px] font-medium leading-tight">{x.t}</span><ChevronRight size={18} /></button></li>
        ))}
      </ul>
      <div className="fade-in flex flex-col justify-end p-6 lg:p-8" key={i}>
        <div className="mb-10 font-mono text-[15px] text-mute">{String(i + 1).padStart(2, "0")} / {String(UC.length).padStart(2, "0")}</div>
        <h3 className="text-[48px] font-medium leading-[1.05]">{u.t}</h3>
        <p className="mt-6 text-[22px] leading-9">{u.d}</p>
        <Link href={`/solutions/${u.slug}`} className="btn-dark mt-8 w-fit">Learn more <ArrowRight size={18} /></Link>
      </div>
    </div>
  );
}

const FAQ = [
  ["Are the voices AI-generated?", "Each voice is built from recordings of a real voice actor who gave consent and is paid whenever their voice is used."],
  ["Can I fix a mispronounced word once?", "Yes. Add the word to the pronunciation library and it is corrected in every project, every language and every future file."],
  ["How do approvals work?", "Reviewers comment on versions directly. Comments become new versions and the final sign-off is recorded with the version history."],
  ["Can my AI agent call ClearNarrator?", "Agents and API access let tools like Claude, ChatGPT and Copilot produce voiceover straight into your workspace."],
  ["What audio quality do I get?", "Studio-grade WAV and MP3 export suitable for film, video, e-learning and broadcast."],
];
export function Faq() {
  const [o, setO] = useState(0);
  return <div className="border-t border-ink/20">{FAQ.map(([q, a], k) => (
    <div key={q} className="border-b border-ink/20"><button onClick={() => setO(o === k ? -1 : k)} className="flex w-full items-center justify-between py-6 text-left text-[24px] font-medium"><span>{q}</span><span className="font-mono">{o === k ? "−" : "+"}</span></button>
      {o === k && <p className="fade-in max-w-3xl pb-6 text-[18px] leading-8 text-mute">{a}</p>}</div>))}</div>;
}
