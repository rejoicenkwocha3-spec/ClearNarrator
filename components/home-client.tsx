"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronRight, Play, Pause, Check, Bot, BookOpen, Rocket, Video, Megaphone, Globe, GraduationCap, MessageSquareHeart } from "lucide-react";
import { VOICES } from "@/lib/voices";
import { speak, stopSpeaking } from "@/lib/tts";

function Pager({ i, n, set }: { i: number; n: number; set: (x: number) => void }) {
  return (
    <div className="flex items-center gap-5 font-mono text-[15px]">
      <span>{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
      <div className="h-[2px] w-40 bg-ink/15 md:w-72"><div className="h-full bg-ink transition-all" style={{ width: `${((i + 1) / n) * 100}%` }} /></div>
      <button aria-label="Previous" onClick={() => set((i - 1 + n) % n)} className="p-2 text-mute hover:text-ink"><ArrowLeft size={20} /></button>
      <button aria-label="Next" onClick={() => set((i + 1) % n)} className="bg-ink p-3 text-white"><ArrowRight size={20} /></button>
    </div>
  );
}

const SLIDES = [
  { items: ["Casting", "Direction", "Pronunciation", "Versions"], tab: "ClearNarrator Producer", label: "VOICEOVER WORKFLOW" },
  { items: ["Script import", "Voice audition", "Pacing & emphasis", "Review"], tab: "ClearNarrator Studio", label: "STUDIO WORKFLOW" },
  { items: ["Reviewer comments", "New versions", "Sign-off", "Publish"], tab: "ClearNarrator Approvals", label: "APPROVAL WORKFLOW" },
];
export function HeroWorkflow() {
  const [i, setI] = useState(0); const s = SLIDES[i];
  return (
    <div className="relative">
      <div className="relative min-h-[430px]">
        <div className="absolute -top-8 right-16 h-52 w-72 bg-pink" style={{ clipPath: "polygon(0 100%, 85% 0, 100% 100%)" }} />
        <div className="absolute -left-10 top-16 h-72 w-48 bg-pink" style={{ clipPath: "polygon(0 40%, 100% 0, 100% 100%)" }} />
        <div className="stripes absolute -left-10 bottom-0 z-0 h-52 w-24" />
        <div className="absolute -bottom-6 right-24 h-28 w-80 bg-pink" style={{ clipPath: "polygon(0 0, 100% 0, 80% 100%, 45% 40%, 20% 100%)" }} />
        <div className="shadow-hard relative z-10 ml-6 border border-ink bg-paper2">
          <div className="flex items-center justify-between border-b border-ink px-4 py-3 font-mono text-[12px] tracking-wider"><span><span className="mr-2 inline-block h-2 w-2 bg-brand" />{s.label}</span><span className="flex gap-1.5">{[0,1,2].map(k => <i key={k} className="h-3 w-3 rounded-full border border-ink" />)}</span></div>
          <div className="bg-tan"><div className="inline-block border-x border-t border-ink bg-paper px-4 py-3 text-[16px]">{s.tab}</div></div>
          <ul className="px-6 py-4">
            {[...s.items, "Review"].map((t, k, a) => (
              <li key={t} className="flex items-center gap-4 border-b border-ink/20 py-4 text-[17px] last:border-0">
                <span className={`flex h-6 w-6 items-center justify-center border ${k < a.length - 1 ? "border-brand bg-brand text-white" : "border-ink bg-paper"}`}>{k < a.length - 1 && <Check size={14} />}</span>{t}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-8 flex justify-end"><Pager i={i} n={SLIDES.length} set={setI} /></div>
    </div>
  );
}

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
            <svg viewBox="0 0 100 130" className="absolute inset-0 h-full w-full"><circle cx="50" cy="46" r="20" fill="rgba(255,255,255,.55)" /><path d="M10 130c0-30 18-48 40-48s40 18 40 48z" fill="rgba(255,255,255,.4)" /></svg>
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

const CASES = [
  { q: "“ClearNarrator is a game changer for content creators”", b: "I've produced over 6,500 minutes of voiceover in the Studio and I can't imagine going back to traditional recording. It would have cost far more than I ever budgeted for talent.", who: "Daniel W.", role: "Education & Media Development Manager", stat: "6,584", cap: "MINUTES OF VOICEOVER CREATED WITH CLEARNARRATOR" },
  { q: "“Our localized courses ship in days, not quarters”", b: "Pronunciation fixes propagate to every file, so our reviewers stop chasing the same word across fourteen languages.", who: "Priya S.", role: "Head of Learning Operations", stat: "14", cap: "LANGUAGES PUBLISHED FROM ONE SCRIPT" },
  { q: "“Approvals finally live next to the audio”", b: "Reviewer comments turn into new versions inside the workflow. Nobody emails WAV files around anymore.", who: "Marcus T.", role: "Director of Product Marketing", stat: "-72%", cap: "REVIEW CYCLE TIME" },
];
export function Proof() {
  const [i, setI] = useState(0); const c = CASES[i];
  return (
    <>
      <div className="mt-14"><Pager i={i} n={CASES.length} set={setI} /></div>
      <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr_0.9fr]">
        <div className="fade-in grid border border-ink/70 bg-paper sm:grid-cols-[1fr_0.7fr]" key={i}>
          <div className="border-ink/70 p-8 sm:border-r">
            <h3 className="text-[34px] font-medium leading-[1.1]">{c.q}</h3>
            <p className="mt-6 text-[19px] leading-8">{c.b}</p>
            <div className="mt-14 text-[19px]"><b>{c.who}</b><div>{c.role}</div></div>
          </div>
          <div className="p-8"><div className="text-[64px] font-medium leading-none text-brand">{c.stat}</div><div className="mt-4 font-mono text-[13px] leading-5">{c.cap}</div></div>
        </div>
        {[["NORTHWIND LEARNING", "How a learning team cut production time drastically", "“If you're recording it yourself, you have to get it just right. With ClearNarrator it's paste, generate, done in minutes.”", "#8aa0b5"], ["4IMPRINT-STYLE RETAIL", "How a retail brand got more flexible with video workflows", "“ClearNarrator made creating narration for every product page feel effortless.”", "#c9b08a"]].map(([tag, t, q, bg]) => (
          <article key={tag} className="border border-ink/20 bg-white">
            <div className="relative h-60 overflow-hidden" style={{ background: bg }}><span className="absolute left-4 top-4 font-mono text-[13px] text-brandDark">{tag}</span></div>
            <div className="p-6"><span className="bg-paper2 px-3 py-1.5 font-mono text-[13px]">CASE STUDY</span><h3 className="mt-5 text-[28px] font-medium leading-tight">{t}</h3><p className="mt-4 text-[17px] leading-7">{q}</p></div>
          </article>
        ))}
      </div>
    </>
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
    <div className="grid gap-0 bg-paper p-5 md:grid-cols-[0.9fr_1fr] lg:grid-cols-[0.8fr_0.9fr_1fr] lg:p-8">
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
        <div className="mt-8 border border-ink/10 bg-white p-4"><div className="font-mono text-[13px] text-brand">{u.tag}</div><div className="font-mono text-[13px] text-mute">{u.who}  ENG-US  00:00 / 00:04</div><div className="mt-3 h-[2px] bg-ink" /></div>
        <Link href={`/solutions/${u.slug}`} className="btn-dark mt-6 w-fit">Explore {u.t.split(" ")[0].toLowerCase()} <ArrowRight size={18} /></Link>
      </div>
      <div className="hidden bg-[#6e625c] lg:block"><div className="relative h-full min-h-[560px]"><svg viewBox="0 0 100 130" className="absolute inset-0 h-full w-full"><circle cx="50" cy="48" r="20" fill="rgba(255,255,255,.5)" /><path d="M8 130c0-32 19-50 42-50s42 18 42 50z" fill="rgba(255,255,255,.35)" /></svg></div></div>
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
