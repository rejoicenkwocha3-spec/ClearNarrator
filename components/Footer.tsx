import Link from "next/link";
import { Logo } from "./Logo";
const cols = [
  { h: "Platform", l: [["Voiceover Studio", "/platform"], ["Approvals", "/platform#approvals"], ["Pronunciation", "/platform#pronunciation"], ["Agents & API", "/platform#agents"], ["Pricing", "/pricing"]] },
  { h: "Solutions", l: [["Agentic content", "/solutions/agentic-content"], ["Customer education", "/solutions/customer-education"], ["Product marketing", "/solutions/product-marketing"], ["Courses", "/solutions/courses"], ["Advertising", "/solutions/advertising"], ["Localization", "/solutions/localization"]] },
  { h: "Voices", l: [["Voice library", "/voices"], ["Accents", "/voices#library"], ["Our voice actors", "/about#actors"]] },
  { h: "Resources", l: [["Case studies", "/resources#case-studies"], ["Guides", "/resources#guides"], ["Help center", "/contact"]] },
  { h: "Company", l: [["About", "/about"], ["Contact", "/contact"], ["Sign in", "/login"], ["Get started", "/signup"]] },
];
export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.3fr_repeat(5,1fr)]">
        <div><Logo light /><p className="mt-5 max-w-xs text-white/60">Enterprise voiceover production built around real, consented voice actors.</p></div>
        {cols.map((c) => (
          <div key={c.h}><div className="eyebrow !text-lime">{c.h}</div>
            <ul className="mt-4 space-y-3">{c.l.map(([t, h]) => <li key={t}><Link href={h} className="text-white/80 hover:text-white">{t}</Link></li>)}</ul></div>
        ))}
      </div>
      <div className="wrap flex flex-col justify-between gap-3 border-t border-white/15 py-6 text-sm text-white/50 md:flex-row">
        <span>© {new Date().getFullYear()} ClearNarrator. All rights reserved.</span><span>Privacy · Terms · Security</span>
      </div>
    </footer>
  );
}
