"use client";

import { useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { site } from "@/data/content";

export function Contact() {
  const [message, setMessage] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setMessage("Adresse copiée !");
    } catch {
      setMessage("Copie indisponible. L’adresse est affichée ci-dessous.");
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(""), 3500);
  }
  return (
    <section
      className="contact-section container"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="contact-card">
        <div className="contact-orbits" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <span className="eyebrow">
          <span className="status-dot" /> LA PROCHAINE ÉTAPE
        </span>
        <h2 id="contact-title">
          Et si on construisait
          <br />
          la suite <em>ensemble ?</em>
        </h2>
        <p>
          Un stage PFE, un produit à imaginer ou une idée à explorer.
          <br />
          Tout commence par une conversation.
        </p>
        <a
          className="button button-white"
          href={`mailto:${site.email}?subject=Prenons%20contact`}
        >
          Discutons de votre projet <ArrowUpRight size={19} />
        </a>
        <div className="contact-bottom">
          <div className="email-copy">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <button
              type="button"
              aria-label="Copier l’adresse email"
              onClick={copyEmail}
            >
              {message === "Adresse copiée !" ? (
                <Check size={15} />
              ) : (
                <Copy size={15} />
              )}
            </button>
            <span className="copy-feedback" role="status">
              {message}
            </span>
          </div>
          <div className="contact-socials">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub (nouvel onglet)"
            >
              <Github size={19} />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn (nouvel onglet)"
            >
              <Linkedin size={19} />
            </a>
            <a href={`mailto:${site.email}`} aria-label="Écrire un email">
              <Mail size={19} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
