import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Github } from "lucide-react";
import { projects } from "@/data/content";
import { ProjectVisual } from "@/components/project-visual";
import { Reveal } from "@/components/reveal";
import { Contact } from "@/components/contact";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      title: project.title,
      description: project.description,
      url: `/projects/${slug}`,
      siteName: "Yasser Etebbai",
      locale: "fr_FR",
      type: "website",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "Yasser Etebbai — IA, Data & Développement web",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: ["/opengraph-image"],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <>
      <article className="container case-study">
        <Link className="back-link" href="/projects">
          <ArrowLeft size={16} /> Tous les projets
        </Link>
        <div className="case-heading">
          <span className="eyebrow">
            <span className="eyebrow-line" /> {project.category}
          </span>
          <h1>
            {project.title}
            <span className="blue-dot">.</span>
          </h1>
          <p>{project.subtitle}</p>
          <div className="case-links">
            {project.links.live && (
              <a
                className="button button-blue"
                href={project.links.live}
                target="_blank"
                rel="noreferrer"
              >
                Visiter le site <ArrowUpRight size={17} />
              </a>
            )}
            {project.links.repo && (
              <a
                className="button button-outline"
                href={project.links.repo}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={17} /> Explorer le code <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>
        <div className="case-visual">
          <ProjectVisual visual={project.visual} title={project.title} />
        </div>
        <div className="case-overview">
          <Reveal>
            <span className="eyebrow">LE PROJET EN QUELQUES MOTS</span>
            <h2>{project.description}</h2>
          </Reveal>
          <div>
            <span className="eyebrow">OUTILS & TECHNOLOGIES</span>
            <div className="skill-tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="case-explanation">
          <Reveal>
            <span className="eyebrow">LE POINT DE DÉPART</span>
            <h2>Le problème.</h2>
            <p>{project.problem}</p>
          </Reveal>
          <Reveal>
            <span className="eyebrow">LA RÉPONSE</span>
            <h2>La solution.</h2>
            <p>{project.solution}</p>
          </Reveal>
        </div>
        <Reveal className="case-features">
          <div>
            <span className="eyebrow">DANS LE DÉTAIL</span>
            <h2>Ce que j’ai construit.</h2>
          </div>
          <ul>
            {project.features.map((feature) => (
              <li key={feature}>
                <span>
                  <Check size={16} />
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </Reveal>
        <div className="case-results">
          {project.results.map((result) => (
            <Reveal key={result.label}>
              <strong>{result.value}</strong>
              <span>{result.label}</span>
            </Reveal>
          ))}
        </div>
        <Link className="next-project" href={`/projects/${next.slug}`}>
          <span>
            <small>CONTINUER L’EXPLORATION</small>
            <strong>{next.title}</strong>
          </span>
          <ArrowUpRight size={34} />
        </Link>
      </article>
      <Contact />
    </>
  );
}
