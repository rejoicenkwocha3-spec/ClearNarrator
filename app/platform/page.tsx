import { SiteShell } from "@/components/SiteShell";
import { PageHero, CtaBand } from "@/components/bits";
const S = [
  ["studio", "Voiceover Studio", "Generate, edit and QA every take. Control pacing and emphasis line by line, and re-render only what changed."],
  ["pronunciation", "Pronunciation library", "Teach the platform how your product names, acronyms and people are said — once. Fixes apply to every project and file."],
  ["approvals", "Approvals & versions", "Reviewers comment on a version; comments become the next version. Every sign-off is recorded with its history."],
  ["agents", "Agents & API", "Let Claude, ChatGPT, Copilot or your own agents request voiceover directly into your workspace."],
  ["publish", "Publish anywhere", "Deliver audio with captions to your course platform, video timeline or pipeline at 48kHz."],
];
export const metadata = { title: "Platform — ClearNarrator" };
export default function Platform() {
  return (<SiteShell><PageHero eyebrow="Platform" title="One workflow from script to published audio" body="ClearNarrator brings casting, direction, review and delivery into a single production platform." />
    {S.map(([id, t, d], i) => (<section id={id} key={id} className={`py-20 ${i % 2 ? "bg-paper2" : ""}`}><div className="wrap grid gap-10 md:grid-cols-2"><div><div className="eyebrow">{String(i + 1).padStart(2, "0")}</div><h2 className="mt-6 text-[48px] font-medium leading-tight">{t}</h2><p className="mt-6 text-[20px] leading-8 text-mute">{d}</p></div>
      <div className="shadow-hard border border-ink bg-paper p-6"><div className="font-mono text-xs">{t.toUpperCase()}</div>{[1, 2, 3].map((k) => <div key={k} className="mt-4 flex items-center gap-3 border-b border-ink/15 pb-4"><span className="h-5 w-5 bg-brand" /><span className="h-3 flex-1 bg-ink/10" /></div>)}</div></div></section>))}
    <CtaBand /></SiteShell>);
}
