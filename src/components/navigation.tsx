"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";

const links = [
  { title: "Projets", id: "projects" },
  { title: "À propos", id: "about" },
  { title: "Parcours", id: "experience" },
  { title: "Expertises", id: "skills" },
];

export function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { resolvedTheme, setTheme } = useTheme();
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -55% 0px" },
    );
    links.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    function close(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="header-wrap">
      <nav className="navigation container" aria-label="Navigation principale">
        <Link
          href="/"
          className="brand"
          aria-label="Yasser Etebbai, accueil"
          onClick={() => setOpen(false)}
        >
          <span className="brand-mark">
            y<span>.</span>
          </span>
          <span>
            Yasser Etebbai<small>IA & Full-stack developer</small>
          </span>
        </Link>
        <div className="desktop-links">
          {links.map(({ title, id }) => (
            <Link
              key={id}
              className={pathname === "/" && active === id ? "active" : ""}
              href={`/#${id}`}
            >
              {title}
            </Link>
          ))}
        </div>
        <div className="nav-actions">
          <button
            type="button"
            className="icon-button theme-button"
            aria-label="Changer le thème clair ou sombre"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
          >
            <Sun className="sun-icon" size={18} />
            <Moon className="moon-icon" size={18} />
          </button>
          <Link className="button button-dark nav-contact" href="/#contact">
            Parlons ensemble <ArrowUpRight size={16} />
          </Link>
          <button
            ref={menuButton}
            type="button"
            className="icon-button menu-button"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {open && (
          <div id="mobile-menu" className="mobile-menu">
            {links.map(({ title, id }) => (
              <Link key={id} href={`/#${id}`} onClick={() => setOpen(false)}>
                {title}
                <ArrowUpRight size={18} />
              </Link>
            ))}
            <Link href="/#contact" onClick={() => setOpen(false)}>
              Contact
              <ArrowUpRight size={18} />
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
