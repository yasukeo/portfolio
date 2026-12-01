import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Braces,
  Database,
  Download,
  GraduationCap,
  Layers3,
  MapPin,
  ShieldCheck,
  Sparkles,
  Terminal,
  Check,
  ExternalLink,
} from "lucide-react";
import { certifications, projects, skillGroups } from "@/data/content";
import { Orbit } from "./orbit";
import { Reveal } from "./reveal";
import { ProjectGrid } from "./project-grid";
import { Contact } from "./contact";

export function Hero() {
  return (
    <section className="hero container" aria-labelledby="hero-title">
      <div className="hero-content">
        <div className="hero-intro">
          <Image
            src="/portrait.webp"
            width={42}
            height={42}
            alt="Yasser Etebbai"
            priority
          />
          <span>
            Bonjour, moi c’est Yasser <span className="hello-wave">✳</span>
          </span>
        </div>
        <h1 id="hero-title">
          Des idées.
          <br />
          Du code.
          <br />
          <span>De l’impact.</span>
        </h1>
        <p className="hero-description">
          À la croisée de <strong>l’intelligence artificielle</strong> et du{" "}
          <strong>développement web</strong>, je construis des systèmes qui
          comprennent et des produits qui servent.
        </p>
        <div className="hero-buttons">
          <a className="button button-blue" href="#projects">
            Explorer mes projets <ArrowDown size={17} />
          </a>
          <a
            className="button button-text"
            href="/CV-Yasser-Etebbai.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Mon CV <Download size={17} />
          </a>
        </div>
        <div className="hero-availability">
          <span className="status-dot" />
          <span>À la recherche d’un stage PFE pré-embauche</span>
        </div>
      </div>
      <div className="hero-art">
        <Orbit />
      </div>
      <div className="hero-bottom">
        <span>
          <MapPin size={14} /> Rabat, Maroc <span className="tiny-divider" />{" "}
          Ouvert aux opportunités
        </span>
        <a href="#projects">
          Un peu de scroll, beaucoup à découvrir <ArrowDown size={14} />
        </a>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section
      id="projects"
      className="section container"
      aria-labelledby="work-title"
    >
      <Reveal className="section-heading">
        <div>
          <span className="eyebrow">
            <span className="eyebrow-line" /> UNE SÉLECTION DE MON TRAVAIL
          </span>
          <h2 id="work-title">
            Du concret.
            <br />
            <span className="muted-heading">Et de la curiosité.</span>
          </h2>
        </div>
        <p>
          Des produits mis en ligne aux modèles entraînés.
          <br />
          Chaque projet, une nouvelle façon d’apprendre.
        </p>
      </Reveal>
      <ProjectGrid projects={projects.filter((p) => p.featured)} />
    </section>
  );
}

export function About() {
  return (
    <section
      className="section about-section container"
      id="about"
      aria-labelledby="about-title"
    >
      <Reveal className="about-photo">
        <Image
          src="/portrait.webp"
          alt="Portrait de Yasser Etebbai"
          fill
          sizes="(max-width: 700px) 90vw, 420px"
          className="portrait"
        />
        <div className="portrait-caption">
          <span className="status-dot" /> Basé à Rabat, Maroc{" "}
          <MapPin size={16} />
        </div>
        <div className="portrait-note">
          Toujours en train
          <br />
          <em>d’apprendre.</em>
          <Sparkles size={21} />
        </div>
      </Reveal>
      <Reveal className="about-copy">
        <span className="eyebrow">
          <span className="eyebrow-line" /> LA PERSONNE DERRIÈRE LE CODE
        </span>
        <h2 id="about-title">
          Ingénieur en devenir.
          <br />
          <span className="muted-heading">Créateur, déjà.</span>
        </h2>
        <p>
          Je suis Yasser, élève ingénieur en 5ᵉ année d’
          <strong>
            Intelligence Artificielle & Data Science à l’EMSI Rabat.
          </strong>{" "}
          Ce qui m’anime : comprendre comment les choses fonctionnent, puis les
          construire.
        </p>
        <p>
          Le jour, je travaille sur des modèles de machine learning, des agents
          IA et des pipelines de données. Le soir, je conçois des applications
          que de vrais commerces utilisent.
        </p>
        <p>
          Du modèle à l’interface, j’aime garder le même fil conducteur :{" "}
          <strong>
            un problème réel, une solution utile, et le soin du détail.
          </strong>
        </p>
        <div className="about-education">
          <span className="tiny-icon">
            <GraduationCap size={23} />
          </span>
          <div>
            <strong>EMSI Rabat</strong>
            <span>Cycle ingénieur · IA & Data Science</span>
          </div>
          <small>2022 — Aujourd’hui</small>
        </div>
        <div className="language-list">
          <span>
            Arabe <small>Natif</small>
          </span>
          <span>
            Français <small>Courant</small>
          </span>
          <span>
            Anglais <small>Courant</small>
          </span>
        </div>
      </Reveal>
    </section>
  );
}

export function Experience() {
  return (
    <section
      className="section container"
      id="experience"
      aria-labelledby="experience-title"
    >
      <Reveal className="section-heading">
        <div>
          <span className="eyebrow">
            <span className="eyebrow-line" /> SUR LE TERRAIN
          </span>
          <h2 id="experience-title">
            Apprendre en faisant.
            <br />
            <span className="muted-heading">Construire en équipe.</span>
          </h2>
        </div>
        <p>
          Deux expériences, des enjeux différents.
          <br />
          La même envie d’aller au fond des choses.
        </p>
      </Reveal>
      <div className="experience-grid">
        <Reveal className="experience-card ministry-card">
          <div className="experience-top">
            <span className="experience-icon">
              <ShieldCheck size={24} />
            </span>
            <span className="period-pill">JUIL. — SEPT. 2026</span>
          </div>
          <p className="experience-company">
            Ministère de l’Économie
            <br />
            et des Finances
          </p>
          <h3>IA appliquée à la cybersécurité</h3>
          <span className="experience-place">Stage · Équipe SOC · Rabat</span>
          <p>
            Détecter l’inhabituel dans les journaux de sécurité et assister la
            réponse à incident avec une IA supervisée.
          </p>
          <ul>
            <li>
              Détection d’anomalies : Drain3, Isolation Forest, autoencodeur et
              LSTM.
            </li>
            <li>
              Agent avec RAG sur 1 209 documents, validation humaine avant
              chaque action.
            </li>
            <li>
              LLM local avec Ollama, explications SHAP et dashboard Streamlit.
            </li>
          </ul>
          <div className="experience-metrics">
            <div>
              <strong>11,2 M</strong>
              <span>Lignes de logs analysées</span>
            </div>
            <div>
              <strong>0,993</strong>
              <span>AUC-ROC sur le projet</span>
            </div>
            <div>
              <strong>380</strong>
              <span>Tests</span>
            </div>
          </div>
          <div className="tag-list">
            <span>Python</span>
            <span>RAG</span>
            <span>Ollama</span>
            <span>SHAP</span>
          </div>
        </Reveal>
        <Reveal className="experience-card atos-card" delay={0.08}>
          <div className="experience-top">
            <span className="atos-logo">
              atos<span>∣</span>
            </span>
            <span className="period-pill">JUIL. — SEPT. 2025</span>
          </div>
          <p className="experience-company">Atos</p>
          <h3>Traitement de données distribué</h3>
          <span className="experience-place">Stage ingénieur · Rabat</span>
          <p>
            Explorer les architectures distribuées et comparer plusieurs façons
            d’orchestrer des traitements massifs.
          </p>
          <ul>
            <li>
              POC de Remote Partitioning avec Spring Batch, réparti sur
              plusieurs nœuds.
            </li>
            <li>
              Benchmark REST, Kafka et Camunda : performance, scalabilité et
              monitoring.
            </li>
            <li>
              Documentation technique, tableau comparatif et recommandations.
            </li>
          </ul>
          <div className="orchestration">
            <span>
              <Terminal size={17} /> REST
            </span>
            <span>
              <Database size={17} /> Kafka
            </span>
            <span>
              <Layers3 size={17} /> Camunda
            </span>
          </div>
          <div className="experience-card-bottom">
            <div className="tag-list">
              <span>Java</span>
              <span>Spring Batch</span>
              <span>Docker</span>
            </div>
            <a
              href="https://github.com/yasukeo/spring-batch-kafka-partitioning"
              target="_blank"
              rel="noreferrer"
              aria-label="Code du POC Atos sur GitHub (nouvel onglet)"
            >
              <ArrowUpRight size={21} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const groupIcons = {
  brain: BrainCircuit,
  code: Braces,
  database: Database,
  layers: Layers3,
};

export function Skills() {
  return (
    <section
      className="section container"
      id="skills"
      aria-labelledby="skills-title"
    >
      <Reveal className="section-heading">
        <div>
          <span className="eyebrow">
            <span className="eyebrow-line" /> MA BOÎTE À OUTILS
          </span>
          <h2 id="skills-title">
            Plusieurs langages.
            <br />
            <span className="muted-heading">Une même exigence.</span>
          </h2>
        </div>
        <p>
          Choisir le bon outil pour le bon problème.
          <br />
          Et continuer d’élargir le terrain de jeu.
        </p>
      </Reveal>
      <div className="skills-grid">
        {skillGroups.map((group, i) => {
          const Icon = groupIcons[group.icon as keyof typeof groupIcons];
          return (
            <Reveal key={group.title} className="skill-card" delay={i * 0.04}>
              <span className={`skill-icon skill-icon-${i}`}>
                <Icon size={25} />
              </span>
              <h3>{group.title}</h3>
              <p>{group.caption}</p>
              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </Reveal>
          );
        })}
      </div>
      <Reveal className="certifications">
        <details>
          <summary>
            <span className="certification-heading">
              <span className="tiny-icon">
                <GraduationCap size={22} />
              </span>
              <span>
                La curiosité se cultive.
                <small>8 certifications · IBM, Meta, EPFL et plus</small>
              </span>
            </span>
            <span className="certification-toggle">
              Voir les certifications <ArrowDown size={18} />
            </span>
          </summary>
          <div className="certification-grid">
            {certifications.map((cert) => (
              <a
                key={cert.id}
                href={`https://www.coursera.org/account/accomplishments/verify/${cert.id}`}
                target="_blank"
                rel="noreferrer"
              >
                <span className="cert-check">
                  <Check size={16} />
                </span>
                <span>
                  <strong>{cert.title}</strong>
                  <small>
                    {cert.issuer} · {cert.year}
                  </small>
                </span>
                <ExternalLink size={15} />
              </a>
            ))}
          </div>
        </details>
      </Reveal>
    </section>
  );
}

export function HomeContent() {
  return (
    <>
      <Hero />
      <div className="discipline-strip" aria-hidden="true">
        <div className="container">
          <span>INTELLIGENCE ARTIFICIELLE</span>
          <span>✳</span>
          <span>EXPÉRIENCES WEB</span>
          <span>✳</span>
          <span>DATA SCIENCE</span>
          <span>✳</span>
          <span>DE L’IDÉE AU PRODUIT</span>
        </div>
      </div>
      <Work />
      <About />
      <Experience />
      <Skills />
      <Contact />
    </>
  );
}
