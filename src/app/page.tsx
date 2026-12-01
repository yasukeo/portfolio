import type { Metadata } from "next";
import { HomeContent } from "@/components/home";
import { site } from "@/data/content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    image: `${site.url}/portrait.webp`,
    jobTitle: "Élève ingénieur IA & Data Science, développeur web",
    email: site.email,
    sameAs: [site.github, site.linkedin],
    alumniOf: { "@type": "EducationalOrganization", name: "EMSI Rabat" },
    knowsLanguage: ["ar", "fr", "en"],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />
      <HomeContent />
    </>
  );
}
