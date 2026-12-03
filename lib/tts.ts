// Browser speech synthesis: real, working text-to-speech with no API key (voice quality depends on the device).
export function speak(text: string, o: { lang?: string; gender?: "m" | "f"; rate?: number; onEnd?: () => void; onStart?: () => void }) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) { o.onEnd?.(); return false; }
  const synth = window.speechSynthesis; synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const vs = synth.getVoices();
  const pool = vs.filter((v) => v.lang.toLowerCase().startsWith((o.lang || "en").slice(0, 2).toLowerCase()));
  const exact = pool.filter((v) => v.lang.replace("_", "-").toLowerCase() === (o.lang || "").toLowerCase());
  const fem = /female|samantha|karen|susan|zira|victoria|moira|tessa|fiona|google uk english female/i;
  const list = exact.length ? exact : pool;
  const pick = list.find((v) => (o.gender === "f") === fem.test(v.name)) || list[0];
  if (pick) u.voice = pick;
  u.lang = o.lang || "en-US"; u.rate = o.rate ?? 1; u.pitch = o.gender === "f" ? 1.1 : 0.9;
  u.onstart = () => o.onStart?.(); u.onend = () => o.onEnd?.(); u.onerror = () => o.onEnd?.();
  synth.speak(u); return true;
}
export const stopSpeaking = () => { if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel(); };
