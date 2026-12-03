import { SiteShell } from "@/components/SiteShell";
import { PageHero, CtaBand } from "@/components/bits";
import { VoiceGrid } from "@/components/home-client";
export const metadata = { title: "Voices — ClearNarrator" };
export default function Voices() {
  return (<SiteShell><PageHero eyebrow="Voices" title="Hundreds of voices, each from a real voice actor" body="Every voice is built from recordings by an actor who consented and is paid when the voice is used. Audition them with your own script." />
    <section id="library" className="bg-paper2 py-20"><div className="wrap"><VoiceGrid /></div></section><CtaBand /></SiteShell>);
}
