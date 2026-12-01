import Link from "next/link";
import { ArrowLeft } from "lucide-react";
export default function NotFound() {
  return (
    <div className="container not-found">
      <span className="eyebrow">ERREUR 404</span>
      <h1>
        Petite sortie
        <br />
        de trajectoire<span className="blue-dot">.</span>
      </h1>
      <p>Cette page n’existe pas. Les projets, eux, sont juste à côté.</p>
      <Link className="button button-blue" href="/">
        <ArrowLeft size={17} /> Revenir à l’accueil
      </Link>
    </div>
  );
}
