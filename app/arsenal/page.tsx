import { pageMetadata } from "@/lib/metadata";
import ArsenalClient from "./ArsenalClient";
import { profile } from "@/lib/data";

const description = `Tech stack, multi agent AI frameworks, web engineering tools, and systems capabilities for ${profile.name}.`;
const title = "Technical Skills and Tools";

export const metadata = pageMetadata("/arsenal", title, description);

export default function ArsenalPage() {
  return <ArsenalClient />;
}
