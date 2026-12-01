import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/content";
import { ProjectGrid } from "@/components/project-grid";
import { Contact } from "@/components/contact";

export const metadata: Metadata = {
  title: "Tous les projets",
  description:
    "Produits web, intelligence artificielle et data : explorez les projets de Yasser Etebbai.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <section className="container archive-section">
        <Link href="/" className="back-link">
          <ArrowLeft size={16} /> Retour à l’accueil
        </Link>
        <div className="section-heading">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-line" /> LE TERRAIN DE JEU
            </span>
            <h1>
              Les idées prennent
              <br />
              <span className="muted-heading">forme ici.</span>
            </h1>
          </div>
          <p>
            Des produits web aux expérimentations en IA.
            <br />
            Une collection de problèmes résolus et de choses apprises.
          </p>
        </div>
        <ProjectGrid projects={projects} archive />
      </section>
      <Contact />
    </>
  );
}
