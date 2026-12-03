import { SiteShell } from "@/components/SiteShell";
import { PageHero } from "@/components/bits";
export const metadata = { title: "Contact — ClearNarrator" };
export default function Contact() {
  return (<SiteShell><PageHero eyebrow="Contact" title="Talk to the ClearNarrator team" body="Questions about plans, activating a paid plan, or enterprise rollout? Reach out." cta={false} />
    <section className="wrap pb-24"><div className="max-w-xl border border-ink bg-paper p-8 shadow-hard"><p className="text-lg">Email us from the address on your account and include your plan and order reference. Support contact details will be published here once a support mailbox is connected.</p></div></section></SiteShell>);
}
