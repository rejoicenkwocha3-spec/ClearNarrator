import Link from "next/link";
import { ArrowRight } from "lucide-react";
export function PageHero({ eyebrow, title, body, cta = true }: { eyebrow: string; title: string; body: string; cta?: boolean }) {
  return (<section className="wrap py-20 lg:py-28"><div className="eyebrow">{eyebrow}</div>
    <h1 className="mt-8 max-w-5xl text-[52px] font-medium leading-[1] md:text-[88px]">{title}</h1>
    <p className="mt-8 max-w-2xl text-[22px] leading-9 text-mute">{body}</p>
    {cta && <div className="mt-10 flex gap-4"><Link href="/signup" className="btn-blue">Get started <ArrowRight size={18} /></Link><Link href="/pricing" className="btn-line">See pricing</Link></div>}</section>);
}
export function CtaBand() {
  return (<section className="bg-brand py-20 text-white"><div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"><h2 className="max-w-2xl text-[40px] font-medium leading-tight md:text-[56px]">Put your first script in a real voice today.</h2><Link href="/signup" className="btn bg-white text-ink hover:bg-lime">Get started <ArrowRight size={18} /></Link></div></section>);
}
