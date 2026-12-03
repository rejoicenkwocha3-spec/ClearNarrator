export type Plan = { id: "starter" | "pro" | "studio"; name: string; price: number; minutes: number; tagline: string; features: string[]; href: string; popular?: boolean };
// NOTE: the mapping of Selar links to plan tiers is an assumption (47 < 57 < 97). Adjust here if needed.
export const PLANS: Plan[] = [
  { id: "starter", name: "Starter", price: 47, minutes: 60, tagline: "For solo creators producing regular voiceover.", href: process.env.NEXT_PUBLIC_SELAR_PLAN_47 || "https://selar.com/47plan?currency=USD",
    features: ["60 minutes of voiceover / month", "40+ studio voices", "Pronunciation library", "WAV & MP3 export", "Email support"] },
  { id: "pro", name: "Pro", price: 57, minutes: 180, popular: true, tagline: "For teams shipping courses, ads and product video.", href: process.env.NEXT_PUBLIC_SELAR_PLAN_57 || "https://selar.com/57plan?currency=USD",
    features: ["180 minutes of voiceover / month", "All voices and accents", "Reviewer approvals & versions", "Captions export (SRT / VTT)", "Priority support"] },
  { id: "studio", name: "Studio", price: 97, minutes: 600, tagline: "For organizations running voiceover at scale.", href: process.env.NEXT_PUBLIC_SELAR_PLAN_97 || "https://selar.com/97plan?currency=USD",
    features: ["600 minutes of voiceover / month", "Shared team workspace", "Agent & API access", "Custom pronunciation dictionaries", "Dedicated onboarding"] },
];
export const FREE_MINUTES = 3;
