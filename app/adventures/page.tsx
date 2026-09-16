import { pageMetadata } from "@/lib/metadata";
import AdventuresClient from "./AdventuresClient";
import { profile, projects } from "@/lib/data";

const description = `Explore Pixel Heist, a live image trivia game built for TechnoVIT Expo 2026, and ${projects.length - 1} other projects by ${profile.name}.`;
const title = "AI, Web and IoT Projects";

export const metadata = pageMetadata("/adventures", title, description);

export default function AdventuresPage() {
  return <AdventuresClient />;
}
