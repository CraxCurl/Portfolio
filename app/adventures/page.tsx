import { pageMetadata } from "@/lib/metadata";
import AdventuresClient from "./AdventuresClient";
import { featuredProject, profile, projects } from "@/lib/data";

const description = `Explore ${featuredProject.name} (${featuredProject.tagline}) and ${projects.length - 1} other projects by ${profile.name}.`;
const title = "AI, Web and IoT Projects";

export const metadata = pageMetadata("/adventures", title, description);

export default function AdventuresPage() {
  return <AdventuresClient />;
}
