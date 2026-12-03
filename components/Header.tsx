"use client";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";
import { NAV } from "./nav-data";

export function Header({ signedIn = false }: { signedIn?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/95 backdrop-blur">
      <div className="mx-auto flex h-[78px] max-w-[1480px] items-center justify-between px-5 md:px-8">
        <Link href="/" aria-label="ClearNarrator home"><Logo /></Link>
        <nav className="hidden items-center gap-9 lg:flex">
          {NAV.map((g) => (
            <div key={g.label} className="group relative">
              <button className="flex items-center gap-1 py-6 text-[18px] font-medium">{g.label}<ChevronDown size={16} className="transition group-hover:rotate-180" /></button>
              <div className="invisible absolute left-1/2 top-[70px] w-[300px] -translate-x-1/2 border border-ink bg-paper p-2 opacity-0 shadow-hard transition group-hover:visible group-hover:opacity-100">
                {g.items.map((i) => (
                  <Link key={i.t} href={i.href} className="block px-4 py-3 hover:bg-ink/5">
                    <div className="font-medium">{i.t}</div>{i.d && <div className="text-sm text-mute">{i.d}</div>}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <div className="hidden items-center gap-6 lg:flex">
          {signedIn ? <Link href="/dashboard" className="btn-blue">Dashboard <ArrowRight size={18} /></Link> : (<>
            <Link href="/login" className="text-[18px] font-medium">Sign in</Link>
            <Link href="/signup" className="btn-blue">Get started <ArrowRight size={18} /></Link></>)}
        </div>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="max-h-[80vh] overflow-auto border-t border-ink/10 bg-paper px-5 pb-6 lg:hidden">
          {NAV.map((g) => (
            <details key={g.label} className="border-b border-ink/10 py-3">
              <summary className="cursor-pointer text-lg font-medium">{g.label}</summary>
              <div className="mt-2 grid gap-1 pl-3">{g.items.map((i) => <Link key={i.t} href={i.href} onClick={() => setOpen(false)} className="py-2 text-mute">{i.t}</Link>)}</div>
            </details>
          ))}
          <div className="mt-5 grid gap-3">
            <Link href="/login" className="btn-line justify-center">Sign in</Link>
            <Link href="/signup" className="btn-blue justify-center">Get started</Link>
          </div>
        </div>
      )}
    </header>
  );
}
