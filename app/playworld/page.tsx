import { pageMetadata } from "@/lib/metadata";
import PlayworldClient from "./PlayworldClient";
import { profile } from "@/lib/data";

const description = `Achievements, hackathon runs at Faraway Round 2, open source selections at GSSoC 26, and certifications of ${profile.name}.`;
const title = "Hackathons and Achievements";

export const metadata = pageMetadata("/playworld", title, description);

export default function PlayworldPage() {
  return <PlayworldClient />;
}
