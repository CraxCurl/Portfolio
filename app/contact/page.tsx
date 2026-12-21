import { pageMetadata } from "@/lib/metadata";
import ContactClient from "./ContactClient";
import { profile } from "@/lib/data";

const description = `Get in touch with ${profile.name}, AI & Full Stack Developer at VIT Chennai, for internships, opportunities, and technical collaborations.`;
const title = "Contact";

export const metadata = pageMetadata("/contact", title, description);

export default function ContactPage() {
  return <ContactClient />;
}
