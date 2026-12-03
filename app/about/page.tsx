import { SiteShell } from "@/components/SiteShell";
import { PageHero, CtaBand } from "@/components/bits";
export const metadata = { title: "About — ClearNarrator" };
export default function About() {
  return (<SiteShell><PageHero eyebrow="About" title="We make professional voiceover as easy to update as a document" body="ClearNarrator exists so teams can ship narrated content quickly without giving up quality, consent or control." />
    <section id="actors" className="bg-paper2 py-20"><div className="wrap grid gap-6 md:grid-cols-3">{[["Consent first", "Every voice comes from an actor who agreed to how it is used."], ["Actors are paid", "Voice actors earn each time their voice is used."], ["Built for teams", "Approvals, versions and pronunciation shared across your organization."]].map(([t, d]) => <div key={t} className="border border-ink/30 bg-paper p-8"><h3 className="text-[28px] font-medium">{t}</h3><p className="mt-4 text-mute">{d}</p></div>)}</div></section><CtaBand /></SiteShell>);
}
