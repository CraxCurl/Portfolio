import { pageMetadata } from "@/lib/metadata";
import AdventuresClient from "./AdventuresClient";
import { profile, projects } from "@/lib/data";

const description = `Showcase of ${projects.length} software and AI projects by ${profile.name} at VIT Chennai, including AscendIQ, Pixel Heist, AC Feud, GraphGuard AI, ResQLink, and more.`;
const title = "AI, Web and IoT Projects";

export const metadata = pageMetadata("/adventures", title, description);

export default function AdventuresPage() {
  return <AdventuresClient />;
}
