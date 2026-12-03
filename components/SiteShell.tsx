import { Header } from "./Header";
import { Footer } from "./Footer";
import { supabaseServer } from "@/lib/supabase-server";
export async function SiteShell({ children }: { children: React.ReactNode }) {
  let signedIn = false;
  try { const { data } = await supabaseServer().auth.getUser(); signedIn = !!data.user; } catch {}
  return (<><Header signedIn={signedIn} /><main>{children}</main><Footer /></>);
}
