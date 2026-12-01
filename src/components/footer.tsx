import Link from "next/link";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { site } from "@/data/content";

export function Footer() {
  return (
    <footer className="footer container">
      <Link className="footer-signature" href="/">
        Yasser<span>.</span>
      </Link>
      <span>Conçu avec curiosité. Construit avec soin.</span>
      <div>
        <a href={site.github + "/portfolio"} target="_blank" rel="noreferrer">
          Le code, c’est par ici <ArrowUpRight size={14} />
        </a>
        <a className="back-top" href="#top" aria-label="Retour en haut">
          <ArrowUp size={18} />
        </a>
      </div>
    </footer>
  );
}
