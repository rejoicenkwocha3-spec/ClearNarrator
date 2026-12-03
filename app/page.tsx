import Link from "next/link";
import { ArrowRight, Search, Sparkles, CircleCheck, Send, RotateCw } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { HeroWorkflow, VoiceGrid, Proof, UseCases, Faq } from "@/components/home-client";
import { PLANS } from "@/lib/plans";

const STEPS = [
  { i: Search, bg: "bg-lime", t: "Find a voice", d: "Search by language, accent, and tone, then audition voices with your own script before you commit." },
  { i: Sparkles, bg: "bg-pink", t: "Produce voiceover", d: "Generate, edit, and QA every take. Set pacing, emphasis, and pronunciation line by line. Fix a word once and it stays fixed across every file." },
  { i: CircleCheck, bg: "bg-brand text-white", t: "Approve versions", d: "Keep versions, reviewers, and sign-off together, so nobody chases approval through email. Reviewer comments become new versions inside your workflow." },
  { i: Send, bg: "bg-forest text-white", t: "Publish anywhere", d: "Send finished audio, with captions, to the course, timeline, or pipeline that needs it. Studio audio exports at 48kHz, the standard for film, video, and broadcast." },
  { i: RotateCw, bg: "bg-tan", t: "Update and republish", d: "A script change is a quick edit, not a new booking. Keep the same voice across years of updates and republish everywhere the content lives." },
];

export default function Home() {
  return (
    <SiteShell>
      <section className="relative overflow-hidden">
        <div className="wrap grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
          <div>
            <h1 className="text-[56px] font-medium leading-[0.98] sm:text-[78px] lg:text-[96px]">The voiceover production platform for teams</h1>
            <p className="mt-8 max-w-xl text-[22px] leading-9 text-mute">Choose a voice, direct the final delivery with your own pronunciation and pacing, and produce voiceover content at scale — all in one workflow.</p>
            <div className="mt-10 flex flex-wrap gap-4"><Link href="/signup" className="btn-blue">Get started <ArrowRight size={18} /></Link><Link href="/login" className="btn-line">Sign in</Link></div>
          </div>
          <HeroWorkflow />
        </div>
      </section>

      <section id="voices" className="bg-paper2 py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <div className="eyebrow">Why we're different</div>
            <h2 className="mt-8 text-[56px] font-medium leading-[1.02] md:text-[72px]">Professional voiceover production built around real voice actors</h2>
            <p className="mt-8 max-w-xl text-[21px] leading-9">Choose from hundreds of voices across languages, accents, tones, and styles. Each one is created with recordings of a real voice actor who gave consent and is paid when their voice is used.</p>
            <Link href="/voices" className="btn-dark mt-8">Browse the voice library <ArrowRight size={18} /></Link>
          </div>
          <VoiceGrid />
        </div>
      </section>

      <section id="how" className="bg-paper py-24">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div><div className="eyebrow">How it works</div><h2 className="mt-8 text-[56px] font-medium leading-[1.02] md:text-[76px]">Produce voiceover from<br />any tool or AI agent</h2></div>
            <Link href="/signup" className="btn-blue">Get started <ArrowRight size={18} /></Link>
          </div>
          <div className="mt-20 grid gap-10 md:grid-cols-2 lg:grid-cols-5">
            {STEPS.map((s, n) => (
              <div key={s.t}>
                <div className="flex items-center gap-4 font-mono text-[15px] text-mute"><span>{String(n + 1).padStart(2, "0")}</span><i className="h-[2px] flex-1 bg-ink/50" /></div>
                <div className={`mt-12 flex h-[80px] w-[80px] items-center justify-center ${s.bg}`}><s.i size={30} /></div>
                <h3 className="mt-14 text-[34px] font-medium leading-[1.05]">{s.t}</h3>
                <p className="mt-6 text-[18px] leading-8 text-mute">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper pb-24">
        <div className="wrap">
          <div className="grid gap-6 md:grid-cols-2"><h2 className="text-[48px] font-medium leading-[1.05] md:text-[64px]">Half of the Fortune 100 uses ClearNarrator for voiceover</h2><p className="text-[22px] leading-9 text-mute">Since launch, teams have produced more than 100M minutes of professional voiceover with ClearNarrator.</p></div>
          <Proof />
        </div>
      </section>

      <section id="use-cases" className="bg-brand py-24 text-white" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,.07) 1px, transparent 1px)", backgroundSize: "5px 5px" }}>
        <div className="wrap">
          <div className="grid gap-8 md:grid-cols-2"><div><div className="eyebrow !text-lime">Use cases</div><h2 className="mt-6 text-[48px] font-medium leading-[1.05] md:text-[72px]">What enterprise teams are creating with ClearNarrator</h2></div>
            <p className="text-[22px] leading-9">Once the voices, pronunciations, and approvals are set up, each new project moves faster — whether it's a new course, a launch video, or an update to something already published.</p></div>
          <div className="mt-14 text-ink"><UseCases /></div>
        </div>
      </section>

      <section id="pricing" className="bg-paper py-24">
        <div className="wrap">
          <div className="eyebrow">Pricing</div>
          <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end"><h2 className="text-[48px] font-medium leading-[1.05] md:text-[68px]">Plans that grow with your content</h2><Link href="/pricing" className="btn-line">Compare plans <ArrowRight size={18} /></Link></div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">{PLANS.map((p) => (
            <div key={p.id} className={`flex flex-col border p-8 ${p.popular ? "shadow-hard border-ink bg-white" : "border-ink/30 bg-paper"}`}>
              {p.popular && <span className="mb-4 w-fit bg-lime px-3 py-1 font-mono text-xs">MOST POPULAR</span>}
              <h3 className="text-[32px] font-medium">{p.name}</h3><div className="mt-3 text-[56px] font-medium leading-none">${p.price}<span className="text-lg text-mute"> /mo</span></div>
              <p className="mt-4 text-mute">{p.tagline}</p>
              <Link href="/pricing" className={`${p.popular ? "btn-blue" : "btn-dark"} mt-8 justify-center`}>Choose {p.name}</Link></div>))}</div>
        </div>
      </section>

      <section className="bg-paper2 py-24"><div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr]"><div><div className="eyebrow">FAQ</div><h2 className="mt-6 text-[48px] font-medium leading-[1.05] md:text-[64px]">Questions teams ask before they start</h2></div><Faq /></div></section>

      <section className="bg-ink py-24 text-white"><div className="wrap flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <h2 className="max-w-3xl text-[48px] font-medium leading-[1.05] md:text-[72px]">Ready to hear your script in a real voice?</h2>
        <div className="flex gap-4"><Link href="/signup" className="btn-blue">Get started <ArrowRight size={18} /></Link><Link href="/login" className="btn border border-white text-white hover:bg-white hover:text-ink">Sign in</Link></div></div></section>
    </SiteShell>
  );
}
