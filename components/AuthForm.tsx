"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { z } from "zod";
import { supabaseBrowser } from "@/lib/supabase-browser";
import { Logo } from "./Logo";

type Mode = "login" | "signup" | "forgot" | "reset";
const emailS = z.string().trim().email("Enter a valid email address.");
const passS = z.string().min(8, "Password must be at least 8 characters.");

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter(); const sp = useSearchParams();
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [ok, setOk] = useState("");
  const copy = {
    login: ["Sign in to ClearNarrator", "Sign in"], signup: ["Create your account", "Create account"],
    forgot: ["Reset your password", "Send reset link"], reset: ["Choose a new password", "Update password"],
  }[mode];

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(""); setOk("");
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email") || ""), password = String(f.get("password") || ""), name = String(f.get("name") || "");
    const sb = supabaseBrowser();
    try {
      if (mode !== "reset") emailS.parse(email);
      if (mode !== "forgot") passS.parse(password);
    } catch (x) { setErr(x instanceof z.ZodError ? x.issues[0].message : "Invalid input."); return; }
    setBusy(true);
    try {
      if (mode === "login") {
        const { error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.replace(sp.get("next")?.startsWith("/dashboard") ? sp.get("next")! : "/dashboard"); router.refresh();
      } else if (mode === "signup") {
        const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name: name }, emailRedirectTo: `${location.origin}/dashboard` } });
        if (error) throw error;
        if (data.session) { router.replace("/dashboard"); router.refresh(); }
        else setOk("Account created. Check your email to confirm your address, then sign in.");
      } else if (mode === "forgot") {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/reset-password` });
        if (error) throw error; setOk("If that email has an account, a reset link is on its way.");
      } else {
        const { error } = await sb.auth.updateUser({ password });
        if (error) throw error; setOk("Password updated. Redirecting…"); setTimeout(() => router.replace("/dashboard"), 900);
      }
    } catch (x: any) { setErr(x?.message || "Something went wrong. Please try again."); }
    setBusy(false);
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-5 py-12">
      <div className="w-full max-w-[460px]">
        <Link href="/" className="mb-8 block"><Logo /></Link>
        <div className="shadow-hard border border-ink bg-paper p-8">
          <h1 className="text-[36px] font-medium leading-tight">{copy[0]}</h1>
          <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
            {mode === "signup" && <div><label className="mb-1 block text-sm font-medium" htmlFor="name">Full name</label><input id="name" name="name" autoComplete="name" className="field" /></div>}
            {mode !== "reset" && <div><label className="mb-1 block text-sm font-medium" htmlFor="email">Work email</label><input id="email" name="email" type="email" autoComplete="email" className="field" required /></div>}
            {mode !== "forgot" && <div><label className="mb-1 block text-sm font-medium" htmlFor="password">{mode === "reset" ? "New password" : "Password"}</label><input id="password" name="password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} className="field" required /></div>}
            {err && <p role="alert" className="border border-red-400 bg-red-50 px-3 py-2 text-sm text-red-700">{err}</p>}
            {ok && <p role="status" className="border border-green-500 bg-green-50 px-3 py-2 text-sm text-green-800">{ok}</p>}
            <button disabled={busy} className="btn-blue w-full justify-center disabled:opacity-60">{busy ? "Please wait…" : copy[1]}</button>
          </form>
          <div className="mt-6 space-y-2 text-sm text-mute">
            {mode === "login" && <><p><Link className="text-brand underline" href="/forgot-password">Forgot your password?</Link></p><p>New here? <Link className="text-brand underline" href="/signup">Get started</Link></p></>}
            {mode === "signup" && <p>Already have an account? <Link className="text-brand underline" href="/login">Sign in</Link></p>}
            {(mode === "forgot" || mode === "reset") && <p><Link className="text-brand underline" href="/login">Back to sign in</Link></p>}
          </div>
        </div>
      </div>
    </div>
  );
}
