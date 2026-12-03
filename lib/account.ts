import { supabaseServer } from "./supabase-server";
import { FREE_MINUTES, PLANS } from "./plans";
// Reads plan + usage. Tolerates the schema not being applied yet (returns free-tier defaults).
export async function getAccount() {
  const sb = supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  const sub = await sb.from("cn_subscriptions").select("plan,status").eq("user_id", user!.id).maybeSingle();
  const plan = sub.data?.status === "active" ? sub.data.plan : "free";
  const allowance = PLANS.find((p) => p.id === plan)?.minutes ?? FREE_MINUTES;
  const since = new Date(); since.setDate(1); since.setHours(0, 0, 0, 0);
  const use = await sb.from("cn_usage_events").select("minutes").eq("user_id", user!.id).gte("created_at", since.toISOString());
  const used = (use.data || []).reduce((a, r: any) => a + Number(r.minutes), 0);
  return { user: user!, plan, allowance, used, schemaReady: !sub.error || sub.error.code !== "PGRST205" && !String(sub.error.message).includes("schema cache") };
}
