import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase-server";
const Body = z.object({ script: z.string().min(1).max(8000) });
export async function POST(req: Request) {
  const { data } = await supabaseServer().auth.getUser();
  if (!data.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return NextResponse.json({ error: "AI script assist is not configured (GEMINI_API_KEY missing)." }, { status: 503 });
  const p = Body.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "Provide a script (max 8000 characters)." }, { status: 400 });
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent`, {
    method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({ contents: [{ parts: [{ text: `Rewrite this script so it reads naturally aloud as voiceover: short sentences, spelled-out numbers, no stage directions. Keep the meaning. Return only the script.\n\n${p.data.script}` }] }] }),
  });
  if (!r.ok) return NextResponse.json({ error: "AI provider error." }, { status: 502 });
  const j = await r.json(); const out = j?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!out) return NextResponse.json({ error: "Empty AI response." }, { status: 502 });
  return NextResponse.json({ script: String(out).trim() });
}
