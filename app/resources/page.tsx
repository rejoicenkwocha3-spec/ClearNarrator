import { SiteShell } from "@/components/SiteShell";
import { PageHero, CtaBand } from "@/components/bits";
export const metadata = { title: "Resources — ClearNarrator" };
export default function Resources() {
  return (<SiteShell><PageHero eyebrow="Resources" title="Guides and case studies" body="We'll publish customer stories and production guides here as they are ready. Questions in the meantime? Get in touch." cta={false} /><CtaBand /></SiteShell>);
}
