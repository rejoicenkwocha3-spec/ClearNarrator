import Link from "next/link";
import { getAccount } from "@/lib/account";
import { PLANS } from "@/lib/plans";
export const dynamic = "force-dynamic";
export default async function Billing() {
  const a = await getAccount();
  return (<div className="max-w-5xl"><div className="eyebrow">Billing</div><h1 className="mt-3 text-[44px] font-medium">Plan & usage</h1>
    <div className="mt-6 border border-ink/30 bg-white p-6">Current plan: <b className="capitalize">{a.plan}</b> · {a.used.toFixed(1)} of {a.allowance} minutes used this month.</div>
    <div className="mt-8 grid gap-5 md:grid-cols-3">{PLANS.map((p) => (<div key={p.id} className={`border p-6 ${p.id === a.plan ? "border-brand bg-brand/5" : "border-ink/30 bg-white"}`}>
      <h2 className="text-2xl font-medium">{p.name}</h2><div className="text-4xl font-medium">${p.price}<span className="text-base text-mute">/mo</span></div><p className="mt-2 text-sm text-mute">{p.minutes} minutes / month</p>
      {p.id === a.plan ? <div className="mt-5 font-mono text-sm">CURRENT PLAN</div> : <a href={p.href} target="_blank" rel="noreferrer" className="btn-blue mt-5 w-full justify-center">Upgrade on Selar</a>}</div>))}</div>
    <p className="mt-6 text-sm text-mute">Payments are completed on Selar. Your plan is activated after the payment is verified by ClearNarrator (administrative confirmation) — returning from checkout alone does not unlock a plan. After paying, <Link href="/contact" className="text-brand underline">contact us</Link> with your account email.</p>
  </div>);
}
