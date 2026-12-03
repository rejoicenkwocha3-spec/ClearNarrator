export type Voice = { id: string; name: string; locale: string; lang: string; tone: string; gender: "m" | "f"; photo: string };
export const VOICES: Voice[] = [
  { id: "marcus", name: "Marcus G.", locale: "ENGLISH-US", lang: "en-US", tone: "Demo-day energy", gender: "m", photo: "#c9ced6" },
  { id: "issa", name: "Issa B.", locale: "EN-ZA", lang: "en-ZA", tone: "Onboarding bestie", gender: "f", photo: "#d8b98d" },
  { id: "diarmid", name: "Diarmid C.", locale: "EN-SC", lang: "en-GB", tone: "The saga unfolds", gender: "m", photo: "#2a2625" },
  { id: "raj", name: "Raj P.", locale: "EN-IN", lang: "en-IN", tone: "Clear product walkthrough", gender: "m", photo: "#e5483b" },
  { id: "tom", name: "Tom H.", locale: "EN-GB", lang: "en-GB", tone: "Boardroom confident", gender: "m", photo: "#e9e5e0" },
  { id: "amara", name: "Amara L.", locale: "EN-NG", lang: "en-US", tone: "Warm course narrator", gender: "f", photo: "#b8c6a8" },
  { id: "kate", name: "Kate W.", locale: "EN-AU", lang: "en-AU", tone: "Sunny ad read", gender: "f", photo: "#f0b867" },
  { id: "luca", name: "Luca R.", locale: "EN-US", lang: "en-US", tone: "Calm explainer", gender: "m", photo: "#9d958c" },
  { id: "devon", name: "Devon J.", locale: "EN-US", lang: "en-US", tone: "Deep documentary", gender: "m", photo: "#6e625c" },
];
