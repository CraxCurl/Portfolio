import { pageMetadata } from "@/lib/metadata";
import JourneyClient from "./JourneyClient";
import { profile } from "@/lib/data";

const description = `Roles, web development club memberships at VIT Chennai, NIELIT training and education timeline for ${profile.name}.`;
const title = "Experience and Education";

export const metadata = pageMetadata("/journey", title, description);

export default function JourneyPage() {
  return <JourneyClient />;
}
