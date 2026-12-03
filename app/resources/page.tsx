import { SiteShell } from "@/components/SiteShell";
import { PageHero, CtaBand } from "@/components/bits";
const cs = [["How a learning team cut production time drastically", "From recording sessions to paste, generate, done."], ["How a retail brand got more flexible with video", "Product narration without studio bookings."], ["Localizing a course catalog in fourteen languages", "One script, shared pronunciations."]];
const gd = ["Writing scripts that sound good aloud", "A pronunciation checklist for product names", "Setting up reviewer approvals", "Choosing a voice for your audience"];
export const metadata = { title: "Resources — ClearNarrator" };
export default function Resources() {
  return (<SiteShell><PageHero eyebrow="Resources" title="Guides and stories from teams producing voiceover" body="Practical playbooks and customer case studies." cta={false} />
    <section id="case-studies" className="wrap pb-16"><h2 className="text-[40px] font-medium">Case studies</h2><div className="mt-8 grid gap-6 md:grid-cols-3">{cs.map(([t, d]) => <article key={t} className="border border-ink/20 bg-white"><div className="h-44 bg-tan" /><div className="p-6"><span className="bg-paper2 px-3 py-1 font-mono text-xs">CASE STUDY</span><h3 className="mt-4 text-2xl font-medium leading-tight">{t}</h3><p className="mt-3 text-mute">{d}</p></div></article>)}</div></section>
    <section id="guides" className="wrap pb-24"><h2 className="text-[40px] font-medium">Guides</h2><ul className="mt-8 divide-y divide-ink/15 border-y border-ink/15">{gd.map((g) => <li key={g} className="py-6 text-2xl font-medium">{g}</li>)}</ul></section><CtaBand /></SiteShell>);
}
