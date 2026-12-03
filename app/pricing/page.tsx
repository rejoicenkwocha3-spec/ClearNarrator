import Link from "next/link";
import { Check } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { PageHero, CtaBand } from "@/components/bits";
import { PLANS, FREE_MINUTES } from "@/lib/plans";
export const metadata = { title: "Pricing — ClearNarrator" };
export default function Pricing() {
  return (<SiteShell><PageHero eyebrow="Pricing" title="Simple plans for every voiceover workload" body={`Start free with ${FREE_MINUTES} minutes of preview, then upgrade when your content calendar fills up. Payment is completed securely on Selar.`} cta={false} />
    <section className="wrap pb-24"><div className="grid gap-6 lg:grid-cols-3">{PLANS.map((p) => (
      <div key={p.id} className={`flex flex-col border p-8 ${p.popular ? "shadow-hard border-ink bg-white" : "border-ink/30"}`}>
        {p.popular && <span className="mb-4 w-fit bg-lime px-3 py-1 font-mono text-xs">MOST POPULAR</span>}
        <h2 className="text-[34px] font-medium">{p.name}</h2><div className="mt-3 text-[64px] font-medium leading-none">${p.price}<span className="text-lg text-mute"> /month</span></div><p className="mt-4 text-mute">{p.tagline}</p>
        <ul className="mt-6 flex-1 space-y-3">{p.features.map((f) => <li key={f} className="flex gap-3"><Check size={20} className="mt-0.5 shrink-0 text-forest" />{f}</li>)}</ul>
        <a href={p.href} target="_blank" rel="noreferrer" className={`${p.popular ? "btn-blue" : "btn-dark"} mt-8 justify-center`}>Buy {p.name} on Selar</a>
        <p className="mt-3 text-xs text-mute">Create your <Link href="/signup" className="underline">account</Link> first, then use the same email at checkout.</p></div>))}</div></section><CtaBand /></SiteShell>);
}
