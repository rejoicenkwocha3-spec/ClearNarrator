import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { PageHero, CtaBand } from "@/components/bits";
const D: Record<string, [string, string, string[]]> = {
  "agentic-content": ["Agentic content production", "Create voiceover from Claude, ChatGPT, Copilot or your own agents without opening another app.", ["Agents request narration into your workspace", "Approvals still gate what gets published", "Usage is tracked per workspace"]],
  "customer-education": ["Customer education", "Turn help articles and onboarding flows into narrated walkthroughs that stay current.", ["Update one line, republish everywhere", "Keep one voice across years of releases", "Captions included"]],
  "product-marketing": ["Product marketing", "Launch videos and demos in a consistent brand voice, release after release.", ["Audition voices on your real script", "Version every cut for review", "Export for video timelines"]],
  courses: ["Courses & continuing ed", "Narrate whole catalogs and revise a single lesson without rebooking talent.", ["Bulk pronunciation fixes", "Lesson-level versions", "Caption export"]],
  advertising: ["Advertising", "Produce, test and version ad reads at broadcast quality.", ["Fast variant testing", "48kHz delivery", "Approval trail"]],
  localization: ["Multilingual & localization", "Publish one script in many languages and accents.", ["Accents and tones by market", "Shared pronunciation dictionaries", "Reviewer comments per language"]],
};
export function generateStaticParams() { return Object.keys(D).map((slug) => ({ slug })); }
export default function Solution({ params }: { params: { slug: string } }) {
  const d = D[params.slug]; if (!d) notFound();
  return (<SiteShell><PageHero eyebrow="Solutions" title={d[0]} body={d[1]} /><section className="bg-paper2 py-20"><div className="wrap grid gap-6 md:grid-cols-3">{d[2].map((x, i) => <div key={x} className="border border-ink/30 bg-paper p-8"><div className="eyebrow">{String(i + 1).padStart(2, "0")}</div><p className="mt-6 text-[24px] font-medium leading-tight">{x}</p></div>)}</div></section><CtaBand /></SiteShell>);
}
