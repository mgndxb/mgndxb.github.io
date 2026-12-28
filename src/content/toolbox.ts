/** The projects and what each one runs on. Every entry was checked against the project's own dependencies. */
export const projects = [
  { id: "cfb", name: "Coded for Beauty", color: "#8ea6ff" },
  { id: "hel", name: "Helsinki Live", color: "#ffc46b" },
  { id: "night", name: "Night Shift", color: "#7fd6ff" },
  { id: "ai", name: "AI Receptionist", color: "#ff7ba6" },
  { id: "fav", name: "Favesday", color: "#ff9aa8" },
  { id: "site", name: "This site", color: "#46e39b" },
] as const;

export type ProjectId = (typeof projects)[number]["id"];

export const tools: { name: string; usedIn: ProjectId[] }[] = [
  { name: "TypeScript", usedIn: ["cfb", "hel", "night", "ai", "fav", "site"] },
  { name: "React", usedIn: ["cfb", "hel", "night", "ai", "fav", "site"] },
  { name: "Next.js", usedIn: ["cfb", "fav", "site"] },
  { name: "PostgreSQL", usedIn: ["cfb", "fav"] },
  { name: "Stripe", usedIn: ["cfb", "fav"] },
  { name: "Tailwind CSS", usedIn: ["hel", "night", "ai", "fav", "site"] },
  { name: "Cloudflare Workers", usedIn: ["cfb", "fav"] },
  // From the sales app I built at work, which isn't shown here.
  { name: "Supabase", usedIn: [] },
  { name: "MapLibre", usedIn: ["hel", "fav"] },
  { name: "AI SDK", usedIn: ["night", "ai"] },
  { name: "MCP", usedIn: ["night"] },
  { name: "MQTT", usedIn: ["hel"] },
  { name: "Zod", usedIn: ["night", "ai", "fav"] },
  { name: "GSAP", usedIn: ["site"] },
  { name: "WebGL", usedIn: ["hel", "night", "site"] },
  { name: "Vitest", usedIn: ["cfb", "hel", "night", "ai", "fav", "site"] },
  { name: "Playwright", usedIn: ["fav"] },
  { name: "Claude Code", usedIn: ["cfb", "hel", "night", "ai", "fav", "site"] },
];
